import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { benefits, employeeRecord, policies, sampleQuestions, upcomingHolidays } from "./hr-data.js";

type ToolCall = {
  id: string;
  toolName: string;
  args?: Record<string, string>;
};

type ToolResult = {
  toolName: string;
  result: string;
};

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

function planToolCalls(question: string): ToolCall[] {
  const normalized = question.toLowerCase();
  const toolCalls: ToolCall[] = [];

  if (normalized.includes("leave") || normalized.includes("pto") || normalized.includes("vacation")) {
    toolCalls.push({ id: "tool-1", toolName: "get_leave_balance" });
  }

  if (normalized.includes("wfh") || normalized.includes("work from home") || normalized.includes("remote")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "get_policy", args: { policyKey: "wfh" } });
  }

  if (normalized.includes("policy") && normalized.includes("leave")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "get_policy", args: { policyKey: "leave" } });
  }

  if (normalized.includes("expense") || normalized.includes("reimburse")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "get_policy", args: { policyKey: "expenses" } });
  }

  if (normalized.includes("manager") || normalized.includes("reporting manager")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "get_employee_profile" });
  }

  if (normalized.includes("benefit") || normalized.includes("insurance") || normalized.includes("wellness")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "list_benefits" });
  }

  if (normalized.includes("holiday") || normalized.includes("holiday calendar")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "list_holidays" });
  }

  if (normalized.includes("payslip") || normalized.includes("salary") || normalized.includes("payroll")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "get_payroll_info" });
  }

  if (normalized.includes("attendance") || normalized.includes("present") || normalized.includes("punch")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "get_attendance_summary" });
  }

  if (normalized.includes("promotion") || normalized.includes("promoted") || normalized.includes("career growth")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "get_policy", args: { policyKey: "promotion" } });
  }

  if (normalized.includes("payslip policy") || (normalized.includes("policy") && normalized.includes("payroll"))) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "get_policy", args: { policyKey: "payroll" } });
  }

  if (normalized.includes("attendance policy")) {
    toolCalls.push({ id: `tool-${toolCalls.length + 1}`, toolName: "get_policy", args: { policyKey: "attendance" } });
  }

  return toolCalls;
}

function executeToolCall(toolCall: ToolCall): ToolResult {
  switch (toolCall.toolName) {
    case "get_leave_balance":
      return {
        toolName: toolCall.toolName,
        result:
          `${employeeRecord.name} has ${employeeRecord.leaveBalance.vacationDays} vacation days, ` +
          `${employeeRecord.leaveBalance.sickDaysRemaining} sick days, and ` +
          `${employeeRecord.leaveBalance.casualDaysRemaining} casual leave days remaining.`,
      };
    case "get_policy": {
      const policyKey = toolCall.args?.policyKey as keyof typeof policies | undefined;
      const policy = policyKey ? policies[policyKey] : undefined;
      return {
        toolName: toolCall.toolName,
        result: policy ? `${policy.title}: ${policy.summary}` : "Requested policy was not found.",
      };
    }
    case "get_employee_profile":
      return {
        toolName: toolCall.toolName,
        result:
          `${employeeRecord.name} works as a ${employeeRecord.title} in ${employeeRecord.department}. ` +
          `Their manager is ${employeeRecord.manager} and their work location is ${employeeRecord.location}.`,
      };
    case "list_benefits":
      return {
        toolName: toolCall.toolName,
        result: `Current benefits include: ${benefits.join("; ")}.`,
      };
    case "list_holidays":
      return {
        toolName: toolCall.toolName,
        result: `Upcoming company holidays are: ${upcomingHolidays.join("; ")}.`,
      };
    case "get_payroll_info":
      return {
        toolName: toolCall.toolName,
        result:
          `${employeeRecord.name}'s monthly gross pay is ${employeeRecord.payroll.monthlyGross}, ` +
          `monthly net pay is ${employeeRecord.payroll.monthlyNet}, and the next payslip date is ${employeeRecord.payroll.nextPayslipDate}.`,
      };
    case "get_attendance_summary":
      return {
        toolName: toolCall.toolName,
        result:
          `${employeeRecord.name} has ${employeeRecord.attendance.presentDays} present days this cycle, ` +
          `${employeeRecord.attendance.officeDays} office days, ${employeeRecord.attendance.wfhDays} work-from-home days, ` +
          `and ${employeeRecord.attendance.attendanceRegularizedPending} attendance regularization request pending.`,
      };
    default:
      return {
        toolName: toolCall.toolName,
        result: `No handler found for ${toolCall.toolName}.`,
      };
  }
}

function logOrchestration(question: string, toolCalls: ToolCall[], toolResults: ToolResult[]): void {
  console.log(`[Planner] Received question: ${question}`);

  if (toolCalls.length === 0) {
    console.log("[Planner] No matching HR workflow found.");
    return;
  }

  console.log(
    `[Planner] Selected tools: ${toolCalls.map((toolCall) => toolCall.toolName).join(", ")}`,
  );

  for (const toolResult of toolResults) {
    console.log(`[Tool] ${toolResult.toolName} -> ${toolResult.result}`);
  }

  console.log("[Synthesizer] Combined tool results into final answer.");
}

function synthesizeAnswer(question: string, toolResults: ToolResult[]): string {
  if (toolResults.length === 0) {
    return [
      `I could not map "${question}" to a known HR workflow.`,
      `Try one of these: ${sampleQuestions.join(" | ")}`,
    ].join(" ");
  }

  return toolResults.map((toolResult) => toolResult.result).join(" ");
}

function answerQuestion(question: string): string {
  const toolCalls = planToolCalls(question);
  const toolResults = toolCalls.map(executeToolCall);

  logOrchestration(question, toolCalls, toolResults);
  return synthesizeAnswer(question, toolResults);
}

async function runDemoQuestions(): Promise<void> {
  console.log("HR / Employee Copilot Demo\n");

  for (const sampleQuestion of sampleQuestions) {
    console.log(`Question: ${sampleQuestion}`);
    console.log(`Answer: ${answerQuestion(sampleQuestion)}`);
    console.log("");
  }
}

async function runInteractiveCopilot(): Promise<void> {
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

      console.log(`Answer: ${answerQuestion(question)}`);
      console.log("");
    }

    return;
  }

  const readline = createInterface({ input, output });

  console.log("HR / Employee Copilot");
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

      console.log(`Answer: ${answerQuestion(question)}`);
      console.log("");
    }
  } finally {
    readline.close();
  }
}

export async function runEmployeeCopilot(): Promise<void> {
  const mode = getCliMode();
  const question = getQuestionFromArgs();

  if (mode === "single" && question) {
    console.log(`Question: ${question}`);
    console.log(`Answer: ${answerQuestion(question)}`);
    return;
  }

  if (mode === "demo") {
    await runDemoQuestions();
    return;
  }

  await runInteractiveCopilot();
}

await runEmployeeCopilot();