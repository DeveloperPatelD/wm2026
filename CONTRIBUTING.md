# Contributing: How our team works

## The golden rule
**Never edit `main` directly.** Every change goes on its own branch → pull request (PR) → a teammate reviews → merge. Merging to `main` publishes the live site automatically.

---

## Daily workflow (about 5 minutes once you've done it twice)

### 1. Grab a task
Pick an Issue on the project board, assign yourself, and move it to **In progress**.

### 2. Start from the latest code and make a branch
In your codespace terminal (or on your computer):
```bash
git checkout main
git pull
git checkout -b yourname/short-description     # e.g. maya/ethics-deepfake-lesson
```
> **No terminal?** You can use the **Source Control** panel (the branch icon on the left side of VS Code). Click the branch name in the bottom-left corner → **Create new branch**.

### 3. Make your change and test it
```bash
npm run dev               # look at it in the browser
npm run check:content     # if you edited lessons
```
Check it on a phone-sized screen too: in Chrome press **F12**, then click the phone/tablet icon.

### 4. Save (commit) and upload (push)
```bash
git add .
git commit -m "Add deepfake spotting quiz to ethics section"
git push -u origin yourname/short-description
```
Write commit messages that say *what* changed, starting with a verb: "Add…", "Fix…", "Update…".

### 5. Open a pull request
GitHub shows a yellow banner: **Compare & pull request** → click it → fill out the template → **Create pull request**.
- The **CI** check runs automatically (content check + build).
- If auto-deploy is set up, a bot comments with a **preview link** so reviewers can try your change live.

### 6. Review and merge
- Ask a teammate to review. Reviewers: open the preview link, click through the change, leave comments or **Approve**.
- When approved and checks are green, click **Squash and merge**, then **Delete branch**.

### 7. If you get a merge conflict
It means two people edited the same lines. On the PR page click **Resolve conflicts**, keep the right version (delete the `<<<<<<<`, `=======`, `>>>>>>>` marker lines), then **Mark as resolved** → **Commit merge**. Ask for help if you're unsure. It's normal!

---

## Suggested team roles

| Role | Owns | Main files |
|---|---|---|
| Content lead: Fundamentals | Section 1 lessons and fact-checking | `src/content/fundamentals.js` |
| Content lead: Tools & Techniques | Section 2 lessons | `src/content/tools.js` |
| Content lead: Ethics | Section 3 lessons and the AI Detective game | `src/content/ethics.js` |
| UI / design | Visual design (currently bare-bones), mobile layout | `src/styles/global.css`, `src/components/` |
| Game / backend | XP, badges, streaks, Firebase, security rules | `src/lib/`, `firestore.rules` |
| QA and accessibility | Testing every lesson, keyboard and screen-reader checks | everything |

Because each section lives in its own file, content writers rarely conflict with each other.

---

## Writing lessons

Lessons live in `src/content/`. Each section file has **units**, each unit has **lessons**, and each lesson has **steps**. Each section ends with a **checkpoint**.

```js
{
  id: 'my-new-lesson',        // unique, lowercase-with-dashes, NEVER change after launch
  title: 'My new lesson',     // shown on the path
  icon: '🧪',                 // one emoji
  steps: [ /* steps go here, in order */ ],
}
```

> ⚠️ **Don't rename a lesson `id` after students have started.** Progress is saved by id, so renaming it erases everyone's completion of that lesson.

### Step types

**`info`**: a teaching card
```js
{
  type: 'info',
  title: 'What is a token?',
  body: 'A **token** is a chunk of text.\n• Bullet one\n• Bullet two\n1. Numbered also works',
}
```
Formatting: `**bold**`, lines starting with `• ` become bullets, `1. ` becomes a numbered list, and `\n` starts a new line.

**`mcq`**: multiple choice (2–4 options)
```js
{
  type: 'mcq',
  prompt: 'Which is an example of AI?',
  options: ['A calculator', 'A spam filter', 'A light switch'],
  answer: 1,                  // ← index, counting from 0! (1 = 'A spam filter')
  explain: 'Spam filters learn patterns from examples.',
}
```

**`tf`**: true / false
```js
{ type: 'tf', statement: 'AI has feelings.', answer: false, explain: '…' }
```

**`match`**: tap matching pairs (2–6 pairs)
```js
{
  type: 'match',
  prompt: 'Match each term.',
  pairs: [
    ['Model', 'The pattern-finder'],
    ['Input', 'What you give the model'],
  ],
}
```

**`sort`**: the identification game. Cards appear one at a time and the student taps a bucket.
```js
{
  type: 'sort',
  prompt: 'Ethical or not?',
  buckets: ['Ethical ✅', 'Not ethical 🚫'],
  items: [
    { text: 'Citing AI use in your essay', bucket: 0 },   // 0 = first bucket
    { text: 'Making a fake video of a classmate', bucket: 1 },
  ],
  explain: 'Consent and honesty are key.',
}
```

### Content guidelines
- **Short.** Info cards are ~2–4 sentences or ~5 bullets. Students are on phones.
- **Accurate.** Verify facts against reliable sources (official docs, universities, major news), and put the source link in your PR description.
- **Fair wrong answers.** Wrong options should be believable, not silly, at least most of the time.
- **Always `explain`.** Students learn the most from the explanation after a mistake.
- **Age-appropriate.** Our audience is grades 9–12.
- Run `npm run check:content` before pushing. It catches wrong answer indexes, missing fields, and duplicate ids.

---

## Where things are

```
src/
  content/          ← lessons (start here for content work)
  components/       ← reusable UI pieces (Steps, CompleteScreen, RichText)
  pages/            ← AuthScreen (sign-in gate), Learn, LessonPlayer, Profile, Leaderboard
  lib/
    game.js         ← XP amounts, ranks, badges, unlock rules, streaks
    progress.jsx    ← signed-in user + saving progress
    firebase.js     ← every backend call (Firebase, or browser-only demo mode)
  styles/global.css ← minimal layout CSS (no theme yet)
  firebase-config.js
firestore.rules     ← database security
scripts/check-content.mjs
```

### Common tweaks
- **Change XP amounts or ranks:** `src/lib/game.js` → `XP` and `RANKS`
- **Add a badge:** `src/lib/game.js` → add an entry to `BADGES` with a `check(progress)` function
- **Add a new step type:** make a component in `src/components/Steps.jsx`, register it in `STEP_COMPONENTS` in `src/pages/LessonPlayer.jsx`, add validation in `scripts/check-content.mjs`, and document it here
