# BriefCheck

BriefCheck helps product managers review incoming requests before they become engineering work. Paste a request to find the target user, desired outcome, success measure, scope, and the questions that will unblock it.

## Run locally

Use Node.js 24.12 or later and desktop Chrome. From the repository root:

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Select **Try an example**, then **Review on this device**. Chrome may need to download Gemini Nano the first time. Desktop Chrome 139 or later and [Chrome's Prompt API hardware requirements](https://developer.chrome.com/docs/ai/prompt-api#review_the_hardware_requirements) apply. See [Firebase's Chrome setup instructions](https://firebase.google.com/docs/ai-logic/hybrid/web/get-started#step-1) if the model is unavailable.

## Enable cloud review

1. In a Firebase project, register a Web app and enable Firebase AI Logic with the Gemini Developer API. Copy `.env.example` to `.env.local` and set the Web app's API key, app ID and project ID.
2. For local development, set up [App Check's debug provider](https://firebase.google.com/docs/app-check/web/debug-provider). With `npm run dev` and no reCAPTCHA site key, BriefCheck asks App Check to generate a debug token. Initiate a cloud review once, then register the browser console's debug token in the Firebase console and reload. Keep the debug token private.
3. For a hosted build, register the host with [App Check and reCAPTCHA v3](https://firebase.google.com/docs/app-check/web/recaptcha-provider), set `VITE_RECAPTCHA_SITE_KEY`, then run `npm run build`. Serve `dist/` over HTTPS. Cloud review uses `gemini-3.5-flash-lite` via the Gemini Developer API.
4. Open **Review what to send**, inspect the editable excerpt, then select **Send and review**. Try the provided fictional example during judging.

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
