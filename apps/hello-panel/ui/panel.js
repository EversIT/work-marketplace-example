// bridge.js is copied from work-extension-sdk/bridge/bridge.js; see docs/bridge.md.
// This file is a separate script because the page's policy allows scripts from the package only, never inline ones.
import { connect } from './bridge.js';

const msg = document.getElementById('msg');
const save = document.getElementById('save');
try {
  const bridge = await connect();
  const ctx = await bridge.context();
  const saved = await bridge.storage.get('greeting', 'user');
  // textContent, never innerHTML: values from work are data, not markup.
  msg.textContent = `${saved?.value ?? 'Hello'} from ${ctx.issue.key}, ${ctx.user.displayName}!`;
  save.hidden = false;
  save.addEventListener('click', async () => {
    await bridge.storage.set('greeting', 'user', 'Hello again');
    await bridge.toast('success', 'Saved');
  });
  bridge.on('context.changed', (c) => { msg.textContent = `Now on ${c.issue.key}`; });
  bridge.on('theme.changed', ({ mode }) => { document.documentElement.dataset.theme = mode; });
  bridge.ready();
  await bridge.resize(document.body.scrollHeight + 24);
} catch (err) {
  msg.textContent = err.message;
}
