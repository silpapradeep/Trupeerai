Trupeer QA Engineer Assignment

This repository contains my QA Engineer assignment for Trupeer, covering manual exploratory testing, Playwright E2E automation, and AI-augmented testing.

Project Structure

trupeer-qa-assignment/
├── README.md
├── part1/
│   ├── bugs.md
│   
├── part2/
│   ├── package.json
│   ├── playwright.config.js
│   ├── .env.example
│   ├── pages/
│   │   ├── LoginPage.js
│   
│   │   └── EditorPage.js
│   └── tests/
│       ├── login.spec.js
│       └── editor.spec.js
└── part3/
    ├── package.json
    ├── validate.js
    ├── .env.example
    ├──

Part 1 — Exploratory Testing

Manual exploratory testing focused on the core Trupeer workflow:

Video recording and transcript/script generation

Dashboard and video navigation

Video editor

Script editing

Modify Script with AI

Editor features such as Zoom/Visuals

Save and discard behaviour

Negative and boundary scenarios

Bug reports are available in:

part1/bugs.md

Each bug contains reproduction steps, expected and actual behaviour, severity, environment information, and screenshots where applicable.

Part 2 — E2E Automation

Technology

Playwright

JavaScript

Page Object Model

dotenv

Covered Scenarios

Login

Navigate to an existing video

Verify the editor loads

Verify script, preview, and timeline

Modify Script with AI

Verify modified script is displayed

Negative test for an empty prompt

Apply an editor feature such as Zoom

Setup

Navigate to Part 2:

cd part2
npm install
npx playwright install

Create a .env file:

EMAIL=your_trupeer_email
PASSWORD=your_trupeer_password

Do not commit .env.

Run Tests

Run all tests:

npx playwright test

Run in headed mode:

npx playwright test --headed

Run a specific test file:

npx playwright test tests/editor.spec.js

View the HTML report:

npx playwright show-report

Page Object Model

The page objects separate UI selectors and interactions from test logic.

LoginPage

Handles:

Login page navigation

Email input

Password input

Login action

DashboardPage

Handles:

Existing video selection

Dashboard interactions

EditorPage

Handles:

Opening the editor

Reading the script

Modify Script with AI

Entering prompts

Generating modified scripts

Zoom/editor interactions

Test Design

The tests use state-based Playwright waits and assertions instead of arbitrary fixed delays.

Example:

await expect(locator).toBeVisible();
await expect(locator).toBeEnabled();

Credentials are loaded from environment variables and are not hardcoded in the test code.

Part 3 — AI-Augmented Testing

Part 3 uses an LLM as a validation component in the test infrastructure.

The flow is:

Playwright
   ↓
Login
   ↓
Open video
   ↓
Capture original script
   ↓
Submit prompt to Trupeer AI
   ↓
Capture modified script
   ↓
Send original script + prompt + output to LLM Judge
   ↓
Structured JSON validation
   ↓
Pass/Fail + Confidence

The LLM evaluates:

Whether the output follows the prompt intent

Grammar and coherence

Preservation of important information

Whether the output is meaningfully different

Part 3 Environment

Create a .env file inside part3/:

EMAIL=your_trupeer_email
PASSWORD=your_trupeer_password
LLM_API_KEY=your_llm_api_key

Never commit API keys or passwords.

Run Part 3

cd part3
npm install
npm run validate

Sample output is included in:

part3/sample-output.txt

AI Confidence Strategy

A suggested CI threshold is:

>= 0.90 — Pass

0.75–0.89 — Review

< 0.75 — Fail

The LLM should not be treated as an absolute source of truth. If the LLM judge disagrees with a human reviewer, the human review takes precedence. The disagreement should be recorded and used to improve the rubric and future evaluation cases.

Known Application Issues

During exploratory testing, application behaviour such as AI generation failures, validation issues, loading problems, or CAPTCHA/verification restrictions may be encountered.

These issues are documented rather than hidden from the test results. Where appropriate, automation verifies the expected behaviour and reports the observed application behaviour as a defect.

Security

Do not commit:

.env
Passwords
API keys
Access tokens
Refresh tokens
Authentication state
node_modules/
playwright-report/
test-results/

Recommended .gitignore entries:

.env
.env.*
!.env.example
node_modules/
playwright-report/
test-results/
*.log

Test Execution Summary

Part

Technology

Coverage

Part 1

Manual Testing

Exploratory testing and bug reporting

Part 2

Playwright + JavaScript

Login, editor, AI script modification, negative test, editor interaction

Part 3

Playwright + LLM API

AI output validation and confidence-based reporting

Author

Silpa Sasi

QA Engineer
