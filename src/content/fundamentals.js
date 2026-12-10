// ═══════════════════════════════════════════════════════════════
//  SECTION 1 — Fundamental AI Concepts
//  How to edit: see CONTRIBUTING.md → "Writing lessons".
//  Step types: info, mcq, tf, match, sort
// ═══════════════════════════════════════════════════════════════

export default {
  id: 'fundamentals',
  title: 'Fundamental AI Concepts',
  tagline: 'What AI is, how it learns, and where it lives.',
  color: '#8B5CF6',
  colorDark: '#6D3FD9',
  planet: 'Planet Byte',
  units: [
    // ─────────────────────────────── UNIT 1
    {
      id: 'meet-ai',
      title: 'Meet AI',
      description: 'What artificial intelligence is (and isn’t).',
      lessons: [
        {
          id: 'what-is-ai',
          title: 'What is AI?',
          icon: '🤖',
          steps: [
            {
              type: 'info',
              title: 'AI in one sentence',
              body: '**Artificial intelligence (AI)** is technology that lets computers do tasks that normally need human thinking: recognizing images, understanding language, making predictions, and making decisions.',
            },
            {
              type: 'info',
              title: 'You already use it',
              body: 'AI is hiding in plain sight:\n• Autocorrect and text suggestions\n• Face unlock on your phone\n• “Recommended for you” on video apps\n• Spam filters in email\n• Traffic predictions in map apps',
            },
            {
              type: 'mcq',
              prompt: 'Which of these is an example of AI?',
              options: [
                'A calculator adding 2 + 2',
                'A music app suggesting songs based on what you’ve played',
                'A light switch turning on a lamp',
                'A printer printing a document',
              ],
              answer: 1,
              explain: 'Recommendations come from a model that learned patterns in your listening history. A calculator follows fixed rules a human wrote. It doesn’t learn anything.',
            },
            {
              type: 'tf',
              statement: 'AI systems understand and feel things the same way humans do.',
              answer: false,
              explain: 'Today’s AI finds patterns in data using math. It can sound human, but it doesn’t have feelings or experiences the way people do.',
            },
          ],
        },
        {
          id: 'how-ai-works',
          title: 'How does AI work?',
          icon: '⚙️',
          steps: [
            {
              type: 'info',
              title: 'Rules vs. learning',
              body: 'In **traditional programming**, humans write every rule: “if the email contains X, mark it spam.”\n\nIn **AI / machine learning**, we show the computer thousands of examples and it figures out the patterns on its own.',
            },
            {
              type: 'info',
              title: 'The basic recipe',
              body: '• **Data**: lots of examples (photos, text, numbers)\n• **Training**: the computer adjusts itself to find patterns in that data\n• **Model**: the finished “pattern-finder” that training produces\n• **Input → Output**: you give the model something new, and it makes a prediction',
            },
            {
              type: 'match',
              prompt: 'Match each term to its meaning.',
              pairs: [
                ['Training data', 'Examples the AI learns from'],
                ['Model', 'The pattern-finder created by training'],
                ['Input', 'What you give the model'],
                ['Output', 'The model’s prediction or answer'],
              ],
            },
            {
              type: 'mcq',
              prompt: 'What is the BIGGEST difference between AI and traditional programs?',
              options: [
                'AI runs faster',
                'AI learns patterns from examples instead of only following hand-written rules',
                'AI doesn’t need electricity',
                'AI programs are always written in Python',
              ],
              answer: 1,
              explain: 'Learning from data is what makes machine learning different from regular software.',
            },
          ],
        },
        {
          id: 'types-of-ai',
          title: 'Types of AI',
          icon: '🧩',
          steps: [
            {
              type: 'info',
              title: 'Narrow vs. general',
              body: '**Narrow AI** is built for specific jobs, like recognizing faces or translating text. Every AI product you can use today is designed around particular kinds of tasks.\n\n**Artificial General Intelligence (AGI)** would be AI that can learn any intellectual task a human can. It doesn’t exist yet, and experts disagree about when or whether it will.',
            },
            {
              type: 'info',
              title: 'What models do',
              body: '• **Classification**: sorts things into groups (spam / not spam)\n• **Prediction (regression)**: estimates a number (tomorrow’s temperature)\n• **Clustering**: finds natural groups without being told what they are\n• **Generation**: creates new content (text, images, music)',
            },
            {
              type: 'match',
              prompt: 'Match each task to the type of model.',
              pairs: [
                ['Is this photo a cat or a dog?', 'Classification'],
                ['What will this house sell for?', 'Prediction'],
                ['Group customers by shopping habits', 'Clustering'],
                ['Write a poem about the ocean', 'Generation'],
              ],
            },
            {
              type: 'tf',
              statement: 'Artificial General Intelligence (AGI) is already common in everyday apps.',
              answer: false,
              explain: 'AGI is still hypothetical. The apps you use are narrow AI: powerful, but designed for particular kinds of tasks.',
            },
          ],
        },
        {
          id: 'data-centers',
          title: 'Where AI lives',
          icon: '🏢',
          steps: [
            {
              type: 'info',
              title: 'Databases and data centers',
              body: 'AI needs somewhere to keep its data and somewhere to do its math.\n\n• **Databases** store organized information so it can be searched quickly.\n• **Data centers** are huge buildings full of computers (servers) that store data and run AI models.',
            },
            {
              type: 'info',
              title: 'Why GPUs?',
              body: 'Training an AI model means doing billions of small math problems. **GPUs** (graphics chips) can do thousands of those at the same time, which makes them ideal for AI.\n\nAll that computing uses a lot of **electricity** and often **water** for cooling, so AI has a real environmental footprint.',
            },
            {
              type: 'mcq',
              prompt: 'Why are GPUs used to train AI models?',
              options: [
                'They have the biggest screens',
                'They can do many calculations at the same time',
                'They store more photos than hard drives',
                'They don’t need power',
              ],
              answer: 1,
              explain: 'GPUs handle math in parallel, so they can work through huge training jobs much faster.',
            },
            {
              type: 'tf',
              statement: 'When you chat with most big AI assistants, the model usually runs in a data center, not entirely on your phone.',
              answer: true,
              explain: 'Large models need powerful servers, so your message is usually sent to a data center. Some smaller models do run directly on devices.',
            },
          ],
        },
      ],
    },

    // ─────────────────────────────── UNIT 2
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      description: 'How computers learn from data.',
      lessons: [
        {
          id: 'training-data',
          title: 'Training data',
          icon: '📊',
          steps: [
            {
              type: 'info',
              title: 'Data is the textbook',
              body: '**Training data** is the set of examples a model learns from. To teach a model to spot spam, you might give it 100,000 emails that are already **labeled** “spam” or “not spam.”',
            },
            {
              type: 'info',
              title: 'Garbage in, garbage out',
              body: 'A model can only be as good as its data. If the data is **incomplete, outdated, or unbalanced**, the model learns those problems too.\n\nBuilders also hold back some data as a **test set** to check how well the model does on examples it has never seen.',
            },
            {
              type: 'mcq',
              prompt: 'A model is trained only on photos of dogs taken in sunny parks. What problem might it have?',
              options: [
                'It will work perfectly everywhere',
                'It may struggle to recognize dogs indoors or at night',
                'It will start recognizing cats instead',
                'It will refuse to run',
              ],
              answer: 1,
              explain: 'The model only learned from one kind of situation, so it may fail when things look different.',
            },
            {
              type: 'tf',
              statement: 'A “test set” is data the model trains on as much as possible.',
              answer: false,
              explain: 'The test set is kept separate so you can fairly measure how the model handles new examples.',
            },
          ],
        },
        {
          id: 'supervised-unsupervised',
          title: 'Supervised vs. unsupervised',
          icon: '🏷️',
          steps: [
            {
              type: 'info',
              title: 'Two ways to learn',
              body: '**Supervised learning** uses *labeled* examples. Each example comes with the right answer, like a flashcard with the answer on the back.\n\n**Unsupervised learning** uses *unlabeled* data. The model looks for hidden patterns or groups on its own.',
            },
            {
              type: 'info',
              title: 'A third way',
              body: '**Reinforcement learning** learns by trial and error. The model tries actions, gets **rewards** or **penalties**, and gradually figures out what works. (More on this in Section 2!)',
            },
            {
              type: 'sort',
              prompt: 'Sort each task: supervised or unsupervised?',
              buckets: ['Supervised', 'Unsupervised'],
              items: [
                { text: 'Learning from 10,000 emails labeled spam / not spam', bucket: 0 },
                { text: 'Grouping shoppers by behavior with no labels', bucket: 1 },
                { text: 'Predicting house prices from past sales with known prices', bucket: 0 },
                { text: 'Finding unusual patterns in network traffic nobody has labeled', bucket: 1 },
                { text: 'Learning from X-rays labeled “fracture” or “no fracture”', bucket: 0 },
              ],
              explain: 'If the training examples come with correct answers (labels), it’s supervised.',
            },
          ],
        },
        {
          id: 'how-models-learn',
          title: 'How models improve',
          icon: '📈',
          steps: [
            {
              type: 'info',
              title: 'Guess, check, adjust',
              body: 'Training works like practice:\n1. The model makes a **guess**.\n2. It measures how wrong it was (the **error** or **loss**).\n3. It **adjusts** its internal settings to be a little less wrong.\n4. Repeat millions of times.',
            },
            {
              type: 'info',
              title: 'Memorizing isn’t learning',
              body: '**Overfitting** happens when a model memorizes its training data instead of learning general patterns. It’s like memorizing last year’s test answers: you ace the old test and fail the new one.',
            },
            {
              type: 'mcq',
              prompt: 'A model scores 99% on its training data but 60% on new data. What’s most likely happening?',
              options: ['Underfitting', 'Overfitting', 'Hallucinating', 'Clustering'],
              answer: 1,
              explain: 'A big gap between training and test performance is a classic sign of overfitting.',
            },
          ],
        },
      ],
    },

    // ─────────────────────────────── UNIT 3
    {
      id: 'neural-networks',
      title: 'Neural Networks & Deep Learning',
      description: 'The brain-inspired math behind modern AI.',
      lessons: [
        {
          id: 'neurons-layers',
          title: 'Neurons & layers',
          icon: '🧠',
          steps: [
            {
              type: 'info',
              title: 'Loosely inspired by brains',
              body: 'A **neural network** is made of simple math units called **neurons**, connected in **layers**:\n• **Input layer**: takes in data (like pixels)\n• **Hidden layers**: transform the data step by step\n• **Output layer**: gives the answer',
            },
            {
              type: 'info',
              title: 'Weights',
              body: 'Each connection has a **weight**, a number that says how important that signal is. Training is really just adjusting millions (or billions) of weights until the network gives good answers.',
            },
            {
              type: 'match',
              prompt: 'Match the part to its job.',
              pairs: [
                ['Input layer', 'Receives the raw data'],
                ['Hidden layers', 'Transform data step by step'],
                ['Output layer', 'Produces the final answer'],
                ['Weights', 'Numbers adjusted during training'],
              ],
            },
          ],
        },
        {
          id: 'deep-learning',
          title: 'Deep learning',
          icon: '🌊',
          steps: [
            {
              type: 'info',
              title: 'Deep = many layers',
              body: '**Deep learning** uses neural networks with *many* hidden layers. Each layer learns something a bit more complex. In an image model, early layers might detect **edges**, middle layers **shapes**, and later layers **faces or objects**.',
            },
            {
              type: 'info',
              title: 'The trade-off',
              body: 'Deep learning powers voice assistants, image recognition, and chatbots. But it needs **lots of data**, **lots of computing power**, and it can be hard to explain *why* it made a decision. That’s often called the **“black box” problem**.',
            },
            {
              type: 'mcq',
              prompt: 'What does “deep” mean in deep learning?',
              options: [
                'The AI thinks very deeply about life',
                'The network has many layers',
                'It runs underwater in data centers',
                'It only works on difficult problems',
              ],
              answer: 1,
              explain: '“Deep” refers to the number of layers in the network.',
            },
            {
              type: 'tf',
              statement: 'It is always easy to explain exactly why a deep learning model made a decision.',
              answer: false,
              explain: 'This is the “black box” problem. Researchers work on explainable AI to make models easier to understand.',
            },
          ],
        },
      ],
    },

    // ─────────────────────────────── UNIT 4
    {
      id: 'generative-ai',
      title: 'Generative AI',
      description: 'AI that creates text, images, and more.',
      lessons: [
        {
          id: 'what-is-genai',
          title: 'What is generative AI?',
          icon: '✨',
          steps: [
            {
              type: 'info',
              title: 'Creating, not just sorting',
              body: 'Most traditional AI **analyzes** things, like labeling a photo or predicting a price.\n\n**Generative AI** **creates new content**, such as text, images, audio, video, and code, based on patterns it learned from huge amounts of examples.',
            },
            {
              type: 'sort',
              prompt: 'Generative AI or not?',
              buckets: ['Generative', 'Not generative'],
              items: [
                { text: 'Writing a short story from a prompt', bucket: 0 },
                { text: 'Flagging an email as spam', bucket: 1 },
                { text: 'Creating an image of “a cat astronaut”', bucket: 0 },
                { text: 'Unlocking a phone with face recognition', bucket: 1 },
                { text: 'Composing background music for a video', bucket: 0 },
              ],
              explain: 'Generative AI produces new content. Sorting, detecting, and recognizing are analysis tasks.',
            },
          ],
        },
        {
          id: 'llms',
          title: 'Large Language Models',
          icon: '💬',
          steps: [
            {
              type: 'info',
              title: 'Super-powered autocomplete',
              body: 'A **Large Language Model (LLM)** is trained on enormous amounts of text. At its core it learns to predict the **next token** (a word or piece of a word) over and over, which lets it write essays, answer questions, and hold conversations.',
            },
            {
              type: 'info',
              title: 'Not a search engine',
              body: 'An LLM doesn’t look facts up in a database by default. It generates text that *sounds* likely based on its training. Some AI tools add web search or documents to help, but the model itself is predicting text, not checking truth.',
            },
            {
              type: 'mcq',
              prompt: 'At its core, what is an LLM trained to do?',
              options: [
                'Look up answers in an encyclopedia',
                'Predict the next token of text',
                'Translate only between English and Spanish',
                'Store every website on the internet',
              ],
              answer: 1,
              explain: 'Predicting the next token, at massive scale, is what gives LLMs their abilities.',
            },
            {
              type: 'tf',
              statement: 'A “token” can be a whole word or just part of a word.',
              answer: true,
              explain: 'Models break text into tokens. Common words may be one token, while rare words get split into pieces.',
            },
          ],
        },
        {
          id: 'how-ai-makes-images',
          title: 'How AI makes images',
          icon: '🎨',
          steps: [
            {
              type: 'info',
              title: 'From static to picture',
              body: 'Many image generators use **diffusion**. During training, the model learns to remove noise (random static) from images. To create something new, it starts with **pure noise** and removes it step by step, guided by your text prompt, until an image appears.',
            },
            {
              type: 'mcq',
              prompt: 'A diffusion model starts generating an image from…',
              options: ['A blank white canvas', 'Random noise', 'A photo you upload', 'A 3D model'],
              answer: 1,
              explain: 'It begins with random noise and gradually “denoises” it into an image that matches the prompt.',
            },
            {
              type: 'tf',
              statement: 'AI image generators learned from huge collections of existing images, which raises questions about artists’ rights.',
              answer: true,
              explain: 'Training on existing artwork is at the center of ongoing copyright debates. You’ll explore this in the Ethics section.',
            },
          ],
        },
        {
          id: 'hallucinations',
          title: 'AI hallucinations',
          icon: '🌀',
          steps: [
            {
              type: 'info',
              title: 'Confidently wrong',
              body: 'An **AI hallucination** is when an AI produces information that sounds convincing but is **false or made up**, like fake quotes, wrong dates, or sources that don’t exist.\n\nIt happens because the model predicts *plausible* text, not *verified* text.',
            },
            {
              type: 'info',
              title: 'Protect yourself',
              body: '• Double-check facts with trusted sources\n• Click and read any sources the AI gives you\n• Be extra careful with numbers, names, quotes, and citations\n• Ask the AI how confident it is, but still verify',
            },
            {
              type: 'mcq',
              prompt: 'An AI gives you a perfect-looking citation for your essay. What should you do?',
              options: [
                'Paste it in. It looks official.',
                'Find and read the actual source to confirm it exists and says that',
                'Ask a different AI if it’s real and trust that answer',
                'Change the date so it looks more recent',
              ],
              answer: 1,
              explain: 'AI can invent citations that look real. Always open and check the source yourself.',
            },
            {
              type: 'tf',
              statement: 'If an AI sounds very confident, its answer is probably correct.',
              answer: false,
              explain: 'AI sounds just as confident when it’s wrong. Confidence isn’t evidence.',
            },
          ],
        },
      ],
    },
  ],

  // ─────────────────────────────── CHECKPOINT
  checkpoint: {
    id: 'fundamentals-checkpoint',
    title: 'Checkpoint: Fundamentals',
    icon: '🏆',
    steps: [
      {
        type: 'mcq',
        prompt: 'Which best describes machine learning?',
        options: [
          'Humans write every rule by hand',
          'Computers learn patterns from data',
          'Robots that look like humans',
          'A faster type of internet',
        ],
        answer: 1,
        explain: 'Machine learning = learning patterns from examples.',
      },
      {
        type: 'match',
        prompt: 'Match the concept.',
        pairs: [
          ['Supervised learning', 'Learns from labeled examples'],
          ['Unsupervised learning', 'Finds patterns without labels'],
          ['Overfitting', 'Memorizes instead of generalizing'],
          ['Hallucination', 'Confident but false output'],
        ],
      },
      {
        type: 'tf',
        statement: 'A neural network learns by adjusting the weights of its connections.',
        answer: true,
        explain: 'Training is the process of tuning those weights.',
      },
      {
        type: 'mcq',
        prompt: 'An LLM writes a fact about a historical event. What’s the safest assumption?',
        options: [
          'It’s definitely true because AI read the whole internet',
          'It might be wrong, so verify important facts',
          'It’s always false',
          'Only facts in bold are accurate',
        ],
        answer: 1,
        explain: 'LLMs are often right but can hallucinate, so verify anything important.',
      },
      {
        type: 'sort',
        prompt: 'Narrow AI or AGI?',
        buckets: ['Narrow AI (exists)', 'AGI (hypothetical)'],
        items: [
          { text: 'A model that detects tumors in X-rays', bucket: 0 },
          { text: 'An AI that can learn any job a human can', bucket: 1 },
          { text: 'A chess-playing program', bucket: 0 },
          { text: 'A translation app', bucket: 0 },
        ],
        explain: 'Every AI product today is narrow AI. AGI remains hypothetical.',
      },
    ],
  },
};
