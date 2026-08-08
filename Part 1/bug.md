Bug report

BUG-01: Empty custom instruction can be submitted without validation

Severity: Medium

Area: Video Editor → AI Script Rewrite

Environment:

Browser: Chrome
OS: Windows
Application: Trupeer
Feature: Add Custom Instructions / Script Rewriting

Steps to Reproduce:

Log in to Trupeer.
Open an existing video in the editor.
Open the Add Custom Instructions / script rewriting option.
Leave the instruction field completely empty.
Click Rewrite Script.

Expected Result:

The system should prevent submission.

A validation message should be displayed, for example:

"Please enter custom instructions."

No rewrite request should be triggered.

Actual Result:

The empty prompt is accepted.
The Rewrite Script flow proceeds exactly as it does with a valid prompt.
No validation/error message is displayed.

Impact:
Users can submit an invalid/empty request, potentially causing unnecessary AI/API requests and unexpected script rewriting behaviour.

Severity: Medium