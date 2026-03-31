import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { CopilotClient, approveAll, defineTool } from "@github/copilot-sdk";
import { benefits, employeeRecord, policies, sampleQuestions, upcomingHolidays } from "../hr-data.js";

type CliMode = "interactive" | "demo" | "single";

function getQuestionFromArgs(): string | null {
  const args = process.argv.slice(2).filter((arg) => arg !== "--demo");
  const question = args.join(" ").trim();
  return question.length > 0 ? question : null;
}

function getCliMode(): CliMode {
  if (process.argv.includes("--demo")) {
    return "demo";
  }

  return getQuestionFromArgs() ? "single" : "interactive";
}

const getLeaveBalance = defineTool("get_leave_balance", {
  description: "Get the employee's current leave balance including vacation, sick, and casual leave.",
  handler: async () => ({
    employeeId: employeeRecord.id,
    employeeName: employeeRecord.name,
    vacationDays: employeeRecord.leaveBalance.vacationDays,
    sickDaysRemaining: employeeRecord.leaveBalance.sickDaysRemaining,
    casualDaysRemaining: employeeRecord.leaveBalance.casualDaysRemaining,
  }),
});

const getPolicy = defineTool("get_policy", {
  description: "Get a company HR policy by key. Supported keys are wfh, leave, expenses, attendance, promotion, and payroll.",
  parameters: {
    type: "object",
    properties: {
      policyKey: {
        type: "string",
        description: "One of: wfh, leave, expenses, attendance, promotion, payroll",
      },
    },
    required: ["policyKey"],
  },
  handler: async (args: { policyKey: string }) => {
    const policy = policies[args.policyKey as keyof typeof policies];

    if (!policy) {
      return { error: `Unknown policy key: ${args.policyKey}` };
    }

    return policy;
  },
});

const getEmployeeProfile = defineTool("get_employee_profile", {
  description: "Get the employee's profile details such as name, role, department, manager, and location.",
  handler: async () => ({
    id: employeeRecord.id,
    name: employeeRecord.name,
    title: employeeRecord.title,
    department: employeeRecord.department,
    manager: employeeRecord.manager,
    location: employeeRecord.location,
  }),
});

const listBenefits = defineTool("list_benefits", {
  description: "List the employee benefits currently available.",
  handler: async () => ({ benefits }),
});

const listHolidays = defineTool("list_holidays", {
  description: "List the upcoming company holidays.",
  handler: async () => ({ upcomingHolidays }),
});

const getPayrollInfo = defineTool("get_payroll_info", {
  description: "Get the employee payroll summary including monthly gross pay, monthly net pay, and next payslip date.",
  handler: async () => ({
    employeeName: employeeRecord.name,
    monthlyGross: employeeRecord.payroll.monthlyGross,
    monthlyNet: employeeRecord.payroll.monthlyNet,
    nextPayslipDate: employeeRecord.payroll.nextPayslipDate,
  }),
});

const getAttendanceSummary = defineTool("get_attendance_summary", {
  description: "Get the employee attendance summary including present days, work-from-home days, office days, and pending regularization requests.",
  handler: async () => ({
    employeeName: employeeRecord.name,
    presentDays: employeeRecord.attendance.presentDays,
    wfhDays: employeeRecord.attendance.wfhDays,
    officeDays: employeeRecord.attendance.officeDays,
    attendanceRegularizedPending: employeeRecord.attendance.attendanceRegularizedPending,
  }),
});

const hrTools = [
  getLeaveBalance,
  getPolicy,
  getEmployeeProfile,
  listBenefits,
  listHolidays,
  getPayrollInfo,
  getAttendanceSummary,
];

function buildPrompt(question: string): string {
  return [
    "You are an internal HR / Employee Copilot for a company demo.",
    "Answer employee questions using only the provided HR tools and mock company data.",
    "If the request requires company or employee information, use the relevant tools.",
    "If the question has multiple parts, call multiple tools when needed and combine the result naturally.",
    `Employee question: ${question}`,
  ].join(" ");
}

async function createHrSession() {
  const client = new CopilotClient();
  const session = await client.createSession({
    model: "gpt-4.1",
    onPermissionRequest: approveAll,
    tools: hrTools,
    streaming: false,
  });

  session.on("assistant.message", (event) => {
    if (event.data.toolRequests?.length) {
      const requestedTools = event.data.toolRequests.map((toolRequest) => toolRequest.name).join(", ");
      console.log(`[SDK] Assistant selected tools: ${requestedTools}`);
    }
  });

  return { client, session };
}

async function askQuestion(session: Awaited<ReturnType<typeof createHrSession>>["session"], question: string) {
  console.log(`[SDK] Question: ${question}`);
  const response = await session.sendAndWait({ prompt: buildPrompt(question) }, 60000);

  if (!response?.data.content) {
    throw new Error("The SDK session did not return a final answer.");
  }

  console.log(`[SDK] Answer: ${response.data.content}`);
  console.log("");
}

async function runDemo(session: Awaited<ReturnType<typeof createHrSession>>["session"]) {
  console.log("HR / Employee Copilot With SDK Demo\n");

  for (const question of sampleQuestions) {
    await askQuestion(session, question);
  }
}

async function runInteractive(session: Awaited<ReturnType<typeof createHrSession>>["session"]) {
  if (!input.isTTY) {
    let bufferedInput = "";

    for await (const chunk of input) {
      bufferedInput += chunk.toString();
    }

    for (const line of bufferedInput.split(/\r?\n/)) {
      const question = line.trim();

      if (!question) {
        continue;
      }

      if (["exit", "quit"].includes(question.toLowerCase())) {
        console.log("Session ended.");
        return;
      }

      await askQuestion(session, question);
    }

    return;
  }

  const readline = createInterface({ input, output });

  console.log("HR / Employee Copilot With SDK");
  console.log('Ask an HR question, or type "exit" to quit.');
  console.log(`Examples: ${sampleQuestions.slice(0, 4).join(" | ")}`);
  console.log("");

  try {
    while (true) {
      const question = (await readline.question("> ")).trim();

      if (!question) {
        continue;
      }

      if (["exit", "quit"].includes(question.toLowerCase())) {
        console.log("Session ended.");
        break;
      }

      await askQuestion(session, question);
    }
  } finally {
    readline.close();
  }
}

async function main(): Promise<void> {
  const mode = getCliMode();
  const question = getQuestionFromArgs();
  const { client, session } = await createHrSession();

  try {
    if (mode === "demo") {
      await runDemo(session);
      return;
    }

    if (mode === "single" && question) {
      await askQuestion(session, question);
      return;
    }

    await runInteractive(session);
  } finally {
    await client.stop();
  }
}

await main();