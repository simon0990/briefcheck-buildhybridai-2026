# BuildHybridAI submission draft

**Project** BriefCheck

**Platform** Web (Chrome)

**Tagline** Review product requests on your device. Choose what can go to the cloud.

## What it does

A short stakeholder message can hide the decisions a product team needs before it starts implementation. BriefCheck reviews a pasted request and returns its target user, desired outcome, success measure, scope, and concrete follow-up questions. A PM can use the review while the request is still fresh and share the questions with the requester.

## How it uses Firebase AI Logic

BriefCheck uses the Firebase AI Logic JavaScript SDK at runtime for two paths. For the full request it selects the device-only mode and invokes Gemini Nano in Chrome. If the device cannot run the model, the user can inspect an editable excerpt, redact more details, and approve an explicit cloud review. That path uses the App Check protected Gemini Developer API through Firebase AI Logic. The SDK's inference source drives the route label displayed beside each successful review.

Both paths return the same structured review format. The fictional example lets a PM review the full request locally, then see exactly how the excerpt changes before a cloud review.

## Build summary

BriefCheck is a new web app built for #BuildHybridAI 2026. The build includes both Firebase AI Logic inference paths, App Check integration for cloud requests, an editable cloud preview, and tests for excerpt masking and review validation. The source is available under the MIT License. [Source repository](https://github.com/simon0990/briefcheck-buildhybridai-2026)

## Testing instructions

1. Open BriefCheck in desktop Chrome. To install from source, follow the [README](README.md). The on-device path needs a compatible Chrome setup and may download Gemini Nano on the first run.
2. Select **Try an example** and **Review on this device**. The **On device** badge appears above the review when it completes. Check the **Success measure** and **Ask next** sections for the missing decision and follow-up questions.
3. Select **Review what to send**. Confirm that the `Private:` line is absent. Remove the sentence about the holiday campaign if you want to test an additional edit. Select **Send and review** and look for the **Cloud** badge. For local cloud testing, the README explains how to configure App Check with a Firebase Spark project within the free-tier quota.

## Before submitting

- Run the example on both real model paths. Verify that the excerpt excludes the marked line and includes only user-approved text before sending.
- Supply a public GitHub or GitLab repository with the license and execution instructions. Provide a free, working way to test the app with Firebase configured.
- Record the walkthrough below with the live app and upload the video as public to YouTube. Paste the verified URL in Devpost.
- Add the tested links and text to Devpost. Review the final entry and the official rules before submitting. Submission deadline is December 1 at 07:00 Korea time.

## English walkthrough script

| Time | Screen action | Narration |
|---|---|---|
| 0:00–0:13 | Select **Try an example** and show the fictional request | This is BriefCheck. The request asks for a reorder button for returning shoppers, but “faster” gives the team no measurable target. |
| 0:13–0:34 | Select **Review on this device** and hold on **On device**, **Success measure**, and **Ask next** | Firebase AI Logic runs the review with Gemini Nano in Chrome. The full request stays on this device. The review shows the target user, desired outcome, success measure, scope, and questions for the requester. |
| 0:34–0:57 | Select **Review what to send** and remove the sentence about the holiday campaign | BriefCheck leaves out the line marked Private. I’m also removing the campaign timing. This is the request text I’m approving. |
| 0:57–1:16 | Select **Send and review** and hold on the completed result and **Cloud** badge | Firebase AI Logic sends the approved excerpt and review instructions to Gemini through App Check. The Cloud badge shows where this review ran. |
| 1:16–1:27 | Hold on **Ask next** | The product manager leaves with specific questions to take back to the requester before the team starts building. |

Warm up Gemini Nano and verify App Check before recording. Keep the recording on the app and use the fictional example. Check playback for both route badges and the visible edit before approval. Use clear English narration or readable English subtitles. Keep the final runtime under three minutes.

[Official rules](https://firebasehybridaihackathon.devpost.com/rules)
