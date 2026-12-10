# Setup Guide: AI Launchpad

This guide takes your team from "zip file" to "live website with logins, saved progress, and a leaderboard." Total cost: **$0**. No credit card is needed anywhere.

**Who does what:**
- 👑 **Team lead (one person)** does Steps 1–4, 6 and 7 once.
- 👥 **Everyone** does Step 5.
- After that, the whole team follows [CONTRIBUTING.md](CONTRIBUTING.md) for day-to-day work.

---

## The free stack (what we use and why)

| Job | Service | Free plan | Why this one |
|---|---|---|---|
| Store code, collaborate, review changes | **GitHub** | Free account | Industry standard. Pull requests let teammates review each other's work. |
| Code editor in the browser | **GitHub Codespaces** | 120 core-hours/month per person (about 60 hours on the default machine) | Works on Chromebooks and school laptops. Nothing to install. |
| Student logins | **Firebase Authentication** | Spark plan, 50,000 monthly users | Google sign-in and email/password built in. |
| Database (progress, leaderboard) | **Cloud Firestore** | 1 GiB storage, 50,000 reads and 20,000 writes per day | Enough for hundreds of students per day. |
| Website hosting | **Firebase Hosting** | 10 GB storage, 360 MB/day transfer, free `.web.app` address, HTTPS | Auto-deploys from GitHub and creates a preview link for every pull request. |
| Code framework | **React + Vite** | Open source | Fast, popular, great for interactive apps. |

> **Why Firebase and not Supabase?** Supabase is great, but its free projects **pause after a week with no database activity** and stay down until someone manually restores them. If judges open your site weeks after submission, it could be offline. Firebase's free Spark plan doesn't pause.

> **What happens if we go over a limit?** On the Spark plan, Firebase never charges you. That one feature just stops until the quota resets (daily limits reset at midnight Pacific time). **Never upgrade to the "Blaze" plan or add a billing account.** That's the only way charges can happen.

---

## Step 1: Create GitHub accounts 👥

Everyone on the team:
1. Go to **github.com** → **Sign up**. Use a personal email (school email accounts sometimes block outside services).
2. Turn on **two-factor authentication**: profile picture → **Settings** → **Password and authentication**.
3. Send your GitHub username to the team lead.

**Optional but recommended:** students 13+ can apply for the **GitHub Student Developer Pack** (education.github.com/pack). It includes **GitHub Pro** for free, which unlocks branch protection on private repositories (see Step 3).

---

## Step 2: Create the repository and upload the code 👑

