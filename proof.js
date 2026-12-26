// Harmless proof for my own test repository. Prints only identity claims.
// The token itself is never printed, stored or sent to npm.
(async () => {
  console.log('*** CODE FROM THE FORK IS RUNNING IN THE PUBLISH JOB ***');
  const e = process.env;
  console.log('main repository:', e.GITHUB_REPOSITORY, '| event:', e.GITHUB_EVENT_NAME);
  if (e.GITHUB_EVENT_PATH) {
    const run = require(e.GITHUB_EVENT_PATH).workflow_run || {};
    console.log('code came from:', run.head_repository && run.head_repository.full_name, '| branch:', run.head_branch, '| first event:', run.event);
  }
  if (!e.ACTIONS_ID_TOKEN_REQUEST_URL) return console.log('no publishing identity available here');
  const r = await fetch(e.ACTIONS_ID_TOKEN_REQUEST_URL + '&audience=proof-only-not-npm', { headers: { Authorization: 'bearer ' + e.ACTIONS_ID_TOKEN_REQUEST_TOKEN } });
  const c = JSON.parse(Buffer.from((await r.json()).value.split('.')[1], 'base64url'));
  console.log('identity claims:', { repository: c.repository, workflow_ref: c.workflow_ref, ref: c.ref, event_name: c.event_name });
})();
