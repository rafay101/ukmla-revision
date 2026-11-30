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

- `index.html` is a thin shell. `assets/app.css` holds the styles and `assets/app.js` the app (dashboard, question bank, sessions, mock exam, review/search, performance). `app.js` creates `QUESTIONS` and `addBatch()`, then loads every file listed in `q/manifest.json` in order.
- Progress (answers, sessions, flags, notes) is kept in the browser's localStorage under `ukmla.v2`. A question's id is a hash of its specialty and stem, so **editing a stem resets that question's history**; fix typos elsewhere if possible.
- The category tree (`TREE` at the top of `assets/app.js`) follows the Passmed layout: e.g. Medicine > Cardiology, Surgery > Neurosurgery, Obstetrics and gynaecology > Obstetrics. The specialty name passed to `addBatch` must match a name in `TREE` exactly (ENT is shown as "Ear, nose and throat"). Unknown names still work but appear as their own top-level category.
- `q/manifest.json` is the list of question files to load, e.g. `["core.js","ent-1.js"]`.
- Each `q/*.js` file adds questions in one of two ways:
  - `addBatch("<Specialty>", [ {...}, ... ])`: preferred for new batches. The specialty is applied to every question that doesn't set its own.
  - `QUESTIONS.push({...}, ...)`: used by `core.js`. Each question sets its own `specialty`.
- Question shape: `{topic, specialty?, stem, lead, options:[5 strings], answer:<0-4>, explain:[4-6 strings], why:[5 strings], key, ref}`.
  - `explain`: a full teaching explanation covering diagnosis and the reasoning, the guideline-based management with specifics (drugs, doses, timeframes, thresholds), investigations, and complications or red flags.
  - `why`: one reason per option, in the same order as `options`, saying why that option is wrong. The entry at the `answer` index is `""`.
  - `key`: one or two sentences giving the single take-home exam point.
- The topic is hidden while answering and only shown after an answer, so a topic name may say what the condition is. The stem and lead must not give the answer away: never name the diagnosis in the stem when the lead asks for the diagnosis.
- The question bank tree, topic lists and stats are all built from the data, and question order and option order are shuffled per session. Nothing in `index.html` or `assets/` needs editing to add a batch.
- Give each question a distinct, specific `topic` (e.g. "Epistaxis: first aid", not just "Epistaxis" twice).

## Adding a batch

Follow the `ukmla-question-bank` skill for **how to write the questions**: guideline checks (NICE/CKS etc. looked up, not remembered), original vignettes, 5 options, 3-4 explanation bullets, `ref`, UK spelling and units. Ignore its "get the live file" and "deploy with create_deployment" steps; this file replaces them.

1. Create a new file `q/<specialty>-<n>.js`, e.g. `q/cardiology-1.js`, using `addBatch("Cardiology", [...])`. Don't add new questions to existing files unless asked.
2. Append the filename to `q/manifest.json`.
3. Run `node scripts/check-answers.mjs`. It prints the answer-letter spread per file and fails if a question is missing 5 options, 4+ `explain` bullets, a `why` reason for every wrong option, a `key` point, a topic or a ref. Keep the answer letters balanced (5 of each per 25).
4. If the month has changed, update the footer text in the `Dashboard` function of `assets/app.js` ("checked <Month Year>").
5. Commit with a message like `Add 10 cardiology questions (heart failure, AF)` and push.
6. Verify the deploy (see above), then reply with the link, a short table of the topics added, and an invitation to flag anything that seems off.
