# BriefCheck

BriefCheck helps product managers review incoming requests before they become engineering work. Paste a request to find the target user, desired outcome, success measure, scope, and the questions that will unblock it.

## Run locally

Use Node.js 24.12 or later and desktop Chrome 139 or later. In Chrome, enable `chrome://flags/#prompt-api-for-gemini-nano-multimodal-input` and relaunch. Check [Chrome's Prompt API hardware requirements](https://developer.chrome.com/docs/ai/prompt-api#review_the_hardware_requirements) before downloading the model. See [Firebase's Chrome setup guide](https://firebase.google.com/docs/ai-logic/hybrid/web/get-started#step-1).

From the repository root, run the following.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Select **Try an example**, then **Review on this device**. The first Gemini Nano download can take several minutes. The completed review shows an **On device** badge. This path works without Firebase project credentials.

## Enable cloud review

Cloud review uses `gemini-3.5-flash-lite` through the Gemini Developer API. For local testing within the model's free-tier quota, use a Firebase Spark project without a linked billing account. [Firebase pricing](https://firebase.google.com/docs/ai-logic/pricing) · [Supported models](https://firebase.google.com/docs/ai-logic/models?api=dev#general-use-models)

1. Register a Firebase Web app. In **AI Services → AI Logic**, select **Get started** and choose the **Gemini Developer API**. Confirm **Firebase AI Logic** is enforced in **Security → App Check → APIs**. Copy `.env.example` to `.env.local` and set the Web app's `apiKey`, `appId`, and `projectId`. [Firebase setup guide](https://firebase.google.com/docs/ai-logic/hybrid/web/get-started)
2. On localhost, leave `VITE_RECAPTCHA_SITE_KEY` blank and run `npm run dev`. Open Chrome DevTools and initiate a cloud review to generate a debug token. Register the token under the Web app's **Manage debug tokens** menu in **Security → App Check → Apps**, then reload. Keep the token private. [App Check debug provider](https://firebase.google.com/docs/app-check/web/debug-provider#localhost)
3. For a hosted build, register the host with reCAPTCHA v3 and register the reCAPTCHA secret for the Web app in Firebase App Check. Set `VITE_RECAPTCHA_SITE_KEY` to the site's public key, run `npm run build`, and serve `dist/` over HTTPS. [App Check and reCAPTCHA v3](https://firebase.google.com/docs/app-check/web/recaptcha-provider)
4. Select **Try an example** and **Review what to send**. Verify that the fictional `Private:` line is absent, edit the preview if desired, then select **Send and review**. The completed review shows a **Cloud** badge.

## Inference and data handling

- The original request uses Firebase AI Logic's `ONLY_ON_DEVICE` mode with Gemini Nano. The app checks for Chrome's local model interface before making the request. It checks the inference source that Firebase returns before showing the route on screen.
- When the device is unavailable, the same request can be reviewed using a separate, editable excerpt. BriefCheck removes lines marked `Private:` and masks common identifiers. It calls Firebase AI Logic in `ONLY_IN_CLOUD` mode only after the user approves the edited text. The masking is a convenience, so the user can read and change the excerpt before sending it.
- Request text lives in page memory. The app does not persist it, and cloud calls include the approved excerpt and review instructions. Example data is fictional.

## Verify

```sh
npm test
npm run build
```

The tests cover excerpt masking, keeping private text out of the prompt payload, and refusing incomplete result output. The live check is to run the supplied example on-device, then run the approved excerpt in the cloud and confirm both route labels and the review content. An unconfigured cloud route shows its setup status and prevents sending.

## Source and licensing

BriefCheck is a new project. AI coding assistance was used. The Firebase JavaScript SDK and Vite are dependencies. BriefCheck is licensed under the MIT License.
