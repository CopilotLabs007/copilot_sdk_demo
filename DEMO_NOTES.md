# HR / Employee Copilot Demo Notes

## Use Case

Internal company assistant for common HR questions.

Examples:

- How many leave days do I have?
- What is the company policy on WFH?
- Who is my manager?
- What benefits do I have?
- What holidays are coming up?
- How do I submit expenses?

## What This Demo Shows

This version is intentionally built without the Copilot SDK.

The app uses:

- Mock employee data
- Mock HR policies
- Manual intent routing
- Manual tool execution
- Manual answer synthesis
- Interactive CLI question loop
- Visible planner and tool-execution logs

Main files:

- `without-sdk.ts`
- `hr-data.ts`

## Run

Default demo flow:

```bash
npm run demo
```

Interactive mode:

```bash
npm start
```

Ask a specific question:

```bash
npm start -- "What is the company policy on WFH?"
```

Other examples:

```bash
npm start -- "How many leave days do I have?"
npm start -- "Who is my manager?"
npm start -- "What benefits do I have?"
npm start -- "How do I submit expenses?"
npm start -- "When will I get my payslip?"
npm start -- "What is my attendance status?"
npm start -- "What is the promotion policy?"
```

## Mock Data Included

- Employee profile
- Leave balances
- Benefits
- Upcoming holidays
- WFH policy
- Leave policy
- Expense reimbursement policy
- Payroll details
- Attendance summary
- Promotion policy

## What The Audience Can See

For each question, the app prints:

- Which workflow the planner selected
- Which mock tools were executed
- The final synthesized answer

That makes the non-SDK orchestration visible during the demo.

## SDK Comparison

The repository also includes a separate SDK implementation under `With_SDK`.

Run it with:

```bash
npm run start:sdk
```

Scripted SDK walkthrough:

```bash
npm run demo:sdk
```

Presentation page:

```text
With_SDK/hr-sdk-showcase.html
```

Use this to show the audience that the business data stays the same while the orchestration burden shifts from custom code to Copilot SDK.