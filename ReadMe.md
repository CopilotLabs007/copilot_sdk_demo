# Copilot SDK For HR / Employee Copilot

## Overview

The current HR / Employee Copilot in `without-sdk.ts` is implemented without the Copilot SDK. It uses mock HR data, manual utterance handling, manual intent detection, manual tool routing, and manual answer synthesis.

In this application:

- An **utterance** is what the user actually says to the assistant in natural language
- An **intent** is what the app thinks the user means based on that utterance
- A **tool** is the workflow the app selects to answer that intent

For example:

- Utterance: "Who is my manager?"
- Intent: employee profile lookup
- Tool: `get_employee_profile`

This is useful for demonstrating the "before Copilot SDK" approach.

If we use the Copilot SDK, the application can become much more flexible, scalable, and natural because the SDK handles the agent workflow for us.

---

## Current HR App Without Copilot SDK

Today, the HR app works like this:

1. The employee provides an **utterance**, such as:
   - "How many leave days do I have?"
   - "What is the company policy on WFH?"
   - "Who is my manager?"

2. The app reads that utterance and checks its text in `without-sdk.ts`.

3. It then tries to infer the **intent** from the utterance using keyword matching inside `planToolCalls()`.

4. Based on that detected intent, it selects a mock HR tool such as:
   - `get_leave_balance`
   - `get_policy`
   - `get_employee_profile`
   - `get_attendance_summary`
   - `get_payroll_info`

5. It executes that tool against the mock HR data stored in `hr-data.ts`.

6. It manually combines the tool output into a final response.

So the flow is:

**Utterance -> Intent -> Tool -> Answer**

---

## What Utterance Means In This App

Utterances are the employee-facing questions asked to the HR assistant.

Examples of utterances in this app are:

- "How many leave days do I have?"
- "What is the company policy on WFH?"
- "Who is my manager?"
- "When will I get my payslip?"
- "What is my attendance status?"

These utterances may come from:

- the sample questions in `hr-data.ts`
- command-line input
- interactive terminal input

The key point is that the user speaks in natural language, not in tool names or structured commands.

---

## What Intent Means In This App

Intent is the meaning the application derives from the utterance.

Examples:

- Utterance: "Who is my manager?"
  - Intent: get employee profile details

- Utterance: "How many leave days do I have?"
  - Intent: get leave balance

- Utterance: "What is the company policy on WFH?"
  - Intent: retrieve WFH policy

In the current implementation, intent detection is done manually using keyword checks. That means the app decides intent based on terms like:

- `manager`
- `leave`
- `wfh`
- `attendance`
- `payslip`
- `promotion`

This is simple and useful for a demo, but it is also one of the main limitations of the non-SDK version.

---

## Limitations Without Copilot SDK

Without the Copilot SDK, we have to build and maintain everything ourselves:

- Manual utterance parsing
- Manual intent detection
- Manual workflow routing
- Manual tool orchestration
- Manual response generation
- Manual handling of multiple questions or mixed questions
- Manual logging and conversation flow

This works for a simple demo, but it becomes harder to maintain when the number of HR use cases grows.

For example, if users ask:

- "How many leave days do I have and when is my next payslip?"
- "Can I work from home next week and what is the policy?"
- "Who is my manager and what benefits are available?"

we need to keep expanding custom logic in the application.

---

## What Copilot SDK Would Improve

Copilot SDK would help by turning this HR app into a real agent-based assistant.

Instead of manually mapping each utterance to an intent and then to a tool, we could define HR tools and let the model interpret the utterance and decide when to call them.

Examples of tools we could expose:

- `get_leave_balance`
- `get_policy`
- `get_employee_profile`
- `get_attendance_summary`
- `get_payroll_info`
- `list_benefits`
- `list_holidays`

With Copilot SDK, the application would:

1. Create a Copilot session
2. Register these HR tools
3. Accept the employee’s utterance in natural language
4. Let the model understand the likely intent
5. Let the model choose which tool or tools to call
6. Let the SDK manage the orchestration loop
7. Return a more natural, context-aware answer

