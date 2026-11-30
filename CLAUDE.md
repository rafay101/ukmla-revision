# UKMLA revision quiz

A static quiz site (no framework, no build step) for UKMLA AKT revision.

- Live: https://ukmla-revision-rafay-0b0c.vercel.app
- GitHub: https://github.com/rafay101/ukmla-revision (branch `main`)
- Vercel project `ukmla-revision` is linked to the repo, so **every push to `main` deploys to production automatically**.

## Deploying

Commit and push to `main`. That is the whole deploy. Do **not** use the Vercel MCP `create_deployment` tool or re-send files through a connector: that was the old method, and it would go out of sync with GitHub. This folder is the source of truth, so don't fetch the live page to start from.

`gh` is installed at `~/.local/bin/gh` and is already signed in as `rafay101`, so `git push` works without a password.

After pushing, check that the deployment for the new commit reached `READY` (Vercel MCP `list_deployments` with `projectId: prj_G6wCyvZ0ezCaRo4HKXNtp2pGGjxs`, `teamId: team_RlHhRtMa1SPJLiY8WZjxZB8q`, `sha: <commit>`), then fetch the live URL and confirm the new questions load.

## How questions are stored

- `index.html` has the page, styles and app logic. It creates `QUESTIONS` and `addBatch()`, then loads every file listed in `q/manifest.json` in order.
- `q/manifest.json` is the list of question files to load, e.g. `["core.js","ent-1.js"]`.
- Each `q/*.js` file adds questions in one of two ways:
  - `addBatch("<Specialty>", [ {...}, ... ])`: preferred for new batches. The specialty is applied to every question that doesn't set its own.
  - `QUESTIONS.push({...}, ...)`: used by `core.js`. Each question sets its own `specialty`.
- Question shape: `{topic, specialty?, stem, lead, options:[5 strings], answer:<0-4>, explain:[3-4 strings], ref}`.
- The page builds the specialty and topic filters from the data, and shuffles question order and option order at display time. Nothing in `index.html` needs editing to add a batch.

## Adding a batch

Follow the `ukmla-question-bank` skill for **how to write the questions**: guideline checks (NICE/CKS etc. looked up, not remembered), original vignettes, 5 options, 3-4 explanation bullets, `ref`, UK spelling and units. Ignore its "get the live file" and "deploy with create_deployment" steps; this file replaces them.

1. Create a new file `q/<specialty>-<n>.js`, e.g. `q/cardiology-1.js`, using `addBatch("Cardiology", [...])`. Don't add new questions to existing files unless asked.
2. Append the filename to `q/manifest.json`.
3. Run `node scripts/check-answers.mjs`. It prints the answer-letter spread per file and fails if any question doesn't have exactly 5 options. Keep the letters balanced.
4. If the batch uses a new guideline body, or the month has changed, update the footer in `index.html` ("checked <Month Year>").
5. Commit with a message like `Add 10 cardiology questions (heart failure, AF)` and push.
6. Verify the deploy (see above), then reply with the link, a short table of the topics added, and an invitation to flag anything that seems off.
