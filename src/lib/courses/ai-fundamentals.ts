import { q, type Course } from "./types";

export const aiFundamentals: Course = {
  id: "ai-fundamentals",
  title: "Artificial Intelligence Fundamentals",
  category: "Artificial intelligence",
  difficulty: "Beginner",
  duration: "20 hours",
  description: "Understand what AI is, how machines learn from data, and where intelligent systems can be applied responsibly.",
  lessons: [
    {
      title: "What is artificial intelligence?", videoId: "m8o2GrbR3d8", minutes: 26,
      summary: "A plain-language look at what AI is and how it produces useful results from data.",
      points: ["AI is software that performs tasks that normally need human intelligence.", "Modern AI learns patterns from examples instead of following only hand-written rules.", "Data, a model and training are the three ingredients of most AI systems."],
      quiz: [
        q("Which statement best describes artificial intelligence?", ["Hardware that runs faster than a normal computer", "Software that performs tasks that usually need human intelligence", "A database of facts", "A programming language"], 1),
        q("How do most modern AI systems gain their abilities?", ["By learning patterns from data", "By being rewritten by hand for each task", "By copying answers from the internet at run time", "By using larger screens"], 0),
      ],
    },
    {
      title: "Types of AI: narrow, general and super", videoId: "yms-4w_1I7Q", minutes: 5,
      summary: "The difference between the AI we use today and the forms of AI that are still theoretical.",
      points: ["Narrow AI is built for one task, such as translation or image recognition.", "General AI would match human ability across many tasks and does not exist yet.", "Every AI product in use today is narrow AI."],
      quiz: [
        q("A chess program that cannot do anything else is an example of…", ["General AI", "Super AI", "Narrow AI", "Conscious AI"], 2),
        q("Which type of AI exists in products today?", ["Narrow AI", "General AI", "Super AI", "All three"], 0),
      ],
    },
    {
      title: "AI, machine learning and deep learning", videoId: "qYNweeDHiyU", minutes: 10,
      summary: "How AI, machine learning, deep learning and generative AI relate to each other.",
      points: ["Machine learning is a branch of AI where models learn from data.", "Deep learning is a branch of machine learning that uses many-layered neural networks.", "Generative AI creates new text, images or audio from learned patterns."],
      quiz: [
        q("Which ordering goes from the broadest field to the most specific?", ["Deep learning → machine learning → AI", "AI → machine learning → deep learning", "Machine learning → AI → deep learning", "AI → deep learning → machine learning"], 1),
        q("What is the defining feature of generative AI?", ["It only classifies data", "It runs without data", "It never makes mistakes", "It creates new content"], 3),
      ],
    },
    {
      title: "Supervised and unsupervised learning", videoId: "W01tIRP_Rqs", minutes: 7,
      summary: "Two main ways a model can learn: from labelled examples or by finding structure on its own.",
      points: ["Supervised learning trains on examples that include the correct answer.", "Unsupervised learning finds groups or patterns in unlabelled data.", "Classification and regression are supervised; clustering is unsupervised."],
      quiz: [
        q("What does supervised learning need that unsupervised learning does not?", ["A faster computer", "Labelled examples", "The internet", "A neural network"], 1),
        q("Grouping customers by similar behaviour without any labels is…", ["Regression", "Classification", "Clustering", "Reinforcement"], 2),
      ],
    },
    {
      title: "Neural networks explained", videoId: "jmmW0F0biz0", minutes: 5,
      summary: "How layers of simple connected units combine to recognise complex patterns.",
      points: ["A neural network has an input layer, hidden layers and an output layer.", "Each connection has a weight that is adjusted during training.", "Training reduces the difference between the network's output and the correct answer."],
      quiz: [
        q("What is adjusted while a neural network is trained?", ["The weights of its connections", "The number of input examples", "The screen resolution", "The programming language"], 0),
        q("Which layers sit between the input and the output?", ["Data layers", "Output layers", "Storage layers", "Hidden layers"], 3),
      ],
    },
    {
      title: "Deep learning in practice", videoId: "yAzPUABBkg0", minutes: 14,
      summary: "Why networks with many layers power today's vision, speech and language systems.",
      points: ["“Deep” refers to the number of layers in the network.", "Deep networks learn their own features from raw data.", "They need large amounts of data and computing power to train."],
      quiz: [
        q("What does “deep” mean in deep learning?", ["The data is hard to understand", "The network has many layers", "The model is stored deep in the cloud", "The training takes one step"], 1),
        q("What do deep learning models usually need a lot of?", ["Hand-written rules", "Keyboards", "Data and computing power", "Human labels at prediction time"], 2),
      ],
    },
    {
      title: "Natural language processing", videoId: "fLvJ8VdHLA0", minutes: 10,
      summary: "How computers work with human language in chatbots, translation and search.",
      points: ["NLP lets computers read, interpret and produce human language.", "Text is broken into tokens before a model can work with it.", "Translation, sentiment analysis and chat assistants are common uses."],
      quiz: [
        q("What is tokenisation?", ["Encrypting text", "Deleting punctuation only", "Splitting text into smaller units", "Translating text"], 2),
        q("Which task is a typical NLP application?", ["Sentiment analysis of reviews", "Sorting numbers", "Measuring temperature", "Compressing images"], 0),
      ],
    },
    {
      title: "AI ethics and responsible use", videoId: "6yDr7CWLJ8c", minutes: 4,
      summary: "The questions of fairness, privacy and accountability every AI builder should ask.",
      points: ["Models can repeat bias that exists in their training data.", "People affected by an AI decision deserve transparency about how it was made.", "Humans remain accountable for how AI systems are used."],
      quiz: [
        q("Where does bias in an AI model most often come from?", ["The colour of the interface", "Its training data", "The speed of the processor", "The file format"], 1),
        q("Who is accountable for decisions made with an AI system?", ["Nobody", "The AI itself", "Only the hardware maker", "The people and organisations that build and use it"], 3),
      ],
    },
  ],
  capstone: {
    title: "Build a spam message classifier in Python",
    brief: "Build a small AI that learns from example messages and decides whether a new message is spam. It must learn from data, not from a hand-written list of banned words.",
    language: "python",
    requirements: [
      "Defines a labelled training set of at least 10 messages (spam and not spam) in the code.",
      "Has a training function that learns word statistics from the training set, with no hard-coded keyword list.",
      "Has a predict function that returns \"spam\" or \"ham\" for any new message.",
      "Tests the model on at least 4 messages that were not used for training and prints the accuracy.",
      "Runs without errors using only the Python standard library or numpy.",
    ],
    starterCode: "# Spam classifier — final project\n# 1. Add your labelled training messages.\ntraining = [\n    (\"win a free prize now\", \"spam\"),\n    (\"are we still meeting at five\", \"ham\"),\n]\n\ndef train(examples):\n    \"\"\"Learn word statistics from the examples and return your model.\"\"\"\n    model = {}\n    return model\n\ndef predict(model, message):\n    \"\"\"Return \"spam\" or \"ham\".\"\"\"\n    return \"ham\"\n\nmodel = train(training)\nprint(predict(model, \"free prize waiting for you\"))\n",
  },
};
