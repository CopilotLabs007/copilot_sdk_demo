# With SDK HR / Employee Copilot

This folder contains the Copilot SDK implementation of the same HR / Employee Copilot use case used by the manual demo.

## Files

- `with-sdk.ts`: real SDK-based HR copilot using the same mock HR data
- `hr-sdk-showcase.html`: audience-facing comparison page for manual vs SDK

## Why This Matters

The manual version in `../without-sdk.ts` does these steps explicitly:

- interpret the utterance
- infer intent with keyword rules
- select tools manually
- execute tools manually
- synthesize the answer manually

The SDK version in `with-sdk.ts` removes the manual routing layer.

You define the HR tools once, create a Copilot session, and send the employee utterance. The model infers intent and the SDK orchestrates tool calls.

## Run

Interactive SDK mode:

```bash
npm run start:sdk
```

Scripted SDK demo:

```bash
npm run demo:sdk
```

Ask one question:

```bash
npm run start:sdk -- "What is the company policy on WFH?"
```

## Audience Story

Use the manual CLI and the SDK CLI with the same HR question. Then open `hr-sdk-showcase.html` to explain what changed:

- same HR data
- same employee questions
- same business workflows
- less orchestration code with the SDK