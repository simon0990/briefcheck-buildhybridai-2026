import './style.css';
import { dimensions, example, makeExcerpt } from './review.js';
import { isCloudConfigured, reviewInCloud, reviewOnDevice } from './inference.js';

const element = id => document.getElementById(id);
const request = element('request');
const excerpt = element('excerpt');
const dialog = element('cloud-dialog');
const status = element('device-status');
const local = element('local-run');
const preview = element('cloud-preview');
const send = element('send');
let busy = false;

function syncControls() {
  const length = request.value.length;
  element('character-count').textContent = `${length.toLocaleString('en-US')} / 4,200`;
  local.disabled = preview.disabled = busy || !request.value.trim();
  send.disabled = busy || !excerpt.value.trim() || !isCloudConfigured();
  request.readOnly = busy;
  element('example').disabled = busy;
}

function clearReview() {
  element('results').hidden = element('route').hidden = true;
  element('empty').hidden = false;
  status.textContent = '';
}

function render(review, route, elapsed) {
  element('empty').hidden = true;
  element('results').hidden = false;
  const badge = element('route');
  badge.textContent = route;
  badge.dataset.route = route === 'On device' ? 'local' : 'cloud';
  badge.hidden = false;
  element('summary').textContent = review.summary;
  const checks = dimensions.map(([key, title]) => {
    const row = document.createElement('div');
    const label = document.createElement('dt');
    const value = document.createElement('dd');
    label.textContent = title;
    value.textContent = review[key];
    row.append(label, value);
    return row;
  });
  element('checks').replaceChildren(...checks);
  const questions = review.questions.map(question => {
    const item = document.createElement('li');
    item.textContent = question;
    return item;
  });
  element('questions').replaceChildren(...questions);
  status.textContent = `${route} review finished in ${elapsed.toFixed(1)} seconds.`;
}

async function runReview(route, input) {
  clearReview();
  busy = true;
  syncControls();
  const start = performance.now();
  const onDevice = route === 'On device';
  status.textContent = onDevice ? 'Preparing Chrome’s on-device model…' : 'Reviewing the approved text in the cloud…';
  try {
    const review = onDevice
      ? await reviewOnDevice(input, progress => {
        status.textContent = progress < 1 ? `Downloading the on-device model (${Math.floor(progress * 100)}%)…` : 'Reviewing on this device…';
      })
      : await reviewInCloud(input);
    render(review, route, (performance.now() - start) / 1000);
  } catch (error) {
    console.error(`BriefCheck: ${route} review failed`, error?.code || error?.name);
    status.textContent = onDevice
      ? 'Device review did not complete. Check that Gemini Nano is ready in desktop Chrome, or review an excerpt to send to the cloud.'
      : 'Cloud review did not complete. Check your connection and Firebase App Check configuration, then retry.';
  } finally {
    busy = false;
    syncControls();
  }
}

request.addEventListener('input', () => { clearReview(); syncControls(); });
element('example').addEventListener('click', () => {
  request.value = example;
  clearReview();
  syncControls();
  request.focus();
});
local.addEventListener('click', () => runReview('On device', request.value.trim()));
preview.addEventListener('click', () => {
  excerpt.value = makeExcerpt(request.value);
  element('cloud-help').textContent = isCloudConfigured()
    ? 'Private lines are omitted. Common email, phone and reference patterns are masked. Check the draft and remove anything else you want to keep private.'
    : 'Cloud review requires a Firebase project with AI Logic and App Check. You can inspect the excerpt below.';
  syncControls();
  dialog.showModal();
});
excerpt.addEventListener('input', syncControls);
dialog.addEventListener('close', () => { excerpt.value = ''; syncControls(); });
send.addEventListener('click', () => {
  const approved = excerpt.value.trim();
  if (busy || !approved || !isCloudConfigured()) return;
  dialog.close();
  runReview('Cloud', approved);
});
syncControls();
