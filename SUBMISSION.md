# BuildHybridAI submission draft

**Project** BriefCheck

**Platform** Web (Chrome)

**Tagline** Review product requests on your device. Choose what can go to the cloud.

## What it does

A short stakeholder message can hide the decisions a product team needs before it starts implementation. BriefCheck reviews a pasted request and returns its target user, desired outcome, success measure, scope, and concrete follow-up questions. A PM can use the review while the request is still fresh and share the questions with the requester.

## How it uses Firebase AI Logic

BriefCheck uses the Firebase AI Logic JavaScript SDK at runtime for two paths. For the full request it selects the device-only mode and invokes Gemini Nano in Chrome. If the device cannot run the model, the user can inspect an editable excerpt, redact more details, and approve an explicit cloud review. That path uses the App Check protected Gemini Developer API through Firebase AI Logic. The SDK's inference source drives the route label displayed beside each successful review.

The example request shows why execution location is a product decision. A PM can review the full request locally and select a smaller excerpt when the device cannot process it. Both paths return the same structured review format.

## Before submitting

- Run the example on both real model paths. Verify that the excerpt excludes the marked line and includes only user-approved text before sending.
- Supply a public GitHub or GitLab repository with the license and execution instructions. Provide a free, working way to test the app with Firebase configured.
- Record the walkthrough below with the live app and upload the video as public to YouTube. Paste the verified URL in Devpost.
- Add the tested links and text to Devpost. Review the final entry and the official rules before submitting. Submission deadline is December 1 at 07:00 Korea time.

## English walkthrough script

| Time | Screen action | Narration |
|---|---|---|
| 0:00–0:12 | Open BriefCheck and load the example | Product requests often jump straight to a solution. A PM still needs to know who it helps, how to measure success, and which decisions are missing. |
| 0:12–0:40 | Select Review on this device. Show the completed review and route badge | BriefCheck reviews the full request with Gemini Nano in Chrome using Firebase AI Logic. Here it identifies the missing success measure and suggests what to ask next. |
| 0:40–1:07 | Open the cloud preview, highlight the omitted line, and edit the excerpt | On a device without the local model, the PM can review the exact excerpt before sending. The line marked Private is omitted, and the draft is editable. |
| 1:07–1:28 | Select Send and review. Show the completed review and cloud badge | The approved excerpt is sent via Firebase AI Logic and App Check to Gemini in the cloud. The route badge tells us where this review ran. |
| 1:28–1:38 | Show the questions and repo link | The PM leaves with specific questions to resolve before the team commits to implementation. |

Use actual model results when recording. Edit narration to match the fields returned in the recording.

[Official rules](https://firebasehybridaihackathon.devpost.com/rules)