---

## Why Copilot SDK Is Useful For This HR App

### 1. Better Utterance Understanding

Right now, the app depends on keyword matching. That means it works only when the utterance matches expected patterns.

With Copilot SDK, employees could ask the same thing in many ways:

- "What leave do I still have?"
- "How many vacation days remain?"
- "Do I still have PTO left?"

The model can understand the utterance more naturally and still infer the correct intent.

### 2. Reduces Manual Intent Logic

Today, `without-sdk.ts` manually handles intent detection through `if` conditions.

With Copilot SDK, we do not need to hardcode every phrasing variation. We define the tools and let the model determine which intent is being expressed.

### 3. Handles Multi-Step Requests Better

For a question like:

- "How many leave days do I have and what is the leave policy?"

the SDK can help the assistant recognize multiple intents from a single utterance, call multiple tools, and combine the results naturally.

### 4. Easier To Scale

As HR use cases grow, manual `if` conditions become difficult to maintain.

Copilot SDK scales better because we focus on:

- defining tools
- exposing business data
- controlling permissions and behavior

instead of building the orchestration engine ourselves.

### 5. Better User Experience

Copilot SDK supports:

- streaming responses
- session handling
- tool calling
- more agent-like interactions

That gives the HR assistant a more conversational and intelligent experience.

---

## What Stays The Same

Even with Copilot SDK, the business data and HR domain logic still belong to us.

For this app, the mock HR data would still come from `hr-data.ts`.

The SDK does not replace our HR knowledge or data model.

It replaces the agent plumbing around it.

---

## Simple Before vs After

### Without Copilot SDK
- We read the user’s utterance manually
- We detect intent manually
- We route to tools manually
- We synthesize answers manually
- We maintain orchestration logic manually

### With Copilot SDK
- We accept natural-language utterances
- We define HR tools
- We create a session
- The model infers intent
- The SDK handles tool orchestration
- The assistant produces a more natural answer

---

## Key Message For Demo

A good way to explain it in the demo is:

> In this HR assistant, the employee speaks in natural-language utterances such as "Who is my manager?" or "What is the company policy on WFH?". In the current version, we manually interpret those utterances, infer intent with keyword matching, choose a tool, and build the response ourselves. With Copilot SDK, we can expose the HR workflows as tools and let the assistant understand the utterance, infer the intent, and orchestrate the tool calls for us. The main benefit is that we remove custom orchestration code and make the HR assistant more flexible, scalable, and natural.

---

## Conclusion

The current HR / Employee Copilot is a strong "before SDK" example because it clearly shows the amount of manual work needed for:

- utterance handling
- intent detection
- routing
- tool execution
- response generation

Copilot SDK would improve this application by providing a structured agent framework that can use the same HR data more intelligently, with less custom orchestration code and a better employee experience.

---

## Visual Demo

This repository also includes a standalone browser-style demo in `hr-dashboard.html`.

The page presents the same HR mock data with:

- tab clicks for Employee, Policies, Benefits, and Holidays
- quick-action buttons for common HR utterances
- a response inspector that shows Utterance, Intent, Tool, and Answer

Open `hr-dashboard.html` in a browser to present the HR / Employee Copilot visually alongside the CLI demo.

---

## With SDK Folder

The `With_SDK` folder contains the Copilot SDK implementation of the same HR use case.

Files:

- `With_SDK/with-sdk.ts`: real SDK-based HR / Employee Copilot
- `With_SDK/hr-sdk-showcase.html`: visual comparison page for manual vs SDK orchestration
- `With_SDK/README.md`: run instructions and talk track for the SDK demo

Run the SDK version with:

```bash
npm run start:sdk
```

Run the scripted SDK walkthrough with:

```bash
npm run demo:sdk
```

---

## Keywords

- Synthesizer = the component that combines tool results into a final human-readable answer.
- The orchestrator = An orchestrator (in systems, software, or workflows) acts like something that sees everything from above. He who has a bird's-eye view of the entire system and coordinates all components.