import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
import { getAI, getGenerativeModel, GoogleAIBackend, InferenceMode, InferenceSource, Schema } from 'firebase/ai';
import { dimensions, parseReview, reviewPrompt } from './review.js';

const env = import.meta.env;
const cloudConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  appId: env.VITE_FIREBASE_APP_ID,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
};

const generationConfig = {
  responseMimeType: 'application/json',
  responseSchema: Schema.object({
    properties: {
      summary: Schema.string(),
      ...Object.fromEntries(dimensions.map(([key]) => [key, Schema.string()])),
      questions: Schema.array({ items: Schema.string() }),
    },
  }),
};
const textFields = ['summary', ...dimensions.map(([key]) => key)];
const deviceSchema = {
  type: 'object',
  properties: {
    ...Object.fromEntries(textFields.map(key => [key, { type: 'string' }])),
    questions: { type: 'array', items: { type: 'string' } },
  },
  required: [...textFields, 'questions'],
  additionalProperties: false,
};

let deviceModel;
let cloudModel;

function getDeviceModel() {
  if (deviceModel) return deviceModel;
  if (typeof window.LanguageModel?.availability !== 'function') {
    throw new Error('Chrome’s on-device model is unavailable.');
  }
  // Firebase's browser adapter runs ONLY_ON_DEVICE via Chrome's Prompt API.
  // When there is no cloud config, this named app is only used in device mode.
  const app = initializeApp({ projectId: 'briefcheck-local', apiKey: 'local-only', appId: 'local-only' }, 'briefcheck-device');
  deviceModel = getGenerativeModel(getAI(app, { backend: new GoogleAIBackend() }), {
    mode: InferenceMode.ONLY_ON_DEVICE,
    onDeviceParams: {
      createOptions: { expectedInputs: [{ type: 'text', languages: ['en'] }], expectedOutputs: [{ type: 'text', languages: ['en'] }] },
      promptOptions: { responseConstraint: deviceSchema },
    },
  });
  return deviceModel;
}

export function isCloudConfigured() {
  return Object.values(cloudConfig).every(Boolean) && Boolean(env.VITE_RECAPTCHA_SITE_KEY || env.DEV);
}

function getCloudModel() {
  if (cloudModel) return cloudModel;
  if (!isCloudConfigured()) throw new Error('Cloud review needs a Firebase project with AI Logic and App Check configured.');
  const app = initializeApp(cloudConfig, 'briefcheck-cloud');
  const siteKey = env.VITE_RECAPTCHA_SITE_KEY;
  if (env.DEV && !siteKey && !globalThis.FIREBASE_APPCHECK_DEBUG_TOKEN) {
    globalThis.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  }
  initializeAppCheck(app, {
    provider: new ReCaptchaV3Provider(siteKey || 'local-development'),
    isTokenAutoRefreshEnabled: true,
  });
  cloudModel = getGenerativeModel(getAI(app, { backend: new GoogleAIBackend() }), {
    mode: InferenceMode.ONLY_IN_CLOUD,
    inCloudParams: { model: 'gemini-3.5-flash-lite', generationConfig },
  });
  return cloudModel;
}

export async function reviewOnDevice(text, onProgress) {
  const model = getDeviceModel();
  await model.initializeDeviceModel(onProgress);
  const result = await model.generateContent(reviewPrompt(text));
  if (result.response.inferenceSource !== InferenceSource.ON_DEVICE) {
    throw new Error('The SDK did not report an on-device result.');
  }
  return parseReview(result.response.text());
}

export async function reviewInCloud(text) {
  const result = await getCloudModel().generateContent(reviewPrompt(text));
  if (result.response.inferenceSource !== InferenceSource.IN_CLOUD) {
    throw new Error('The SDK did not report a cloud result.');
  }
  return parseReview(result.response.text());
}