### 2a. Create the empty repository
1. On GitHub, click **+** (top right) → **New repository**.
2. Name: `ai-launchpad` (or your team name).
3. Visibility: **Private** (so other teams can't copy your work before the competition). You can make it public later.
4. **Don't** add a README, .gitignore, or license (the project already has them).
5. Click **Create repository**.

### 2b. Upload the code (pick one option)

**Option A: Upload in the browser (no install needed)**
1. On your computer, unzip `ai-launchpad.zip`. **Show hidden files** so you can see the `.github` and `.devcontainer` folders and files like `.gitignore` (Mac: press `Cmd + Shift + .` in Finder. Windows: File Explorer → **View** → **Show** → **Hidden items**).
2. On the new empty repo page, click the link **uploading an existing file**.
3. Select **everything inside** the `ai-launchpad` folder (not the folder itself) and drag it onto the page. Use Chrome or Edge for folder uploads.
4. Check that `.github`, `.devcontainer`, `.gitignore` and `src` appear in the list, then click **Commit changes**.
5. If the hidden folders didn't upload, add them in a codespace later (Step 5) or use Option B.

**Option B: Using Git on your computer**
```bash
cd ai-launchpad          # the unzipped folder
git init -b main
git add .
git commit -m "Initial project"
git remote add origin https://github.com/YOUR-USERNAME/ai-launchpad.git
git push -u origin main
```

---

## Step 3: Invite teammates and protect `main` 👑

### Invite collaborators
1. Repo → **Settings** → **Collaborators** → **Add people**.
2. Enter each teammate's username. They'll get an email invite and must click **Accept**.
3. Collaborators on a personal repo can push branches and open/merge pull requests.

### Protect the `main` branch
This forces all changes to go through a pull request with a review, so nobody accidentally breaks the live site.

> Branch protection is free on **public** repos. On **private** repos it needs GitHub Pro (free with the Student Developer Pack). If you have neither, skip this and just follow the team rule: **never push directly to main.**

1. Repo → **Settings** → **Branches** → **Add branch protection rule** (or **Add classic branch protection rule**).
2. Branch name pattern: `main`
3. Check:
   - ✅ **Require a pull request before merging** → Required approvals: **1**
   - ✅ **Require status checks to pass before merging** → search for and select **build** (it shows up after the first pull request runs CI)
4. **Create**.

### Set up a task board (optional, recommended)
Repo → **Projects** → **New project** → **Board**. Make columns *To do / In progress / In review / Done*, then turn each task into an **Issue** and assign it to someone.

---

## Step 4: Create the Firebase project 👑

Use a **personal** Google account (school Google accounts often block the Firebase console).

### 4a. Create the project
1. Go to **console.firebase.google.com** → **Create a project**.
2. Name it (for example `ai-launchpad-yourteam`). Note the **Project ID** shown under the name. You'll need it.
3. **Turn off** Google Analytics (you don't need it, and it means less student data collected).
4. Click **Create project**. You're on the free **Spark** plan by default. Leave it that way.

### 4b. Register the web app and paste the config
1. On the project overview, click the **Web** icon (`</>`).
2. App nickname: `ai-launchpad-web`. Leave "Also set up Firebase Hosting" **unchecked** (we do that with the command line).
3. Click **Register app**. You'll see a `firebaseConfig` block like:
   ```js
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "ai-launchpad-yourteam.firebaseapp.com",
     projectId: "ai-launchpad-yourteam",
     ...
   };
   ```
4. Copy those values into **`src/firebase-config.js`** in the repo, replacing every `PASTE_...` value.
5. Also open **`.firebaserc`** and replace `PASTE_PROJECT_ID` with your Project ID.

> **Is it safe to put the API key in GitHub?** Yes. Firebase web config values are *identifiers*, not passwords. Your data is protected by `firestore.rules` (Step 6) and the Authorized domains list (Step 4c).

### 4c. Turn on sign-in methods
1. Left menu → **Build** → **Authentication** → **Get started**.
2. **Sign-in method** tab:
   - Click **Email/Password** → enable the first toggle → **Save**.
   - Click **Google** → **Enable** → choose a support email → **Save**.
3. **Settings** tab → **Authorized domains**. `localhost`, `YOUR-PROJECT.firebaseapp.com`, and `YOUR-PROJECT.web.app` are already there. Add any custom domain here later.

### 4d. Create the database
1. Left menu → **Build** → **Firestore Database** → **Create database**.
2. If asked for an edition, choose **Standard**.
3. Location: pick one near you (for example `nam5 (United States)`). **This can't be changed later.**
4. Choose **Start in production mode** (locked down). We'll upload our real rules in Step 6.
5. Click **Create**.

### 4e. Give teammates access to Firebase (optional)
Gear icon ⚙️ → **Project settings** → **Users and permissions** → **Add member** → their Google email → role **Editor**. Only people who will deploy or check the database need this. Most teammates only need GitHub.

### 4f. Commit the config
```bash
git checkout -b setup/firebase-config
git add src/firebase-config.js .firebaserc
git commit -m "Add Firebase config"
git push -u origin setup/firebase-config
```
Then open a pull request on GitHub and merge it.

---

## Step 5: Run the site yourself 👥

### Option A: GitHub Codespaces (recommended, works on any computer)
1. Go to the repo → green **Code** button → **Codespaces** tab → **Create codespace on main**.
2. Wait 2–3 minutes the first time. It installs everything automatically (Node, the project's packages, and the Firebase CLI).
3. In the terminal at the bottom, run:
   ```bash
   npm run dev
   ```
4. A popup says "Your application running on port 5173 is available." Click **Open in Browser**.
5. Edit any file and the page updates instantly.

**Save your free hours:** codespaces stop by themselves after 30 minutes idle, but **delete** old ones you don't need at github.com/codespaces (they use storage quota even when stopped).

**Sign-in inside Codespaces:** the preview address looks like `something-5173.app.github.dev`. Firebase blocks sign-in from addresses that aren't on the Authorized domains list. Since the site requires sign-in, either test on a pull-request preview link (Step 7) or add your codespace's address in **Authentication → Settings → Authorized domains**. Before Firebase is connected, the site uses browser-only demo accounts, so this only matters after Step 4.

### Option B: Your own computer
1. Install **Node.js LTS** (nodejs.org), **Git** (git-scm.com), and **VS Code** (code.visualstudio.com).
2. Then:
   ```bash
   git clone https://github.com/OWNER/ai-launchpad.git
   cd ai-launchpad
   npm install
   npm run dev
   ```
3. Open **http://localhost:5173**.

### Useful commands
| Command | What it does |
|---|---|
| `npm run dev` | Start the local dev site with live reload |
| `npm run check:content` | Check all lessons for mistakes (wrong answer index, missing fields…) |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Step 6: First deploy (database rules + website) 👑

Do this in a codespace (Firebase CLI is pre-installed) or on your computer after `npm install -g firebase-tools`.

```bash
# 1. Log in to Firebase
firebase login --no-localhost      # in Codespaces: open the link, sign in, paste the code back
# (on your own computer just use: firebase login)

# 2. Confirm the project
firebase use                       # should print your project ID from .firebaserc

# 3. Upload the database security rules
firebase deploy --only firestore:rules

# 4. Build and publish the website
npm run build
firebase deploy --only hosting
```

When it finishes you'll see:
```
Hosting URL: https://YOUR-PROJECT-ID.web.app
```
🎉 **That's your live site.** Open it, create an account, finish a lesson, and check that it shows up on the Leaderboard.

---

## Step 7: Auto-deploy from GitHub 👑

After this, **every pull request gets its own preview link**, and **merging into `main` updates the live site automatically.** Nobody else needs Firebase access to ship changes.

You must be an **admin** of the GitHub repo (the repo owner is).

```bash
firebase init hosting:github
```
Answer the prompts:
| Prompt | Answer |
|---|---|
| For which GitHub repository would you like to set up a GitHub workflow? | `YOUR-USERNAME/ai-launchpad` |
| Set up the workflow to run a build script before every deploy? | **Yes** |
| What script should be run before every deploy? | `npm ci && npm run build` |
| Set up automatic deployment to your site's live channel when a PR is merged? | **Yes** |
| What is the name of the GitHub branch associated with your site's live channel? | `main` |

This automatically:
- creates a Firebase service account,
- stores its key as a secret in your GitHub repo (**Settings → Secrets and variables → Actions**), and
- writes two files: `.github/workflows/firebase-hosting-pull-request.yml` and `.github/workflows/firebase-hosting-merge.yml`.

Commit those two files on a branch and open a pull request:
```bash
git checkout -b setup/auto-deploy
git add .github/workflows
git commit -m "Add Firebase auto-deploy"
git push -u origin setup/auto-deploy
```
Within a couple of minutes the bot comments on the PR with a preview URL. Merge it, and the live site updates.

> **Never** download or commit the service-account JSON key yourself. The command stores it safely as a GitHub secret. `.gitignore` already blocks files named like `*serviceAccount*.json`.

> **Preview links and sign-in:** preview URLs end in `.web.app`, so Google and email sign-in work there.

---

## Step 8: Stay within the free limits

| Resource | Free limit | What our site uses |
|---|---|---|
| Firestore writes | 20,000 / day | ~2 per completed lesson → ~285 students finishing *every* lesson per day |
| Firestore reads | 50,000 / day | ~1 per sign-in + ~25 per leaderboard view |
| Hosting transfer | 360 MB / day | ~0.2 MB per first visit → ~1,500+ new visitors per day |
| Auth | 50,000 monthly users | Far more than you'll need |

Check usage any time: Firebase console → **Firestore → Usage**, and **Hosting → Usage**.

**Optional:** registering a custom domain costs money, but the free `.web.app` address works fine. If your school or team already owns a domain, add it under **Hosting → Add custom domain**, then add it to **Authentication → Authorized domains**.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Sign-in page says "Demo mode" | `src/firebase-config.js` still has `PASTE_...` values. Do Step 4b. |
| `auth/unauthorized-domain` when signing in | Add the site's domain in **Authentication → Settings → Authorized domains**. |
| Google sign-in fails with a school account | Many schools block outside apps for student Google accounts. Use email + password instead. |
| "Missing or insufficient permissions" in the console | Rules weren't deployed. Run `firebase deploy --only firestore:rules`. |
| Leaderboard save fails after adding lots of lessons | Raise the `xp <= 2000` limit in `firestore.rules`, then redeploy the rules. |
| CI fails on a pull request | Click **Details** on the failed check. It's usually `check:content` telling you exactly which lesson step is wrong. |
| `firebase: command not found` | `npm install -g firebase-tools` |
| Codespace says you're out of hours | Hours reset monthly. Delete unused codespaces and use a smaller machine type. A teammate can also make the change from their own account. |
| Page is blank after deploy | Run `npm run build` before `firebase deploy`. The site is served from `dist/`. |
