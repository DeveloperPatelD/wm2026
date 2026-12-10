# 🚀 AI Launchpad

An interactive, gamified AI learning portal for high school students (grades 9–12). Students sign in and work through bite-sized lessons in three sections:

1. **Fundamental AI Concepts**: what AI is, machine learning, neural networks, generative AI, hallucinations, data centers
2. **Practical AI Tools & Techniques**: NLP, computer vision, speech, robotics, agents, generative tools, prompt engineering, RAG, fine-tuning, reinforcement learning, human-in-the-loop
3. **Ethical AI Usage**: responsible use, deepfakes, misinformation, bias, privacy, copyright, academic honesty, plus the **AI Detective** identification game

## Features
**Current state: bare-bones.** Plain HTML with browser-default styling and no color palette. Design gets added on top later.

- Sign-in required: students must sign in or create an account (email/password or Google) before seeing anything
- Lesson list with open, locked, and done status (lessons unlock in order within each section)
- Five question types: info cards, multiple choice, true/false, matching, and card sorting (the identification game)
- XP, perfect-score bonuses, and 7 ranks (Cadet → Star Admiral)
- Daily streaks, 11 badges, progress bars, and a leaderboard
- Missed questions come back at the end of the lesson

## Tech
React + Vite · Firebase Authentication, Cloud Firestore and Hosting (free Spark plan) · GitHub Actions

## Getting started
- **First-time setup (team lead):** [SETUP.md](SETUP.md)
- **How the team works and how to write lessons:** [CONTRIBUTING.md](CONTRIBUTING.md)

Quick start:
```bash
npm install
npm run dev      # → http://localhost:5173
```
Until you add your Firebase config (SETUP.md Step 4), the site runs in **demo mode**: practice accounts and progress are stored only in your browser. After that it uses real Firebase accounts and the shared leaderboard.
