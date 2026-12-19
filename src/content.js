export const MODULES = [
  {
    id: "module-1",
    title: "Module 1: AI Fundamentals",
    lessons: [
      {
        id: "m1-lesson-1",
        title: "Lesson 1: An Introduction to Artificial Intelligence",
        slides: [
          {
            type: "ES",
            text: "AI, known as \"artificial intelligence,\" was a term created in 1955 by computer scientist John McCarthy, who described it as \"the science and engineering of making intelligent machines.\" Today, AI has become a prominent technology that goes far beyond what McCarthy had initially envisioned.",
          },
          {
            type: "ES",
            text: "Modern AI is a technology that enables computer systems to learn and operate without relying on the rigid set of rules traditional programs require. Instead, it completes tasks by simulating human intelligence. For example, functions like comprehending text, recognizing images, and making predictions cannot be solved with simple, fixed rules; instead, they rely on recognizing patterns and adapting to new data or situations while identifying characteristics of items. These types of tasks that cannot be completed by following a set of rules are what AI is built for.",
          },
          {
            type: "QS",
            question: "What task is something an AI model could complete that a traditional program couldn’t?",
            options: [
              "Calculating the exact sum of a column of 10,000 numbers in a spreadsheet.",
              "Recognizing if a photo contains a dog.",
              "Sorting a list of customer names in alphabetical order.",
              "Checking if a password meets a minimum requirement of 8 characters.",
            ],
            answer: 1,
            explain: [
              "Incorrect: Simple mathematics can be done with traditional code.",
              "Correct!",
              "Incorrect: Simple sorting can be done with traditional code.",
              "Incorrect: Checking for met conditions can be done with traditional code.",
            ],
          },
          {
            type: "ES",
            text: "Models trained to evaluate a certain concept that simulate human intelligence are sometimes physically made up of one or more neural networks. These networks are connected processing units that communicate with each other to produce an output. Each unit has something called a weight, a number that is strong or weak depending on training; all of the units present represent all of the patterns and information AI has learned through its training. A model with multiple networks is referred to as “deep learning”, which just signifies that it can complete complex tasks like generating a face.",
          },
          {
            type: "QS",
            question: "What type of task best suits deep learning models?",
            options: [
              "Looking up a word’s exact definition in an offline dictionary.",
              "Running a basic timer that rings after 5 minutes.",
              "Generating a realistic image of a human face or translating complex spoken language.",
              "Following fixed guidelines to turn on a thermostat when the temperature drops below 68°F.",
            ],
            answer: 2,
            explain: [
              "Incorrect: This is a task that does not require much complexity or human thinking.",
              "Incorrect: This is a task that does not require much complexity or human thinking.",
              "Correct!",
              "Incorrect: Deep learning models do not rely on fixed guidelines but rather on their own learning.",
            ],
          },
          {
            type: "ES",
            text: "Once AI models are built and trained, they process user commands in a phase called AI inference. AI inference is the process of taking user inputs and turning them into useful output, and it runs every time someone uses the AI model. This phase follows three key steps:\n\n1. Input Data Preparation: New data sent as an input, like a photo, is instantly formatted so the model can read it accurately. For example, photos are resized to match the exact pixel dimensions the model was trained on.\n2. Model Execution: The model analyzes the prepared data to identify patterns and understand the material. For images, it looks at the placement of colors, shapes, and textures. For text prompts, it breaks the text into smaller chunks, called tokens, and translates them into numbers the model can understand.\n3. Output Generation: Finally, the model produces an actionable result for the user. For instance, if you ask whether a photo contains a dog, the AI calculates a probability score based on its analysis and displays the answer to the user.",
          },
          {
            type: "QS",
            question: "What is AI inference?",
            options: [
              "Building and training an AI model from scratch using large datasets.",
              "Taking user inputs and turning them into useful output through data preparation, model execution, and output generation.",
              "Resizing photos solely to save storage space on a computer.",
              "Breaking text prompts into tokens only when the model is first being trained.",
            ],
            answer: 1,
            explain: [
              "Wrong: Inference only happens after a model is already built and trained.",
              "Correct!",
              "Wrong: Formatting is just the first step of inference, done so the model can read the input accurately.",
              "Wrong: Tokenization happens during model execution every time a user runs the model, not just during training.",
            ],
          },
        ],
      },
      {
        id: "m1-lesson-2",
        title: "Lesson 2: Training AI Algorithms",
        slides: [
          {
            type: "ES",
            text: "AI must go through training before it can be used by the public to handle certain tasks. AI training is the process of teaching artificial intelligence systems how to perform a specific function or task. This often involves having the AI learn patterns, solve problems, and make decisions from large datasets and sophisticated algorithms in multiple iterations, constantly refining how it interprets data based on each output. Once a model is trained, developers can use fine-tuning, a secondary step that adjusts the pre-trained model to a specific task using a smaller, specialized dataset.",
          },
          {
            type: "QS",
            question: "What is fine-tuning?",
            options: [
              "Teaching an AI from scratch using large datasets.",
              "Releasing a trained model to the public.",
              "Adjusting a pre-trained model for a specific task using a smaller, specialized dataset.",
              "Processing user inputs to generate an output.",
            ],
            answer: 2,
            explain: [
              "Wrong: This is AI training.",
              "Wrong: This is deployment, not adjusting the model.",
              "Correct!",
              "Wrong: This is AI inference.",
            ],
          },
          {
            type: "ES",
            text: "There are multiple approaches to training AI, with each process serving a specific need. It is important to choose the best method based on how well it aligns with what kind of data you have and the problem you want the AI model to solve. The main processes used are supervised, unsupervised, and reinforcement learning.\n\nSupervised Learning: The model is trained on data labeled with meaningful descriptions or correct answers. During training, the AI makes a guess, checks it against the answer provided, and adjusts until it can predict the right answer. It is used when data is labeled, and there is a predefined answer for a specific task.\n\nUnsupervised Learning: The model is trained on unlabeled data with no descriptions or correct answers provided. As it goes through the data, the AI analyzes it to find patterns, similarities, or groupings. It is used when data is unlabeled, and there is no predefined answer for a specific task.\n\nReinforcement Learning: The model is trained through trial and error in a changing environment rather than a static dataset. During training, the AI gets rewards for good performance and penalties for bad moves, adjusting its strategy to get the most rewards. It is used when AI models are specifically designed to make decisions between choices.",
          },
          {
            type: "QS",
            question: "In which scenario is supervised learning the best approach to training the AI model?",
            options: [
              "Grouping thousands of unlabeled customer reviews by similar topics with no predefined categories.",
              "Teaching a robot to navigate a maze through trial and error using rewards and penalties.",
              "Training an email filter using past emails already labeled as \"spam\" or \"not spam.\"",
              "Having an AI explore a changing environment to make decisions between choices.",
            ],
            answer: 2,
            explain: [
              "Wrong: This is unsupervised learning because the data is unlabeled.",
              "Wrong: This is reinforcement learning, not supervised learning.",
              "Correct!",
              "Wrong: This describes reinforcement learning.",
            ],
          },
        ],
      },
      {
        id: "m1-lesson-3",
        title: "Lesson 3: AI Models and The Hierarchy",
        slides: [
          {
            type: "ES",
            text: "AI is not just one single technology. AI is an umbrella term for multiple technologies that cover systems designed to solve problems that require human-like thinking and logic.\n\nBecause problems in the world require different kinds of thinking, developers create specialized programs from other types of AI technologies. As a result, developers have organized the most common AI systems into a hierarchy, where each progressive system uses the same processes as those coming before it, becoming more specialized. This hierarchy narrows down how specific systems think, learn, and what kinds of tasks they can handle.",
          },
          {
            type: "ES",
            text: "There are 5 core AI intelligence systems that make up this hierarchy, including artificial intelligence itself.\n\nArtificial Intelligence (AI): Any system designed to perform a task that would normally require human intelligence. It tackles problems traditional algorithms cannot solve.\n\nMachine Learning: A specialized branch of AI where models, with one processing unit, learn rules, concepts, and patterns from analyzing data repeatedly instead of receiving fixed rules on how to interpret.\n\nNeural Networks: A specialized type of Machine learning. It adds to the concepts of machine learning with a neural network, where more than one processing unit communicates and is connected with other processing units. These units have weights that adjust during training to recognize patterns.\n\nDeep Learning - A specialized branch of neural networks; instead of having a system with one neural network, there are multiple layers of individual neural networks. This allows these systems to conduct even more complicated tasks than the ones before it.\n\nGenerative AI: Instead of recognizing or sorting existing data, generative AI uses what its neural networks have learned to generate entirely new content, like text, images, or sounds.",
          },
        ],
      },
      {
        id: "m1-lesson-4",
        title: "Lesson 4: What Are LLMs",
        slides: [
          {
            type: "ES",
            text: "Recall that Generative AI is a system that generates new media instead of recognizing or providing users with already existing material. One of the most common types of Generative AI is a Large Language Model (LLM). LLMs are responsible for any generative AI systems where text generation is needed. As a result, it is a core system used in AI chatbots, writing assistants, and coding helpers. LLMs are built on deep learning neural networks and are trained on large amounts of text from books, websites, and articles to understand and generate human-like language.",
          },
          {
            type: "QS",
            question: "What is a Large Language Model (LLM)?",
            options: [
              "A system that only provides users with already existing text.",
              "A type of AI used only for images and video.",
              "A type of Generative AI trained on large amounts of text to understand and generate human-like language.",
              "A program built using only small lists of rules.",
            ],
            answer: 2,
            explain: [
              "Wrong: LLMs are specialized Generative AI models that create new media instead of existing material.",
              "Wrong: LLMs are used where text generation is needed.",
              "Correct!",
              "Wrong: LLMs are trained on large amounts of text from books, websites, and articles.",
            ],
          },
          {
            type: "ES",
            text: "LLMs work in 3 main steps. Every time you type a prompt into an LLM, it follows this loop:\n\nTokenization: It splits your prompt into smaller chunks called tokens (tokens can be whole words, parts of words, punctuation, etc.).\n\nPattern Matching: It looks at the relationships between those tokens to understand context. For example, when analyzing the token “Bat”, it will use what it has learned from its training to see if the word refers to the animal or sports equipment.\n\nNext-Token Prediction: Instead of looking up a pre-written answer, it calculates the probability of what token, or text, should come next and picks one. This step is repeated until the full response is complete.",
          },
          {
            type: "QS",
            question: "How does a Large Language Model (LLM) generate a text response?",
            options: [
              "It searches the internet for a saved essay and copies it word for word.",
              "It predicts the most likely next word/token, one at a time, based on patterns from its training data.",
              "LLMs don’t generate text responses; they only generate images.",
              "LLMs use human-written rules to determine what text to generate.",
            ],
            answer: 1,
            explain: [
              "Incorrect: It uses its own training to predict what it should say.",
              "Correct: LLMs predict the next word based on what they have learned from training examples.",
              "Incorrect: LLMs generate text only instead of images.",
              "Incorrect: LLMs generate text based on the most probable word to come next using what they have learned from training.",
            ],
          },
          {
            type: "ES",
            text: "Because an LLM is predicting the most probable next word instead of validating what it has generated by checking databases, it doesn’t actually \"know\" if the response it gives is correct. It is remarkably good at matching the style of a correct answer but cannot be fully trusted. It is important for those using LLMs to fact-check the text given to them before blindly accepting its validity.",
          },
        ],
      },
    ],
    game: { id: 'm1-game', title: 'Mini Game: Space Dino Jump', type: 'jump' },
    test: {
      id: "m1-test",
      title: "Unit Test: AI Fundamentals",
      look: "red",
      slides: [
        {
          type: "QS",
          question: "Who created the term \"artificial intelligence\" in 1955?",
          options: [
            "Alan Turing",
            "John McCarthy",
            "Ada Lovelace",
            "Bill Gates",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "Why is AI used instead of a traditional program for tasks like understanding text or recognizing images?",
          options: [
            "AI always runs faster than traditional programs.",
            "These tasks can be solved with a short list of fixed rules.",
            "These tasks require recognizing patterns and adapting to new data, which fixed rules can’t handle.",
            "Traditional programs cannot do math.",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "When does AI inference happen?",
          options: [
            "Only once, while the model is being built.",
            "Every time someone uses a trained AI model.",
            "Only when developers fine-tune the model.",
            "Only when the model is shut down.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "What is the correct order of the three steps of AI inference?",
          options: [
            "Output generation, model execution, input data preparation",
            "Model execution, input data preparation, output generation",
            "Input data preparation, model execution, output generation",
            "Input data preparation, output generation, model execution",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "A hospital takes an AI model that already recognizes everyday images and trains it further on a smaller set of X-ray images to spot broken bones. What is this called?",
          options: [
            "AI inference",
            "Fine-tuning",
            "Tokenization",
            "Unsupervised learning",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "An AI is given thousands of songs with no labels and groups them by similar sound on its own. Which training approach is this?",
          options: [
            "Supervised learning",
            "Reinforcement learning",
            "Unsupervised learning",
            "Rule-based programming",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "A game-playing AI earns points for winning moves and loses points for bad ones, slowly improving its strategy. Which training approach is this?",
          options: [
            "Reinforcement learning",
            "Supervised learning",
            "Unsupervised learning",
            "Fine-tuning",
          ],
          answer: 0,
        },
        {
          type: "QS",
          question: "Which list shows the AI hierarchy from broadest to most specialized?",
          options: [
            "Generative AI, Deep Learning, Neural Networks, Machine Learning, AI",
            "Machine Learning, AI, Deep Learning, Neural Networks, Generative AI",
            "AI, Neural Networks, Machine Learning, Generative AI, Deep Learning",
            "AI, Machine Learning, Neural Networks, Deep Learning, Generative AI",
          ],
          answer: 3,
        },
        {
          type: "QS",
          question: "What are tokens in a Large Language Model?",
          options: [
            "Small chunks of text, like whole words, parts of words, or punctuation.",
            "Rewards the model earns during training.",
            "Images the model uses to understand text.",
            "Passwords that unlock the model.",
          ],
          answer: 0,
        },
        {
          type: "QS",
          question: "Why should you fact-check what an LLM writes?",
          options: [
            "LLMs copy their answers word for word from websites.",
            "LLMs predict the most likely next words instead of checking whether the answer is true.",
            "LLMs can only produce images.",
            "LLMs refuse to answer most questions.",
          ],
          answer: 1,
        },
      ],
    },
  },
  {
    id: "module-2",
    title: "Module 2: AI Tools",
    lessons: [
      {
        id: "m2-lesson-1",
        title: "Lesson 1: Natural Language Processing",
        slides: [
          {
            type: "ES",
            text: "Natural Language Processing (or NLP) is a branch of computer science in artificial intelligence that deals with enabling computers to understand and speak human language by utilizing machine learning. It enables the modern era of generative AI. It is a powerful AI tool that can be used to automate tasks, generate content, analyze data, and assist with problem-solving.",
          },
          {
            type: "ES",
            text: "NLP tools simplify the collaboration process between humans and machines greatly by enabling them to understand and communicate using natural human language. Some benefits of this include automation of repetitive tasks, improved data analysis, enhanced search, content generation, and much more. Putting the machine and the human on the same wavelength is crucial for communication.",
          },
          {
            type: "QS",
            question: "What is NOT an example of an NLP-enabled benefit of artificial intelligence?",
            options: [
              "Giving comprehensive feedback on reports",
              "Following a series of steps determined by new employees to streamline their work",
              "None of the answer choices",
              "Following human directives to traverse a list and find given values",
            ],
            answer: 2,
          },
          {
            type: "ES",
            text: "In order to utilize NLP in artificial intelligence, it must first be trained through machine learning. There are multiple different kinds of NLP programs used in artificial intelligence. One of these is rule-based NLP, where the program is given a simple if-then tree and can only provide outputs for preprogrammed inputs. This kind of NLP requires no machine learning and, as a result, is not scalable. It is used in outdated AI models, such as those in apps for banks and other institutions. Another example is statistical NLP, where the program extracts, classifies, and assigns a probability to each meaning of the elements of the input. This uses machine learning and is most commonly used in spell-checkers and speech recognition. Additionally, deep-learning NLP is the most commonly used NLP, as it is the most advanced form, utilizing multiple models for different requirements, such as prediction and relationship-mapping. It uses large amounts of raw, unstructured data to train and understand the connections between information.",
          },
          {
            type: "QS",
            question: "What is an example of rule-based NLP?",
            options: [
              "An AI model automatically fills in the text area to try to predict what the user will type based on previous experience.",
              "An AI phone call assistant tells the user to select a number on the keypad to make a decision.",
              "An AI chatbot translates an essay from Latin into English.",
              "An AI model finds the best sources for a research paper by searching the internet for related words learned through machine learning.",
            ],
            answer: 1,
          },
          {
            type: "ES",
            text: "Just like how human speech is not perfect, NLP also has its share of flaws. Human language is filled with nuance that can be difficult or impossible for programmers to replicate in machine code. Some common risks include biased training, misinterpretation, new vocabulary, and tone of voice.",
          },
          {
            type: "QS",
            question: "What is NOT an example of NLP in the real world?",
            options: [
              "Facial recognition scans",
              "Search results",
              "Data analysis",
              "Email filters",
            ],
            answer: 0,
          },
        ],
      },
      {
        id: "m2-lesson-2",
        title: "Lesson 2: Perception and Classification AIs",
        slides: [
          {
            type: "ES",
            text: "Artificial Intelligence is applied often in the real world for tasks including perception and classification. One example is computer vision and image recognition. This is a field of perception AI specifically for visual inputs and works mainly by utilizing training data. It is trained to mimic the thought patterns of the human brain using numerous examples for reference. It is used in classification, detection, tracking, and many more visual tasks.",
          },
          {
            type: "QS",
            question: "Which of these is NOT an example of computer vision?",
            options: [
              "A security camera watches for specific people for safety reasons",
              "An architect shows a rough sketch for a building to the model, and it creates a realistic 3D rendering of it.",
              "A self-driving taxi uses mounted cameras all around it to watch its surroundings and simulate a realistic environment it can see.",
              "A translator hears French and automatically translates it into English.",
            ],
            answer: 3,
          },
          {
            type: "ES",
            text: "Speech recognition is also a task commonly performed by AI perception models. It utilizes machine learning and training data, just like most perception models. They separate spoken data into phonemes, the smallest unit of sound in language. Language processing is then used along with training data and machine learning to ensure the proper message of speech is conveyed. Common uses of speech recognition include virtual assistants, transcription, audio content moderation, live translations, and much more.",
          },
          {
            type: "QS",
            question: "Which is an example of a speech recognition model?",
            options: [
              "An AI chatbot translates the user’s Italian text input into English for customer service to better understand.",
              "A recording system filters out foul language in a crime scene evidence tape.",
              "A photo editor automatically adjusts the lighting and size of an image.",
              "An autofill system predicts what the user is looking for and shows similar search results.",
            ],
            answer: 1,
          },
          {
            type: "ES",
            text: "Similarly, AI perception models do text recognition as well through the use of Optical Character Recognition (OCR). OCR uses automated data extraction to quickly convert text images into a readable format. It does this through text recognition and layout recognition, trained with machine learning and training cases. AI learns to recognize curves, intersections, lines, loops, and other distinctive attributes of letters and characters. It is most commonly used in image scanning, which is useful in many fields in which large amounts of physical documents have to be recorded.",
          },
          {
            type: "QS",
            question: "Which is NOT an example of OCR?",
            options: [
              "A camera reads the information from a passport and uploads it to a database.",
              "AI searches and highlights important statistics in a report paper.",
              "An image of a birth certificate is realigned and adjusted to fit the size requirements.",
              "A scanner looks through a document for any code words to decrypt a secret message hidden within.",
            ],
            answer: 2,
          },
        ],
      },
      {
        id: "m2-lesson-3",
        title: "Lesson 3: Generative AI",
        slides: [
          {
            type: "ES",
            text: "Generative AI is the current most revolutionary artificial intelligence system. Traditional AI mostly analyzes or sorts things that already exist, like flagging spam emails or recommending a song you might like. Generative AI goes a step further: it studies patterns across massive datasets and uses probability to create brand-new content from your prompt, whether that is text, images, video, music, code, or 3D models.",
          },
          {
            type: "ES",
            text: "Text and code tools are powered by Large Language Models (LLMs). An LLM (large language model) is a type of AI trained on massive amounts of text to understand, summarize, translate, and generate human-like language. Text Generators (ChatGPT, Claude, Gemini) draft essays, summarize long documents, translate languages, and brainstorm ideas in plain language. Code Generators (e.g., GitHub Copilot, Tabnine) write, explain, and debug software directly from everyday instructions, helping both beginners and professional developers build faster.",
          },
          {
            type: "QS",
            question: "What is an example of an LLM?",
            options: [
              "An AI scans thousands of photographs to identify different species of birds.",
              "An AI follows a predetermined decision tree to direct customers through a phone menu.",
              "An AI summarizes a lengthy research paper, translates it into another language, and answers questions about its contents.",
              "An AI detects suspicious activity through security camera footage.",
            ],
            answer: 2,
          },
          {
            type: "ES",
            text: "Beyond words, generative AI can build entire visual and audio experiences from a short description: Images (e.g., Midjourney, DALL·E, Stable Diffusion) create original artwork, product mockups, and realistic edits from text prompts. Video (e.g., Runway, Dream Machine, Synthesia) turn text or still images into animated clips, visual effects, and explainer videos. Music & Voice (e.g., Suno, Udio, Descript) compose original background tracks and generate natural-sounding narration for podcasts or videos. 3D Models (e.g., DreamFusion, Magic3D) generate three-dimensional objects from text descriptions for video games, virtual worlds, and product design.",
          },
          {
            type: "ES",
            text: "The newest wave of generative AI tools are multimodal, meaning they aren’t trapped in a single format. Assistants like Google Gemini and ChatGPT can take in multiple input types: a photo, a voice note, a PDF, and a text question all at once, and respond with text, code, or visuals in the same conversation. For example, you can snap a photo of a handwritten math problem or a messy fridge and ask the AI to explain the steps or suggest a recipe.",
          },
          {
            type: "QS",
            question: "A student uploads a picture of a broken circuit diagram, asks a spoken question about what is missing, and gets back a written explanation plus a corrected diagram. What kind of generative AI tool is this?",
            options: [
              "A single-purpose music generator",
              "A multimodal (multifunctional) generative AI tool",
              "A traditional spam filter",
              "A plain-text code autocompleter",
            ],
            answer: 1,
            explain: [
              "Wrong! Music generators only produce audio tracks and cannot read images or explain circuits.",
              "Correct! Multimodal AI can accept multiple input types, like images and voice, and create helpful outputs across different formats.",
              "Wrong! Spam filters classify existing emails into categories rather than creating new explanations or diagrams.",
              "Wrong! Code autocompleters focus on software syntax rather than interpreting photos and spoken questions.",
            ],
          },
          {
            type: "ES",
            text: "Even though generative AI tools look impressively creative and smart, they do not \"think\" or verify facts like humans do; they predict likely patterns. That means every tool in this list can still hallucinate wrong facts, copy subtle biases, or make visual glitches, so beginners should treat them as powerful starting drafts that always need a quick human check.",
          },
        ],
      },
    ],
    game: { id: 'm2a-game', title: 'Mini Game: Asteroid Blaster', type: 'click' },
    test: {
      id: "m2-test",
      look: "purple",
      title: "Unit Test: AI Tools",
      slides: [
        {
          type: "QS",
          question: "A company uses AI to automatically sort customer messages, find common complaints, and generate summaries for its employees. Which benefit of NLP is MOST clearly demonstrated?",
          options: [
            "Improved data analysis and automation of repetitive tasks.",
            "Computer vision and object tracking.",
            "Optical character recognition and layout detection.",
            "Rule-based decision making without language processing.",
          ],
          answer: 0,
        },
        {
          type: "QS",
          question: "A spell-checking program evaluates several possible meanings of a word and assigns probabilities to determine which one fits the sentence. Which type of NLP is it using?",
          options: [
            "Rule-based NLP.",
            "Statistical NLP.",
            "Deep-learning NLP.",
            "Computer vision.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "Why is rule-based NLP considered less scalable than other forms of NLP?",
          options: [
            "It requires enormous amounts of raw training data.",
            "It can only process spoken language.",
            "It relies on preprogrammed inputs and fixed if-then instructions.",
            "It cannot generate any form of output.",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "An AI model is shown thousands of labeled images of different animals so it can learn to recognize and categorize new animal images. What is this an example of?",
          options: [
            "Natural Language Processing.",
            "Optical Character Recognition.",
            "Generative AI.",
            "Training a perception and classification model.",
          ],
          answer: 3,
        },
        {
          type: "QS",
          question: "A company develops an AI system that identifies individual objects in photographs, determines where they are located, and follows them across multiple images. Which field is MOST relevant?",
          options: [
            "Computer vision.",
            "Statistical NLP.",
            "Speech recognition.",
            "Code generation.",
          ],
          answer: 0,
        },
        {
          type: "QS",
          question: "A teacher records an entire lecture and uses AI to convert the spoken information into written notes. Which application of speech recognition is being used?",
          options: [
            "Image classification.",
            "Audio transcription.",
            "Layout recognition.",
            "Visual detection.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "When training an OCR system, what visual characteristics might the AI learn to recognize to distinguish letters and characters?",
          options: [
            "The probability of different word meanings.",
            "The relationship between spoken phonemes.",
            "Curves, intersections, lines, and loops.",
            "The movement of objects between video frames.",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "A traditional AI system identifies spam emails and sorts them into folders. A newer system creates an original email response based on a user’s instructions. What is the main difference?",
          options: [
            "The traditional system uses more training data than the newer system.",
            "The newer system only analyzes existing information.",
            "The traditional system is always more accurate.",
            "The newer system generates new content instead of only analyzing or sorting existing information.",
          ],
          answer: 3,
        },
        {
          type: "QS",
          question: "A software developer gives an AI instructions in everyday language to write a program, explain its functions, and identify errors. Which type of generative AI tool is being used?",
          options: [
            "A code generator.",
            "An image recognition system.",
            "An OCR program.",
            "A speech recognition model.",
          ],
          answer: 0,
        },
        {
          type: "QS",
          question: "An AI generates a realistic-looking video, but some objects appear distorted and certain details are inaccurate. Which limitation of generative AI does this demonstrate?",
          options: [
            "Its inability to process unstructured data.",
            "The possibility of hallucinations and visual glitches.",
            "Its dependence on fixed if-then instructions.",
            "Its inability to generate original content.",
          ],
          answer: 1,
        },
      ],
    },
  },
  {
    id: "module-2b",
    title: "Module 2 Part 2: Techniques",
    lessons: [
      {
        id: "m2b-lesson-1",
        title: "Lesson 1: Prompt Engineering",
        slides: [
          {
            type: "ES",
            text: "While AI tools refer to how the AI models function, techniques refer to how the user can leverage AI to their advantage. Knowing how to interact with Large Language Models and chatbots is just as important as their effects. This can be achieved with prompt engineering, which is clarifying instructions for AI in such a way that maximizes accuracy and precision with minimal cleanup.",
          },
          {
            type: "ES",
            text: "When using AI to your advantage, the main things to think about when engineering prompts for AI are giving clear instructions, giving AI a role, providing context, setting constraints, and, if possible, giving an example. These core concepts apply always when asking AI to help with a task that needs to be completed.",
          },
          {
            type: "QS",
            question: "Which of the following is NOT a core concept of prompt engineering?",
            options: [
              "Providing context",
              "Setting Constraints",
              "Being brief",
              "Clear Instructions",
            ],
            answer: 2,
            explain: [
              "Wrong! This is essential to helping LLMs know the background.",
              "Wrong! Constraints are important for clarifying how big the scope of the answer should be.",
              "Correct! Brevity is not exactly a necessity. While being clear is important, it is okay to have long instructions.",
              "Wrong! This is a main issue with prompt engineering, because the LLM has to go in too many directions.",
            ],
          },
          {
            type: "ES",
            text: "Putting these into action, let’s examine a few examples of prompt engineering. A 10th grader wants to study for a photosynthesis test, and AI would be a good tool to study.",
          },
          {
            type: "QS",
            question: "How should the student start his prompt?",
            options: [
              "Help me study",
              "I need to study for a biology test tomorrow",
              "I have a 10th-grade test on cellular respiration, which I need to study for by tomorrow. Act like a teacher with _____",
              "Give me a cellular respiration study guide",
            ],
            answer: 2,
            explain: [
              "Wrong! Way too vague and no core concepts of prompt engineering.",
              "Wrong! Right idea, but needs some context.",
              "Correct! Established some specific context and a constraint for the model.",
              "Wrong! Again, too vague and doesn’t give AI a role.",
            ],
          },
          {
            type: "ES",
            text: "Putting these pieces together turns a vague request like \"Help me study\" into a strong prompt: \"Act as a high school biology tutor (role). I am studying cellular respiration for a quiz tomorrow (context). Explain the three main stages in a 3-bullet summary under 100 words (clear instructions and constraints), formatted like the tenth-grade biology textbook diagrams (example).\"",
          },
        ],
      },
      {
        id: "m2b-lesson-2",
        title: "Lesson 2: Retrieval-Augmented Generation (RAG)",
        slides: [
          {
            type: "ES",
            text: "While engineering effective prompts, a great technique to gain more accurate and specific information from credible sources is called Retrieval-Augmented Generation (RAG). RAG is an AI technique that helps an LLM pull relevant facts from an external data source before writing its answer. It can be compared to an open-note test instead of accessing information from pure memory.",
          },
          {
            type: "QS",
            question: "Why do users utilize RAG?",
            options: [
              "To get responses faster",
              "To get more accurate information directly from the source",
              "To guarantee the best information possible for a query",
              "To access banned websites that have better information",
            ],
            answer: 1,
            explain: [
              "Wrong! RAG does not function to make responses faster; it may actually slow down responses for more accurate information.",
              "Correct! RAG utilizes techniques to make AI function like an open book instead of relying on memory.",
              "Wrong! No technique ever guarantees anything, only enhances.",
              "Wrong! This is unethical, and this is definitely not the point of RAG.",
            ],
          },
          {
            type: "ES",
            text: "In practice, RAG works in three steps: first it retrieves relevant passages from trusted external files or databases; then it augments your prompt by attaching those snippets behind the scenes, and finally the LLM generates a grounded response, often with citations. This keeps answers up to date without retraining the entire model.",
          },
          {
            type: "QS",
            question: "What function does the ‘G’ in RAG have?",
            options: [
              "It gives a grounded response based on information gathered",
              "It gathers relevant passages from trusted files and databases",
              "It garnishes your request with snippets behind the scenes",
              "None of the Above",
            ],
            answer: 0,
            explain: [
              "Correct! This is the final step of searching for and compiling fresh information with citations.",
              "Wrong! This actually describes retrieval.",
              "Wrong! This actually describes augmentation of your response.",
              "Wrong! Try to think of the last step of RAG…",
            ],
          },
          {
            type: "ES",
            text: "Using RAG is straightforward: first, trusted files or data are broken into small chunks and saved in a searchable database. When you ask a question, the system retrieves the most relevant snippets and adds them to your prompt so the AI generates its answer directly from real sources, something everyday users can do simply by uploading PDFs or enabling web search. This keeps answers up-to-date, more accurate, verifiable with citations, and safer for private data without expensive retraining.",
          },
          {
            type: "ES",
            text: "A real-world example of RAG is a customer support chatbot. Without RAG, asking \"Can I return this jacket after 40 days?\" forces an AI to guess from general knowledge and risk giving the wrong rule. With RAG, the chatbot searches the store’s actual return policy document in real time, pulls the exact rule (Returns within 30 days with a receipt), and gives an accurate, grounded answer, just like uploading class notes to a chatbot so it only answers from the packet.",
          },
          {
            type: "QS",
            question: "What is the first step to utilizing RAG in practice?",
            options: [
              "Referring to the name of the desired source when asking",
              "Augmenting your response with the source",
              "Breaking desired databases/sources into PDFs and uploading them",
              "None of the Above",
            ],
            answer: 2,
            explain: [
              "Wrong! Many named sources exist on the Internet, so try to upload the exact source.",
              "Wrong! This is done by the LLM, behind the scenes.",
              "Correct! By downloading databases or sources as a PDF and uploading them, information is tailored and accurate.",
              "Wrong! Look more closely at how AI uses sources…",
            ],
          },
        ],
      },
      {
        id: "m2b-lesson-3",
        title: "Lesson 3: Transfer Learning and Fine-Tuning AI Models",
        slides: [
          {
            type: "ES",
            text: "Training a powerful AI model from scratch takes massive amounts of data, time, and electricity. Transfer learning solves this by reusing a model that was already trained on a broad task and adapting its existing knowledge to a new, related task.",
          },
          {
            type: "ES",
            text: "Fine-tuning is the most common way to do transfer learning. It takes a pretrained model and further trains it on a specialized dataset to be tailored for a specific purpose. You might be noticing a pattern in the impact of training data and references that AI has to make!",
          },
          {
            type: "QS",
            question: "How are transfer learning and fine-tuning related?",
            options: [
              "Fine-tuning is the big-picture idea of reusing data to train models, and transfer learning is a specific instance of using a pretrained model and imposing new datasets",
              "Transfer Learning is the big-picture idea of reusing data to train models, and fine-tuning is a specific instance of using a pretrained model and imposing new datasets",
              "They are completely opposite techniques that cannot be used together",
              "These terms are interchangeable",
            ],
            answer: 1,
            explain: [
              "Wrong! This reasoning is backwards.",
              "Correct! This accurately describes a parent-child relationship between the two terms in training AI models.",
              "Wrong! These two terms are heavily related in how they are used to tailor AI’s purpose.",
              "Wrong! This isn’t the case, because all cases of fine-tuning are transfer learning, but not all transfer learning is fine-tuning.",
            ],
          },
          {
            type: "ES",
            text: "An example of both of these aspects working together could be in customer support: fine-tune a general language model on thousands of real support recordings and company guides, so replies match an exact tone, policy format, and troubleshooting flow.",
          },
        ],
      },
      {
        id: "m2b-lesson-4",
        title: "Lesson 4: Reinforcement Learning Applications",
        slides: [
          {
            type: "ES",
            text: "Unlike learning from a fixed answer key, reinforcement learning for AI uses trial and error. It is like riding a bike, where every time the AI falls down, it learns from mistakes and tries again. Therefore, Reinforcement learning (RL) is a machine learning approach where an AI agent learns how to make sequences of decisions by trial and error, interacting with an environment to maximize cumulative rewards rather than studying pre-labeled examples.",
          },
          {
            type: "QS",
            question: "Which of the following would best model RL?",
            options: [
              "A teacher using an answer key to grade tests",
              "Noticing a pattern in store-bought goods based on today’s customers",
              "Training a dog with treats when it sits and withholding them when it doesn’t",
              "Cheating on a history test by referring to a textbook",
            ],
            answer: 2,
            explain: [
              "Wrong! Grading with a fixed answer key models supervised learning, not trial-and-error rewards.",
              "Wrong! Finding patterns inside a static dataset models unsupervised learning or standard predictive modeling, not RL.",
              "Correct! Positive rewards and feedback loops directly model how an RL agent learns which actions to repeat.",
              "Wrong! Pulling external reference material to ground answers describes Retrieval-Augmented Generation (RAG), not RL, and this is not right.",
            ],
          },
          {
            type: "ES",
            text: "Reinforcement learning powers real-world systems that learn through ongoing trial and error and feedback loops, such as warehouse robots mastering movement, game AIs practicing strategies, smart energy systems adjusting power use, and RLHF (Reinforcement Learning from Human Feedback) helping chatbots to be more helpful.",
          },
          {
            type: "ES",
            text: "This technique isn’t necessarily something you do consciously, but rather, through insightful inputs and feedback for the AI, it can help its performance. For example, when scrolling on a social media platform and getting recommendations, hearting a video lets the AI software know that its decision was right. However, clicking “not interested” or another manner of disliking the video is the error part of trial and error.",
          },
          {
            type: "QS",
            question: "What is an example of using RL to interact with AI software?",
            options: [
              "Choosing an option provided by a chatbot for which option format would be more helpful",
              "Telling Instagram what kinds of interests you have to tailor your algorithm",
              "Giving strict constraints to a generative AI for making a storyboard",
              "Uploading a PDF of a biology textbook to a chatbot to do your homework",
            ],
            answer: 0,
            explain: [
              "Correct! This provides a validation for the AI to carry on with an adequate response.",
              "Wrong! This is simply training data that is preliminary.",
              "Wrong! This is simply a good practice for prompt engineering, not RL.",
              "Wrong! This is an example of RAG, not RL.",
            ],
          },
        ],
      },
    ],
    game: {
      id: "m2-game",
      title: "Mini Game: Rocket Flight",
      type: "flappy",
    },
    test: {
      id: "m2b-test",
      look: "purple",
      title: "Unit Test: Techniques",
      slides: [
        {
          type: "QS",
          question: "A company uses AI to automatically sort customer messages, find common complaints, and generate summaries for its employees. Which benefit of NLP is MOST clearly demonstrated?",
          options: [
            "Improved data analysis and automation of repetitive tasks.",
            "Computer vision and object tracking.",
            "Optical character recognition and layout detection.",
            "Rule-based decision making without language processing.",
          ],
          answer: 0,
        },
        {
          type: "QS",
          question: "A spell-checking program evaluates several possible meanings of a word and assigns probabilities to see which one fits the sentence. Which type of NLP is it using?",
          options: [
            "Rule-based NLP.",
            "Statistical NLP.",
            "Deep-learning NLP.",
            "Computer vision.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "A teacher records an entire lecture and uses AI to convert the spoken information into written notes. Which application of speech recognition is being used?",
          options: [
            "Image classification.",
            "Audio transcription.",
            "Layout recognition.",
            "Visual detection.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "When training an OCR system, what visual characteristics might the AI learn to recognize to distinguish letters and characters?",
          options: [
            "The probability of different word meanings.",
            "The relationship between spoken phonemes.",
            "Curves, intersections, lines, and loops.",
            "The movement of objects between video frames.",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "A student uploads a photo of a circuit, asks a spoken question, and receives both a written explanation and a labeled diagram. Which capability is highlighted?",
          options: [
            "Rule-based NLP.",
            "Multimodal generative AI.",
            "Standalone speech transcription.",
            "Static spam filtering.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "Which of the following is the MOST important factor while prompt engineering?",
          options: [
            "Significance",
            "Grammar",
            "Statistics",
            "Clarity",
          ],
          answer: 3,
        },
        {
          type: "QS",
          question: "Why do users primarily utilize Retrieval-Augmented Generation (RAG)?",
          options: [
            "To guarantee faster answers than standard AI.",
            "To ground responses in more accurate, verifiable external sources.",
            "To permanently erase a model’s pre-training data.",
            "To bypass paywalls and restricted websites.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "In a RAG pipeline, what is the role of the \"A\" (Augmentation) step?",
          options: [
            "Breaking PDFs into smaller chunks before indexing.",
            "Searching databases for matching passages.",
            "Attaching retrieved snippets behind the scenes.",
            "Producing a grounded response using the retrieved context, often with citations.",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "How are transfer learning and fine-tuning related?",
          options: [
            "Fine-tuning is the broad umbrella, and transfer learning is a single tool.",
            "Transfer learning is the broader reuse of pre-trained knowledge, and fine-tuning is a common way to specialize a model on targeted data.",
            "They are unrelated techniques that cannot be combined.",
            "They are strictly interchangeable in every scenario.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "Which scenario best models reinforcement learning (RL)?",
          options: [
            "Grading exams with a static answer key.",
            "Grouping shoppers by past purchase history alone.",
            "Training a dog with treats for sitting and withholding rewards otherwise.",
            "Looking up a definition in a textbook during an open-note quiz.",
          ],
          answer: 2,
        },
      ],
    },
  },
  {
    id: "module-3",
    title: "Module 3",
    lessons: [
      {
        id: "m3-lesson-1",
        title: "Lesson 1: What is Responsible AI Usage?",
        slides: [
          {
            type: "ES",
            text: "Although AI has created numerous opportunities and enhancements in efficiency and fields overall, it raises ethical concerns in the development, deployment, and usage of AI.",
          },
          {
            type: "ES",
            text: "Intrinsic values play a vital role in knowing how to use AI ethically. This idea was developed in UNESCO’s Recommendation on the Ethics of Artificial Intelligence, prioritizing dignity, equality, and innovation. It is essential to use AI in such a way that preserves human rights and enhances society rather than detracting from it.",
          },
          {
            type: "QS",
            question: "How does UNESCO claim that AI should be used?",
            options: [
              "It can replace human judgement",
              "It should be avoided at all costs",
              "It should enhance society in an ethical way",
              "AI can be used in any manner",
            ],
            answer: 2,
            explain: [
              "Wrong: AI is not a living subject with human values. It is up to the user to use AI responsibly while adhering to general rights and ethics.",
              "Wrong: just because AI has ethical concerns does not mean it should not be utilized. It is a tool that can enhance society when used right.",
              "Correct! UNESCO specifically prioritizes human values.",
              "Wrong: There are guidelines and regulations on when AI can be used.",
            ],
          },
          {
            type: "ES",
            text: "In essence, responsible AI usage refers to thinking about the broader implications of AI when using it. It should foster transparency, fairness, privacy, and robustness.",
          },
        ],
      },
      {
        id: "m3-lesson-2",
        title: "Lesson 2: Deepfakes and AI Abuse",
        slides: [
          {
            type: "ES",
            text: "In the wrong hands, AI can be used to create harmful and inappropriate content, known as AI abuse. While generating content with AI is sometimes acceptable, it has strict boundaries. Content that shows non-consensual sexual content, identity theft and fraud, harassment or extortion, defamation, and election misinformation is strictly forbidden. When generating content that involves other people, be highly conscious about getting consent and their portrayal.",
          },
          {
            type: "QS",
            question: "When is it acceptable to use AI to generate a funny video about someone as a surprise?",
            options: [
              "Always",
              "If it is appropriate, yes",
              "As long as it isn’t too embarrassing",
              "None of the above",
            ],
            answer: 3,
            explain: [
              "Wrong! You MUST get consent.",
              "Wrong! You MUST get consent whether it is appropriate or not.",
              "Wrong! You MUST get consent whether it is defamatory or not.",
              "Correct! Never generate anything AI about a person without them knowing.",
            ],
          },
          {
            type: "ES",
            text: "Another type of unacceptable content to generate are known as deepfakes. Deepfakes are AI-generated or manipulated media like voices, faces, images, text, and videos used to portray someone or something doing something they didn’t do. Since AI trains on this data, it can be hard to tell generation from reality. In the past 5 years, deepfakes have come an extremely long way, being able to mimic real environments and mannerisms.",
          },
          {
            type: "ES",
            text: "However, deepfakes have become prevalent, but can be spotted. Clues such as unnatural body movements, shadows in the wrong place, and seemingly too-perfect environments can be signs of deepfake generated photos/images. There are also multiple flaws in full 360 degrees views of AI videos. However, deepfakes are not always photos/images; in this case, you must validate the information with outside sources or information. Ultimately, deepfakes have small clues that can reveal their secrets; it is up to users to get into reliable verification habits.",
          },
          {
            type: "QS",
            question: "What is NOT a key detail to look for when spotting deepfakes?",
            options: [
              "Inanimate objects",
              "360-degree views",
              "Human faces",
              "Shadowing",
            ],
            answer: 0,
            explain: [
              "Correct! AI is usually accurate at generating predictable objects.",
              "Wrong! These rapidly changing pixels can prove to be a challenge for AI models.",
              "Wrong! Since humans have so much diversity, AI models gravitate towards generating perfect faces.",
              "Wrong! Shadows from light are hard to predict in a moving video.",
            ],
          },
          {
            type: "QS",
            question: "You receive a text from an unknown number with a voicemail. It sounds like your friend, claiming that you owe them $100 for dinner and that you should click the link that was sent. What do you do?",
            options: [
              "Send it immediately because friends should be trustworthy",
              "Respond to the text asking for an extension",
              "Confirm by calling your friend on their known number",
              "Listen to the voicemail over and over to figure out what AI model generated it",
            ],
            answer: 2,
            explain: [
              "Wrong! Never click external links from unknown numbers. It could result in viruses or privacy obstruction.",
              "Wrong! Do not interact with this unknown number. If the voice sounds off and your friend has your number, why would they text from a different number?",
              "Correct! This is a general rule of thumb for phishing, especially with the rise of AI. Always confirm with official sources!",
              "Wrong! This is the right thing to think about, but listening to it won’t solve any confusion. Contact your friend.",
            ],
          },
          {
            type: "ES",
            text: "Additionally, AI can be used to provide disinformation for a malicious goal. This is distinct from misinformation, which is unintentional mistakes not necessarily intended to cause harm. For example, disinformation would be using Large Language Models to flood a corporate video with hateful comments from AI accounts, while misinformation might be outdated training data on the evolutionary theory that provides incorrect information.",
          },
          {
            type: "QS",
            question: "Choose the best example of disinformation.",
            options: [
              "AI’s flawed interpretation of a satire website (like the North Pacific Tree Octopus) to provide false facts",
              "A chatbot providing flawed medical advice",
              "Using AI to impersonate a CEO by demanding extra fees from an employee",
            ],
            answer: 2,
            explain: [
              "Wrong! This is a mistake on AI’s part in misunderstanding human intentions.",
              "Wrong! This may seem like disinformation, but using a public chatbot and getting wrong answers is most likely a result of skewed training data.",
              "Correct! This is a clearly malicious use of AI to extort money, hence disinformation.",
            ],
          },
          {
            type: "ES",
            text: "Therefore, AI is a powerful tool that can be used for the wrong reasons. As end users, you are exposed to these risks all the time. Remember to be deliberate in how you consume AI content and always be wary!",
          },
        ],
      },
      {
        id: "m3-lesson-3",
        title: "Lesson 3: Handling AI Bias and Discrimination",
        slides: [
          {
            type: "ES",
            text: "Everyone and everything is biased, even AI. AI bias (also called algorithmic bias) is when an AI produces skewed, inaccurate, or unfair outputs that favor or disadvantage certain people, groups, or outcomes. Based on its training data, the sample size is not always equally representative of the Internet and the world. Most of the sources come from white males specifically, and it is partial towards American customs, language, and writing styles.",
          },
          {
            type: "QS",
            question: "Which of the following best describes AI bias?",
            options: [
              "Unfair outcomes based on user input",
              "Unfair outputs favoring some countries over others",
              "False information to certain corporations",
              "Unfair outputs based on training data that favor or disadvantage certain people or groups",
            ],
            answer: 3,
            explain: [
              "Wrong! The users’ inputs most often do not lead to as much AI bias as training data.",
              "Wrong! Favoring one country over another isn’t necessarily AI bias.",
              "Wrong! Corporations are not exactly targeted by bias, only to a minimal extent.",
              "Correct! This exactly describes what bias is towards individuals from AI.",
            ],
          },
          {
            type: "QS",
            question: "What culture are popular AI models more biased towards, like Gemini, ChatGPT, and Claude?",
            options: [
              "Western European",
              "Chinese",
              "Brazilian",
              "American",
            ],
            answer: 3,
            explain: [
              "Wrong! Although Europeans have numerous AI models, none are as influential as American ones.",
              "Wrong! China is a leader in chip building, with AIs like DeepSeek, but they are not as influential as American models.",
              "Wrong! Brazil is not a lead culture to influence AI models.",
              "Correct! The US is an innovative powerhouse for AI models, chips, and data centers.",
            ],
          },
          {
            type: "ES",
            text: "Addressing bias can be tricky with AI. It is hard to pin down where exactly bias comes from, whether it be training data, algorithms used, human reviewers, or even end users. To spot and investigate potential bias, users can run demographic comparison tests (asking it the same prompts with different names, genders, or backgrounds to see if outputs shift unfairly), verify source citations and datasets for missing perspectives.",
          },
          {
            type: "QS",
            question: "Which strategy best helps a user test whether an AI model is producing biased outputs?",
            options: [
              "Asking the AI \"Are you programmed to be biased?\" and trusting its answer",
              "Running identical prompts while changing demographic details to compare results",
              "Only using the AI for topics where no data exists",
              "Assuming bias only occurs when an AI uses offensive language",
            ],
            answer: 1,
            explain: [
              "Wrong! Language models do not have self-awareness and often give generic assurances.",
              "Correct! Controlled testing shows whether the model treats groups differently.",
              "Wrong! Lack of data actually increases guesswork and errors rather than eliminating bias.",
              "Wrong! Bias often appears through unequal recommendations, lower accuracy rates, or stereotyping.",
            ],
          },
          {
            type: "ES",
            text: "Bias in AI can enter through training data imbalances, design choices, or how humans interpret and apply model outputs, affecting areas like hiring, lending, facial recognition, and healthcare. It is the users’ responsibility to flag these issues in order to fight back against unintentional discrimination or underrepresentation of different races, genders, ethnicities, religions, and more, such as side-by-side testing and interrogation. Ultimately, recognizing that AI reflects blind spots is the first step toward building fairer technology.",
          },
          {
            type: "QS",
            question: "A company uses an AI-screening tool to rank candidates based on personal statements, personal information, and their resume. While reviewing the results, the employer noticed a pattern of darker-skinned women being at the bottom. What is this most likely due to?",
            options: [
              "Their applications were overall weaker",
              "The AI was trained on historical hiring traits, gravitating towards some candidates more",
              "The AI decided to change the company’s policies",
              "The AI ignored work experience",
            ],
            answer: 1,
            explain: [
              "Wrong! It is hasty to assume this fact, and human oversight would be required to verify this.",
              "Correct! It is reasonable to assume that the AI was trained on data from the company’s previously skewed hires.",
              "Wrong! AI cannot make its own decisions without a precedent.",
              "Wrong! AI is very meticulous in checking exactly what you ask it to.",
            ],
          },
        ],
      },
      {
        id: "m3-lesson-4",
        title: "Lesson 4: Privacy and Data Security",
        slides: [
          {
            type: "ES",
            text: "As you have learned, AI is based on data centers and stores massive amounts of information collected from various sources. Another concern with AI that users must be aware of is data security and privacy. In the context of AI, data privacy refers to your right to control how your personal information is collected, stored, shared, and used to train models, while data security refers to the technical safeguards that protect it from leaks, breaches, or unauthorized access.",
          },
          {
            type: "ES",
            text: "As AI becomes a bigger part of daily life, how user data is handled is governed by each platform’s Terms of Service (TOS) and privacy policy (legal agreements that say whether your prompts can be logged, reviewed by human trainers, or used to train future models). While companies are bound by their published TOS, those terms are often long, vague, or include opt-out defaults that users overlook. For example, a free AI tool’s TOS may allow it to retain conversation logs for months or use them for model improvement unless a user disables training in settings.",
          },
          {
            type: "QS",
            question: "How should you address reading the Terms of Service for an AI model?",
            options: [
              "Skim over it, and if anything catches your eye, read it",
              "Ignore it; it is a waste of time",
              "Read the whole document extremely carefully at least three times",
              "Read the whole document with special attention to how AI collects and uses your data",
            ],
            answer: 3,
            explain: [
              "Wrong! This is exactly what companies do to get users to give sensitive information.",
              "Wrong! Always read the TOS, even if it is a little longer. It may protect your privacy.",
              "Wrong; this many times is overkill. Users should be able to identify red flags in a data service pretty quickly.",
              "Correct! Prioritize the terms that concern you, but reading all the sections to get a gist is a good practice.",
            ],
          },
          {
            type: "ES",
            text: "Along with ensuring you educate yourself about how AI collects your personal data and influences your security, you must be informed about what information you give to an AI. Avoid giving any personal information, such as personally identifiable information, healthcare information, addresses, bank account details, work documents, or anything else that could jeopardize your privacy. AI tools can gather prompts, uploaded files, metadata from the Internet, and more without clear consent. Additionally, any data leaks from AI companies could cause the personal information to be compromised.",
          },
          {
            type: "QS",
            question: "An AI model with a broad TOS asks for a picture of your porch when you ask how to plant some flowers, accidentally clipping the mailbox and your street. You send it the image, thinking it is harmless since the address is not the center of the picture. Where will this information actually go?",
            options: [
              "It will stay in the private chat",
              "It will immediately be sent to the FBI",
              "It will be deleted when you tell the AI to",
              "It will stay in a database and may be used to identify your house",
            ],
            answer: 3,
            explain: [
              "Wrong! Unless you toggled a setting, this will most likely be distributed.",
              "Wrong! The FBI does not deal with millions of data pieces every minute; they are stored in databases.",
              "Wrong! It can only be deleted when you toggle a setting or delete the conversation.",
              "Correct! Since there was no restriction on using data, it may be used against you.",
            ],
          },
        ],
      },
      {
        id: "m3-lesson-5",
        title: "Lesson 5: Copyright and Intellectual Property",
        slides: [
          {
            type: "ES",
            text: "Finally, giving credit where it is deserved is crucial to helping art and research thrive in today’s world. In the US, works created solely by Artificial Intelligence cannot receive copyright protection because US law requires a human author or contribution.",
          },
          {
            type: "ES",
            text: "With the previous mentions about image generation and audio production, the boundaries around copyright can get complicated. If a human adds significant original creative expression, such as selecting, arranging, or heavily modifying AI-generated material, the human-authored portions can be protected. For example, if an artist generates several AI textures, paints original characters over them, and arranges the panels with custom dialogue, the human art, layout, and writing can be copyrighted even though the AI textures alone cannot.",
          },
          {
            type: "QS",
            question: "In what instance can a human using AI receive credit for generating a piece of artwork?",
            options: [
              "Typing in a prompt and using the fully generated image",
              "Touching up an AI image with a couple of brush strokes",
              "Using other people’s artworks to combine with your own prompt into AI",
              "Creating a digital art piece and using AI to touch up on brushstrokes and color scheme",
            ],
            answer: 3,
            explain: [
              "Wrong! Simply typing a prompt is not enough to get credit.",
              "Wrong! This is not an adequate amount of human intervention to get copyright.",
              "Wrong! This is blatant plagiarism.",
              "Correct! This is a good amount of human intervention and a good use of AI to supplement creativity.",
            ],
          },
          {
            type: "ES",
            text: "The idea of intellectual property, expressed by copyright laws, heavily correlates with academic honesty. In a rapidly evolving world, it is imperative to use AI in a manner that supplements thinking instead of replacing human reasoning; AI should not be used to replace activity work that is expected to be fully made by the student. If students rely on AI for all assignments, their assignment’s work is not their own intellectual property, but rather someone else’s own efforts. By falsely claiming ownership of intellectual property that is not your own, this causes deception and lacks integrity; thus, this equates to Academic dishonesty. This is called AI plagiarism, which happens when you pass off AI-generated text, ideas, or code as your own original work without disclosing it or following your school’s or workplace’s rules.",
          },
          {
            type: "ES",
            text: "Many school districts have regulations for using AI ethically and academically. Usually, there are different levels in how much it can be used for assignments, ranging from no usage to full use with human oversight. It is important to follow these guidelines, and disclose when and how AI was used if it was permitted.",
          },
          {
            type: "QS",
            question: "What is something that AI can never fully replace?",
            options: [
              "Repetitive tasks",
              "Brainstorming Solutions",
              "Human reasoning",
              "Predicting trends",
            ],
            answer: 2,
            explain: [
              "Wrong! This will actually be the first thing that AI automates.",
              "Wrong! This is a perfect use for AI to supplement human thinking.",
              "Correct! AI can NEVER replace human emotions and reasoning through complex problems.",
              "Wrong! AI’s algorithm and machine learning is perfect for replacing this task.",
            ],
          },
        ],
      },
    ],
    test: {
      id: "m3-test",
      title: "Unit Test: Back to Earth",
      look: "earth",
      slides: [
        {
          type: "QS",
          question: "According to the lesson, responsible AI usage should foster which qualities?",
          options: [
            "Speed, secrecy, and profit",
            "Transparency, fairness, privacy, and robustness",
            "Popularity, entertainment, and convenience",
            "Automation, replacement, and control",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "You want to use AI to make a funny video of your classmate. What must you do first?",
          options: [
            "Make sure it is funny enough to share.",
            "Post it privately so only friends see it.",
            "Get your classmate’s consent.",
            "Nothing, because it is just a joke.",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "Which clue could show that a photo or video is a deepfake?",
          options: [
            "The video was filmed outdoors.",
            "Unnatural body movements or shadows in the wrong place.",
            "The person is wearing glasses.",
            "The image has bright colors.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "Someone uses AI to create fake news stories on purpose to trick voters before an election. What is this an example of?",
          options: [
            "Misinformation",
            "Disinformation",
            "Fine-tuning",
            "Copyright protection",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "Where does AI bias most often come from?",
          options: [
            "The AI deciding to dislike certain groups",
            "Training data that does not fairly represent all people and groups",
            "Using AI too late at night",
            "Typing prompts in all capital letters",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "Which method best helps you check whether an AI is giving biased answers?",
          options: [
            "Ask the AI if it is biased and trust what it says.",
            "Only use the AI for one topic.",
            "Ask the same question while changing names, genders, or backgrounds, then compare the answers.",
            "Assume an AI is only biased when it uses rude language.",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "What is the difference between data privacy and data security?",
          options: [
            "They mean exactly the same thing.",
            "Data privacy is your right to control how your information is collected and used; data security is the protection that keeps it safe from leaks and breaches.",
            "Data privacy is only about passwords; data security is only about photos.",
            "Data security is your right to control your information; data privacy is the technology that blocks hackers.",
          ],
          answer: 1,
        },
        {
          type: "QS",
          question: "A free AI tool’s Terms of Service say your chats can be used to train future models unless you turn it off. What is the best thing to do?",
          options: [
            "Ignore the Terms of Service.",
            "Stop using the internet entirely.",
            "Read the terms about your data and turn off training in the settings if you don’t want your chats used.",
            "Share more personal information so the AI gets better.",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "In the US, can an image made entirely by AI from a single prompt receive copyright protection?",
          options: [
            "Yes, the person who typed the prompt owns the copyright.",
            "Yes, the AI company owns the copyright.",
            "No, because US law requires a human author or meaningful human contribution.",
            "Only if the image is printed out.",
          ],
          answer: 2,
        },
        {
          type: "QS",
          question: "Which is the best example of academic honesty when using AI?",
          options: [
            "Turning in an AI-written essay as your own.",
            "Rewording AI text so no one can tell you used it.",
            "Following your school’s AI rules and saying when and how you used AI.",
            "Using AI on a test where it isn’t allowed, as long as you don’t get caught.",
          ],
          answer: 2,
        },
      ],
    },
  },
];

export function moduleStops(module) {
  const stops = [...module.lessons];
  if (module.game) stops.push({ ...module.game, isGame: true });
  if (module.test) stops.push({ ...module.test, isTest: true });
  return stops;
}

export const STOPS = MODULES.flatMap(moduleStops);

export function findStop(id) {
  return STOPS.find((stop) => stop.id === id);
}
