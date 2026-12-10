// ═══════════════════════════════════════════════════════════════
//  SECTION 2 — Practical AI Tools & Techniques
//  How to edit: see CONTRIBUTING.md → "Writing lessons".
// ═══════════════════════════════════════════════════════════════

export default {
  id: 'tools',
  title: 'Practical AI Tools & Techniques',
  tagline: 'The technologies behind AI and how to use them well.',
  color: '#06B6D4',
  colorDark: '#0891A8',
  planet: 'Planet Prompt',
  units: [
    // ─────────────────────────────── UNIT 1
    {
      id: 'core-tech',
      title: 'Core AI Technologies',
      description: 'How AI reads, sees, hears, and moves.',
      lessons: [
        {
          id: 'nlp',
          title: 'Natural Language Processing',
          icon: '🗣️',
          steps: [
            {
              type: 'info',
              title: 'Teaching computers language',
              body: '**Natural Language Processing (NLP)** helps computers understand and produce human language.\n\nYou see it in:\n• Translation apps\n• Chatbots and AI assistants\n• Grammar checkers\n• **Sentiment analysis** (is this review positive or negative?)\n• Summarizing long articles',
            },
            {
              type: 'mcq',
              prompt: 'A company uses AI to sort 10,000 product reviews into “happy” and “unhappy.” This is called…',
              options: ['Computer vision', 'Sentiment analysis', 'Robotics', 'Speech synthesis'],
              answer: 1,
              explain: 'Sentiment analysis is an NLP task that detects the feeling or opinion in text.',
            },
          ],
        },
        {
          id: 'computer-vision',
          title: 'Seeing & reading',
          icon: '👁️',
          steps: [
            {
              type: 'info',
              title: 'Computer vision',
              body: '**Computer vision** lets AI understand images and video: recognizing faces, detecting objects on the road for self-driving cars, spotting disease in medical scans, or identifying plants from a photo.',
            },
            {
              type: 'info',
              title: 'Text extraction (OCR)',
              body: '**Optical Character Recognition (OCR)** is a kind of computer vision that turns pictures of text into real, editable text, like scanning a worksheet or photographing a sign and translating it.',
            },
            {
              type: 'mcq',
              prompt: 'You take a photo of handwritten notes and your app turns them into typed text. Which technology is that?',
              options: ['OCR / text extraction', 'Reinforcement learning', 'Speech recognition', 'Clustering'],
              answer: 0,
              explain: 'OCR extracts text from images.',
            },
          ],
        },
        {
          id: 'speech',
          title: 'Hearing & speaking',
          icon: '🎙️',
          steps: [
            {
              type: 'info',
              title: 'Two directions',
              body: '• **Speech recognition (speech-to-text)** turns spoken words into text, as in voice typing, captions, and smart speakers.\n• **Speech synthesis (text-to-speech)** turns text into a spoken voice, as in screen readers and navigation apps.',
            },
            {
              type: 'info',
              title: 'Accessibility superpower',
              body: 'Live captions help people who are deaf or hard of hearing, and text-to-speech helps people with low vision or dyslexia. Accessibility is one of AI’s most positive uses.',
            },
            {
              type: 'tf',
              statement: 'Automatic captions on a video are an example of speech recognition.',
              answer: true,
              explain: 'Captions convert spoken audio into text.',
            },
          ],
        },
        {
          id: 'robotics',
          title: 'Robotics & physical AI',
          icon: '🦾',
          steps: [
            {
              type: 'info',
              title: 'AI with a body',
              body: '**Physical AI** combines AI with robots and machines that act in the real world: warehouse robots, robot vacuums, surgical assistants, drones, and self-driving cars.\n\nThey use **sensors** (cameras, lidar, touch) to perceive, AI to decide, and motors to act.',
            },
            {
              type: 'match',
              prompt: 'Match the technology to an example.',
              pairs: [
                ['NLP', 'Translating a paragraph to French'],
                ['Computer vision', 'Detecting pedestrians on the road'],
                ['Speech recognition', 'Voice typing a text message'],
                ['Robotics', 'A robot sorting packages'],
              ],
            },
          ],
        },
      ],
    },

    // ─────────────────────────────── UNIT 2
    {
      id: 'agents-tools',
      title: 'Agents & Generative Tools',
      description: 'From chatbots to AI that takes action.',
      lessons: [
        {
          id: 'ai-agents',
          title: 'AI agents',
          icon: '🛰️',
          steps: [
            {
              type: 'info',
              title: 'From answering to doing',
              body: 'A chatbot **answers**. An **AI agent** can **take actions** to reach a goal: searching the web, using apps, writing and running code, or filling out forms. It works in a loop:\n**Observe → Plan → Act → Check → Repeat**',
            },
            {
              type: 'info',
              title: 'More power, more responsibility',
              body: 'Because agents act on their own, mistakes can have real effects, like sending the wrong email or buying the wrong thing. Good agent design keeps a **human in control** of important decisions.',
            },
            {
              type: 'mcq',
              prompt: 'What makes an AI agent different from a basic chatbot?',
              options: [
                'It uses emojis',
                'It can take actions with tools to complete a goal',
                'It only works offline',
                'It can’t make mistakes',
              ],
              answer: 1,
              explain: 'Agents can use tools and take multiple steps on their own to finish a task.',
            },
          ],
        },
        {
          id: 'genai-tools',
          title: 'Generative AI tools',
          icon: '🧰',
          steps: [
            {
              type: 'info',
              title: 'The toolbox',
              body: '• **Text & chat assistants**: brainstorm, explain, summarize, give feedback\n• **Image generators**: create art and graphics from prompts\n• **Video & animation tools**: generate or edit clips\n• **Music & audio tools**: create songs, sound effects, voices\n• **3D model generators**: create objects for games and design\n• **Multimodal tools**: handle text, images, and audio together',
            },
            {
              type: 'info',
              title: 'Before you use one',
              body: 'Tool names and features change fast. Before using any AI tool, check:\n• Is it allowed by your **school and teacher**?\n• Does it have an **age requirement**? (Many need users to be 13+ or 18+, or have parent permission.)\n• What does it do with your **data**?',
            },
            {
              type: 'match',
              prompt: 'Match the task to the type of tool.',
              pairs: [
                ['Draft a study plan', 'Text / chat assistant'],
                ['Make a poster illustration', 'Image generator'],
                ['Create a podcast intro jingle', 'Music / audio tool'],
                ['Design a game asset', '3D model generator'],
              ],
            },
          ],
        },
      ],
    },

    // ─────────────────────────────── UNIT 3
    {
      id: 'prompting',
      title: 'Prompt Engineering',
      description: 'Get better results by asking better questions.',
      lessons: [
        {
          id: 'prompt-basics',
          title: 'Prompt basics',
          icon: '✍️',
          steps: [
            {
              type: 'info',
              title: 'A good prompt has 4 parts',
              body: '• **Goal**: what you want (“Explain photosynthesis…”)\n• **Context**: who it’s for and why (“…to a 9th grader studying for a quiz”)\n• **Format**: how it should look (“…in 5 bullet points”)\n• **Limits**: rules to follow (“…under 100 words, no jargon”)',
            },
            {
              type: 'mcq',
              prompt: 'Which prompt will most likely get the most useful answer?',
              options: [
                'photosynthesis',
                'Tell me about plants.',
                'Explain photosynthesis to a 9th grader in 5 bullet points, under 100 words, with one real-world example.',
                'Write everything you know about science.',
              ],
              answer: 2,
              explain: 'It includes a goal, context, format, and limits.',
            },
            {
              type: 'tf',
              statement: 'If the first answer isn’t great, you should give up on AI for that task.',
              answer: false,
              explain: 'Prompting is a conversation. Refine it: add details, give examples, or ask it to try a different approach.',
            },
          ],
        },
        {
          id: 'prompt-pro',
          title: 'Level-up prompting',
          icon: '🚀',
          steps: [
            {
              type: 'info',
              title: 'Pro techniques',
              body: '• **Give examples** (“few-shot”): show 1–2 samples of what you want\n• **Ask for steps**: “Walk through this step by step”\n• **Flip it**: “Ask me 3 questions before you answer”\n• **Iterate**: “Make it shorter,” “Add a counterargument”',
            },
            {
              type: 'info',
              title: 'Use AI as a tutor, not a ghostwriter',
              body: 'Some of the best prompts for learning:\n• “Quiz me on Chapter 4, one question at a time.”\n• “I think the answer is X. Where is my reasoning wrong?”\n• “Explain this again using a sports analogy.”',
            },
            {
              type: 'sort',
              prompt: 'Which prompts help you LEARN, and which just do the work for you?',
              buckets: ['Helps me learn', 'Does it for me'],
              items: [
                { text: '“Quiz me on the causes of WWI.”', bucket: 0 },
                { text: '“Write my 5-paragraph essay on WWI.”', bucket: 1 },
                { text: '“Explain where my math reasoning went wrong.”', bucket: 0 },
                { text: '“Solve all 20 homework problems.”', bucket: 1 },
                { text: '“Give feedback on my thesis statement.”', bucket: 0 },
              ],
              explain: 'Using AI to practice, get feedback, and understand builds real skills.',
            },
          ],
        },
      ],
    },

    // ─────────────────────────────── UNIT 4
    {
      id: 'builder-techniques',
      title: 'How Builders Customize AI',
      description: 'RAG, fine-tuning, and more.',
      lessons: [
        {
          id: 'rag',
          title: 'Retrieval-Augmented Generation',
          icon: '📚',
          steps: [
            {
              type: 'info',
              title: 'Open-book AI',
              body: '**Retrieval-Augmented Generation (RAG)** gives an AI an “open-book test.” Before answering, the system:\n1. **Retrieves** relevant documents (like your school handbook)\n2. **Adds** them to the prompt\n3. **Generates** an answer based on those documents',
            },
            {
              type: 'info',
              title: 'Why it matters',
              body: 'RAG helps AI answer with **up-to-date** or **private** information it was never trained on, and it can show **sources**. It reduces hallucinations, but doesn’t eliminate them.',
            },
            {
              type: 'mcq',
              prompt: 'Your school builds a chatbot that answers questions using the official student handbook. Which technique fits best?',
              options: ['Diffusion', 'RAG', 'Clustering', 'Speech synthesis'],
              answer: 1,
              explain: 'RAG retrieves the relevant handbook pages and uses them to answer.',
            },
          ],
        },
        {
          id: 'fine-tuning',
          title: 'Fine-tuning & transfer learning',
          icon: '🎛️',
          steps: [
            {
              type: 'info',
              title: 'Don’t start from scratch',
              body: '**Transfer learning** reuses a model trained on one task as a starting point for another, like how knowing Spanish makes learning Italian easier.\n\n**Fine-tuning** is extra training on a smaller, specialized dataset so the model gets better at a specific job (like medical notes or your company’s writing style).',
            },
            {
              type: 'match',
              prompt: 'Match the technique.',
              pairs: [
                ['Transfer learning', 'Reuse knowledge from one task for another'],
                ['Fine-tuning', 'Extra training on specialized data'],
                ['RAG', 'Look up documents before answering'],
                ['Prompt engineering', 'Write better instructions'],
              ],
            },
          ],
        },
        {
          id: 'reinforcement-learning',
          title: 'Reinforcement learning',
          icon: '🎮',
          steps: [
            {
              type: 'info',
              title: 'Learning by reward',
              body: 'In **reinforcement learning (RL)**, an AI **agent** takes **actions** in an **environment** and gets **rewards** for good outcomes. Over many tries, it learns a strategy that earns the most reward.\n\nRL has taught AI to master games, control robots, and manage energy use.',
            },
            {
              type: 'info',
              title: 'RL + humans',
              body: 'Many chatbots are improved with **reinforcement learning from human feedback (RLHF)**. People rate answers, and the model learns to give responses humans find more helpful and safe.',
            },
            {
              type: 'mcq',
              prompt: 'In reinforcement learning, what tells the AI it did something good?',
              options: ['A label', 'A reward', 'A prompt', 'A token'],
              answer: 1,
              explain: 'Rewards (and penalties) guide what the agent learns.',
            },
          ],
        },
        {
          id: 'human-in-the-loop',
          title: 'Human-in-the-loop',
          icon: '🤝',
          steps: [
            {
              type: 'info',
              title: 'Humans stay in charge',
              body: '**Human-in-the-loop (HITL)** means people review, correct, or approve AI decisions, especially when the stakes are high. Humans also label training data and give feedback that improves models.',
            },
            {
              type: 'sort',
              prompt: 'Should a human review the AI’s decision?',
              buckets: ['Human must review', 'Fine to automate'],
              items: [
                { text: 'Diagnosing a serious illness', bucket: 0 },
                { text: 'Suggesting the next song in a playlist', bucket: 1 },
                { text: 'Deciding if a student is suspended', bucket: 0 },
                { text: 'Sorting photos by date', bucket: 1 },
                { text: 'Approving a loan application', bucket: 0 },
              ],
              explain: 'The higher the impact on someone’s life, the more important human oversight becomes.',
            },
          ],
        },
      ],
    },
  ],

  checkpoint: {
    id: 'tools-checkpoint',
    title: 'Checkpoint: Tools & Techniques',
    icon: '🏆',
    steps: [
      {
        type: 'match',
        prompt: 'Match the technology.',
        pairs: [
          ['OCR', 'Turns images of text into text'],
          ['Sentiment analysis', 'Detects opinion in text'],
          ['AI agent', 'Takes actions to reach a goal'],
          ['RLHF', 'Improves models with human ratings'],
        ],
      },
      {
        type: 'mcq',
        prompt: 'Which prompt is strongest?',
        options: [
          'Help with history',
          'Make a 10-question multiple-choice quiz on the French Revolution for a 10th grader, with answers at the end.',
          'History quiz',
          'Tell me stuff',
        ],
        answer: 1,
        explain: 'Clear goal, audience, format, and length.',
      },
      {
        type: 'tf',
        statement: 'RAG lets an AI answer using documents it retrieves at the moment you ask.',
        answer: true,
        explain: 'That’s the “retrieval” in Retrieval-Augmented Generation.',
      },
      {
        type: 'mcq',
        prompt: 'Why should humans stay “in the loop” for high-stakes AI decisions?',
        options: [
          'AI is always wrong',
          'Mistakes can seriously affect people’s lives, so humans should check and be accountable',
          'It makes the AI run faster',
          'It’s required for all apps',
        ],
        answer: 1,
        explain: 'Human oversight catches errors and keeps people accountable.',
      },
    ],
  },
};
