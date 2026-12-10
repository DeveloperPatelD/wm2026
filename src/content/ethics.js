// ═══════════════════════════════════════════════════════════════
//  SECTION 3 — Ethical AI Usage
//  How to edit: see CONTRIBUTING.md → "Writing lessons".
// ═══════════════════════════════════════════════════════════════

export default {
  id: 'ethics',
  title: 'Ethical AI Usage',
  tagline: 'Use AI honestly, safely, and fairly.',
  color: '#F43F5E',
  colorDark: '#C92A48',
  planet: 'Planet Integrity',
  units: [
    // ─────────────────────────────── UNIT 1
    {
      id: 'responsible-ai',
      title: 'Responsible AI',
      description: 'The ground rules for using AI well.',
      lessons: [
        {
          id: 'responsible-use',
          title: 'What is responsible AI use?',
          icon: '🧭',
          steps: [
            {
              type: 'info',
              title: 'Five principles',
              body: '• **Honesty**: be open about when you used AI\n• **Accuracy**: verify what AI tells you\n• **Fairness**: watch for bias and don’t use AI to harm others\n• **Privacy**: protect your data and other people’s\n• **Accountability**: *you* are responsible for what you submit, post, or share',
            },
            {
              type: 'sort',
              prompt: 'Responsible or not?',
              buckets: ['Responsible', 'Not responsible'],
              items: [
                { text: 'Fact-checking an AI summary before using it', bucket: 0 },
                { text: 'Posting an AI-made “news” photo as if it were real', bucket: 1 },
                { text: 'Telling your teacher which parts you used AI for', bucket: 0 },
                { text: 'Using AI to write mean comments about a classmate', bucket: 1 },
                { text: 'Turning off chat history when discussing personal topics', bucket: 0 },
              ],
              explain: 'Responsible use = honest, accurate, fair, private, and accountable.',
            },
          ],
        },
      ],
    },

    // ─────────────────────────────── UNIT 2
    {
      id: 'truth-trust',
      title: 'Truth & Trust',
      description: 'Deepfakes, misinformation, and how to spot them.',
      lessons: [
        {
          id: 'deepfakes',
          title: 'Deepfakes & manipulation',
          icon: '🎭',
          steps: [
            {
              type: 'info',
              title: 'What is a deepfake?',
              body: 'A **deepfake** is AI-generated or AI-edited media (video, image, or audio) that makes it look or sound like someone said or did something they never did.',
            },
            {
              type: 'info',
              title: 'Real harms',
              body: '• **Scams**: cloned voices of family members asking for money\n• **Bullying & harassment**: fake embarrassing or explicit images of real people. This causes serious harm and **can be a crime**.\n• **Election misinformation**: fake clips of candidates\n\nNever create or share a deepfake of a real person without their consent.',
            },
            {
              type: 'info',
              title: 'Spotting fakes',
              body: 'Visual glitches (weird hands, blurry edges) are getting harder to see. Better strategies:\n• **Check the source**: who posted it first?\n• **Look for confirmation** from trusted news outlets\n• **Ask: does this seem designed to make me angry or shocked?**\n• For a suspicious call: hang up and call the person back on a known number',
            },
            {
              type: 'mcq',
              prompt: 'You get a voice message that sounds exactly like your cousin asking you to send money urgently. Best move?',
              options: [
                'Send it fast. It’s an emergency!',
                'Hang up and contact your cousin directly using a number you already know',
                'Reply with your bank info so they can send it back later',
                'Forward the message to everyone',
              ],
              answer: 1,
              explain: 'Voice cloning makes scams convincing. Verify through a separate, trusted channel.',
            },
          ],
        },
        {
          id: 'misinformation',
          title: 'Misinformation & disinformation',
          icon: '📰',
          steps: [
            {
              type: 'info',
              title: 'Know the difference',
              body: '• **Misinformation**: false information shared *without* meaning to deceive (your aunt shares a fake story she believes)\n• **Disinformation**: false information spread *on purpose* to deceive\n\nAI makes both faster and cheaper to produce.',
            },
            {
              type: 'info',
              title: 'Use SIFT',
              body: '**S**top: pause before you react or share\n**I**nvestigate the source: who made this?\n**F**ind better coverage: what do other reliable sources say?\n**T**race claims to the original context',
            },
            {
              type: 'match',
              prompt: 'Match the SIFT step.',
              pairs: [
                ['Stop', 'Pause before sharing'],
                ['Investigate', 'Check who made it'],
                ['Find', 'Look for other reliable coverage'],
                ['Trace', 'Go back to the original source'],
              ],
            },
            {
              type: 'tf',
              statement: 'Someone who shares a false story they truly believe is spreading misinformation, not disinformation.',
              answer: true,
              explain: 'Disinformation requires intent to deceive.',
            },
          ],
        },
      ],
    },

    // ─────────────────────────────── UNIT 3
    {
      id: 'fairness-privacy',
      title: 'Fairness & Privacy',
      description: 'Bias, discrimination, and protecting your data.',
      lessons: [
        {
          id: 'bias',
          title: 'AI bias & discrimination',
          icon: '⚖️',
          steps: [
            {
              type: 'info',
              title: 'Where bias comes from',
              body: 'AI learns from data made by people, and that data can reflect unfair patterns from the past. If the data is **unbalanced** or **biased**, the AI can repeat or even amplify that bias.',
            },
            {
              type: 'info',
              title: 'Real examples',
              body: '• Researchers found some facial-analysis systems made **far more errors on darker-skinned women** than on lighter-skinned men (the 2018 “Gender Shades” study).\n• An experimental hiring tool was reported to **downgrade résumés** that mentioned women’s organizations, because it learned from past hiring patterns.',
            },
            {
              type: 'mcq',
              prompt: 'What’s the most common root cause of AI bias?',
              options: [
                'The AI decides to be unfair',
                'Biased or unbalanced training data',
                'Using too many GPUs',
                'Typing prompts in lowercase',
              ],
              answer: 1,
              explain: 'Models learn patterns in their data, including unfair ones.',
            },
            {
              type: 'tf',
              statement: 'Because AI uses math, it is automatically neutral and fair.',
              answer: false,
              explain: 'Math applied to biased data still produces biased results.',
            },
          ],
        },
        {
          id: 'privacy',
          title: 'Privacy & data security',
          icon: '🔒',
          steps: [
            {
              type: 'info',
              title: 'Think before you paste',
              body: 'What you type into an AI tool may be **stored**, reviewed, or used to **train** future models, depending on the tool and your settings.\n\n**Never share:** passwords, your address or phone number, ID numbers, private photos, or other people’s personal information.',
            },
            {
              type: 'sort',
              prompt: 'Safe to share with a public AI tool?',
              buckets: ['OK to share', 'Don’t share'],
              items: [
                { text: 'A general question about the water cycle', bucket: 0 },
                { text: 'Your account password', bucket: 1 },
                { text: 'A friend’s private messages', bucket: 1 },
                { text: 'Your essay draft with your name removed', bucket: 0 },
                { text: 'Your home address', bucket: 1 },
              ],
              explain: 'Keep personal, private, and other people’s information out of AI tools.',
            },
          ],
        },
      ],
    },

    // ─────────────────────────────── UNIT 4
    {
      id: 'honesty-ownership',
      title: 'Honesty & Ownership',
      description: 'Copyright, credit, and academic integrity.',
      lessons: [
        {
          id: 'copyright',
          title: 'Copyright & intellectual property',
          icon: '©️',
          steps: [
            {
              type: 'info',
              title: 'Who owns AI art?',
              body: '**Intellectual property (IP)** protects creative work. In the U.S., the Copyright Office has said that work made **entirely by AI**, without meaningful human creative input, generally **can’t be copyrighted**.\n\nThere are also ongoing lawsuits about whether training AI on artists’ and writers’ work without permission is fair.',
            },
            {
              type: 'info',
              title: 'Respect creators',
              body: '• Don’t use AI to copy a living artist’s exact style to sell as your own\n• Don’t pass off AI work as 100% yours\n• Credit tools and sources, just like citing a book',
            },
            {
              type: 'tf',
              statement: 'In the U.S., an image made entirely by AI with no human creative input is generally not protected by copyright.',
              answer: true,
              explain: 'Copyright protection generally requires human authorship.',
            },
          ],
        },
        {
          id: 'academic-honesty',
          title: 'Academic honesty',
          icon: '🎓',
          steps: [
            {
              type: 'info',
              title: 'The golden rules',
              body: '1. **Follow your teacher’s AI policy.** It can differ by class and assignment.\n2. **Disclose** when and how you used AI.\n3. **Cite** AI like a source when you use its words or ideas.\n4. **Use AI to learn, not to skip learning.**',
            },
            {
              type: 'info',
              title: 'Example disclosure',
              body: '“I used an AI chatbot to brainstorm topic ideas and to check my grammar. All research, analysis, and writing are my own.”',
            },
            {
              type: 'sort',
              prompt: 'Learning with AI or cheating with AI?',
              buckets: ['Learning ✅', 'Cheating 🚫'],
              items: [
                { text: 'Asking AI to quiz you before a test', bucket: 0 },
                { text: 'Submitting an AI-written essay as your own', bucket: 1 },
                { text: 'Using AI during a test when it’s not allowed', bucket: 1 },
                { text: 'Asking AI to explain a confusing concept', bucket: 0 },
                { text: 'Paraphrasing AI text to hide that you used it', bucket: 1 },
              ],
              explain: 'Transparency and following the rules are what separate learning from cheating.',
            },
          ],
        },
      ],
    },
  ],

  // The ethics checkpoint is the "identification game" — sort scenarios
  checkpoint: {
    id: 'ethics-checkpoint',
    title: 'Checkpoint: AI Detective',
    icon: '🕵️',
    steps: [
      {
        type: 'info',
        title: 'AI Detective Challenge',
        body: 'You’re the detective. For each case, decide: is this **ethical AI use** or **not ethical**? Get them all right for a bonus!',
      },
      {
        type: 'sort',
        prompt: 'Case file #1: Ethical or not?',
        buckets: ['Ethical ✅', 'Not ethical 🚫'],
        items: [
          { text: 'A student uses AI to make flashcards from their own notes', bucket: 0 },
          { text: 'Someone makes a fake video of the principal announcing no school', bucket: 1 },
          { text: 'A journalist uses AI to transcribe an interview, then checks it', bucket: 0 },
          { text: 'A team submits AI-generated art in a “no AI” contest', bucket: 1 },
          { text: 'A teacher labels an AI-generated example as “made with AI”', bucket: 0 },
          { text: 'A user uploads a classmate’s photo to make a fake image of them', bucket: 1 },
        ],
        explain: 'Consent, honesty, and following the rules are the key clues.',
      },
      {
        type: 'mcq',
        prompt: 'Case file #2: A shocking video of a celebrity goes viral. Which clue is the BIGGEST red flag?',
        options: [
          'It has a lot of views',
          'No reliable news outlet has reported it, and the original poster is a brand-new account',
          'The video is in color',
          'Your friend shared it',
        ],
        answer: 1,
        explain: 'Lack of credible confirmation plus an unknown source is a major warning sign.',
      },
      {
        type: 'mcq',
        prompt: 'Case file #3: An AI hiring tool rejects most applicants from one neighborhood. What should happen?',
        options: [
          'Nothing. The AI is objective.',
          'Pause it, audit the training data for bias, and have humans review decisions',
          'Hide the results',
          'Use it for more jobs',
        ],
        answer: 1,
        explain: 'Bias audits and human oversight are essential for fair AI.',
      },
      {
        type: 'sort',
        prompt: 'Case file #4: Privacy check. Safe or risky?',
        buckets: ['Safe', 'Risky'],
        items: [
          { text: 'Asking AI to explain a chemistry concept', bucket: 0 },
          { text: 'Pasting your friend’s medical info into a chatbot', bucket: 1 },
          { text: 'Sharing your login code with an “AI helper” website', bucket: 1 },
          { text: 'Asking for feedback on an anonymous essay draft', bucket: 0 },
        ],
        explain: 'Protect your own information and other people’s.',
      },
    ],
  },
};
