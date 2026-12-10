import type {
  BankQuestion,
  ClientQuestion,
  QuestionDifficulty,
  QuestionOption,
  QuestionType,
  QuizAnswerSubmission,
  QuizAssessmentResult,
  QuizAttemptIssue,
} from "./quiz-bank-types";

const COURSE_ID = "ai-fundamentals";
const LESSON_NUMBER = 1;
const BANK_VERSION = "ai-fundamentals-lesson-1-v1";
const QUESTION_COUNT = 5;
const ATTEMPT_LIFETIME_MS = 15 * 60 * 1000;
const encoder = new TextEncoder();

const option = (id: string, text: string): QuestionOption => ({ id, text });
const question = (
  id: string,
  difficulty: QuestionDifficulty,
  type: QuestionType,
  prompt: string,
  options: readonly QuestionOption[],
  correctOptionId: string,
  explanation: string,
): BankQuestion => ({ id, difficulty, type, prompt, options, correctOptionId, explanation });

export const lessonOneQuestionBank: readonly BankQuestion[] = [
  question(
    "easy-ai-definition",
    "easy",
    "definition",
    "Which statement best describes artificial intelligence?",
    [
      option("a", "Software that performs tasks that usually need human intelligence"),
      option("b", "Any computer that stores a large amount of data"),
      option("c", "A program that can never make an error"),
      option("d", "A machine that follows only electrical signals"),
    ],
    "a",
    "AI describes software or machines performing tasks that typically require human-like abilities, such as recognizing patterns or understanding language.",
  ),
  question(
    "easy-model",
    "easy",
    "definition",
    "In machine learning, what is a model?",
    [
      option("a", "The examples collected before training"),
      option("b", "A learned representation of patterns used to make predictions"),
      option("c", "The person who labels the examples"),
      option("d", "A fixed list of words typed into a rule"),
    ],
    "b",
    "A model captures patterns learned during training and applies them to new inputs.",
  ),
  question(
    "easy-training",
    "easy",
    "definition",
    "What happens during training?",
    [
      option("a", "The model is used on new input for the first time"),
      option("b", "A person writes every possible output by hand"),
      option("c", "An algorithm uses examples to adjust a model"),
      option("d", "The input data is deleted"),
    ],
    "c",
    "Training is the process in which an algorithm uses examples to adjust a model so it can learn patterns.",
  ),
  question(
    "easy-training-data",
    "easy",
    "concept_identification",
    "What do we call the examples used to teach a model?",
    [
      option("a", "Predicted outputs"),
      option("b", "Training data"),
      option("c", "Source code"),
      option("d", "Rules at prediction time"),
    ],
    "b",
    "Training data is the set of examples from which a machine-learning algorithm learns patterns.",
  ),
  question(
    "easy-learning-true",
    "easy",
    "true_false",
    "True or false: A machine-learning model can learn patterns from examples instead of a person writing every decision rule.",
    [option("true", "True"), option("false", "False")],
    "true",
    "That is the central distinction: machine learning derives a model from examples, while traditional programming applies human-written rules.",
  ),

  question(
    "medium-labeled-examples",
    "medium",
    "scenario",
    "A team gives a program many messages labeled “spam” or “normal” so it can learn to classify new messages. What is this an example of?",
    [
      option("a", "Traditional programming only"),
      option("b", "Machine learning using labeled training data"),
      option("c", "Prediction without a model"),
      option("d", "A database search"),
    ],
    "b",
    "The labeled messages are training data. The algorithm uses them to train a model that can classify new messages.",
  ),
  question(
    "medium-keyword-output",
    "medium",
    "output_prediction",
    "A rule says “if the message contains free, label it spam; otherwise label it normal.” What does it output for “I am free after class”?",
    [
      option("a", "Spam, because the word free matches the rule"),
      option("b", "Normal, because the message is friendly"),
      option("c", "No output until training finishes"),
      option("d", "A confidence score learned from examples"),
    ],
    "a",
    "The fixed rule checks only whether the keyword appears. It does not learn meaning or intent.",
  ),
  question(
    "medium-written-rules",
    "medium",
    "concept_identification",
    "A programmer writes an if/else condition for every decision. Which approach is being used?",
    [
      option("a", "Traditional programming with human-written rules"),
      option("b", "Machine learning from training data"),
      option("c", "Prediction by a trained model"),
      option("d", "Unsupervised learning"),
    ],
    "a",
    "When people directly write the decision rules, the system is using traditional programming for that behavior.",
  ),
  question(
    "medium-prediction-flow",
    "medium",
    "scenario",
    "A trained model receives a review it has never seen before and returns a sentiment label. What is that step called?",
    [
      option("a", "Training data collection"),
      option("b", "Prediction on new input"),
      option("c", "Writing a human rule"),
      option("d", "Model deletion"),
    ],
    "b",
    "Applying a trained model to new input to produce an output is prediction, also called inference.",
  ),
  question(
    "medium-data-vs-model",
    "medium",
    "definition",
    "Which statement correctly distinguishes training data from a model?",
    [
      option(
        "a",
        "Training data contains examples; the trained model captures patterns learned from them",
      ),
      option("b", "The model is the examples, and training data is the prediction"),
      option("c", "They are two names for human-written rules"),
      option("d", "Training data is created only after prediction"),
    ],
    "a",
    "Examples are the data used during training; the model is what the algorithm adjusts from those examples.",
  ),
  question(
    "medium-trained-model",
    "medium",
    "output_prediction",
    "Which sequence describes a machine-learning prediction after training?",
    [
      option("a", "New input + trained model → predicted output"),
      option("b", "New input + human-written rules → training data"),
      option("c", "Predicted output + model → training examples"),
      option("d", "Algorithm + prediction → new input"),
    ],
    "a",
    "After training, a model receives new input and produces a predicted output.",
  ),

  question(
    "challenging-false-positive",
    "challenging",
    "scenario",
    "A keyword rule marks any message containing free as spam. It flags “I am free to help with homework.” What kind of mistake is this?",
    [
      option("a", "False positive: a normal message was flagged as spam"),
      option("b", "False negative: spam was missed"),
      option("c", "Successful model training"),
      option("d", "A correct prediction because the keyword appeared"),
    ],
    "a",
    "The message is normal, but the rule labels it spam. This false positive shows that a keyword can appear in harmless context.",
  ),
  question(
    "challenging-false-negative",
    "challenging",
    "scenario",
    "A rule looks only for free. It labels “A gift is waiting for you” as normal. If the message is spam, what happened?",
    [
      option("a", "False positive: normal mail was blocked"),
      option("b", "False negative: spam was missed because its wording differed"),
      option("c", "The model learned a new pattern"),
      option("d", "The training data became the output"),
    ],
    "b",
    "The fixed rule misses spam that does not contain its chosen keyword, which is a false negative.",
  ),
  question(
    "challenging-generalization",
    "challenging",
    "concept_identification",
    "Which evaluation best checks whether a trained model can handle unfamiliar examples?",
    [
      option("a", "Measure it only on the same examples used to train it"),
      option("b", "Test it on held-out examples it did not train on"),
      option("c", "Check whether the code contains a keyword list"),
      option("d", "Count how many examples are stored in the model"),
    ],
    "b",
    "Held-out examples provide evidence about how well a model generalizes beyond its training data.",
  ),
  question(
    "challenging-workflow",
    "challenging",
    "output_prediction",
    "Which complete workflow correctly separates training from prediction?",
    [
      option(
        "a",
        "Training data + learning algorithm → trained model; new input + trained model → predicted output",
      ),
      option("b", "New input + trained model → training data; algorithm + output → rules"),
      option("c", "Training data + human-written rules → prediction; output → model"),
      option("d", "Prediction + examples → learning algorithm; model → input"),
    ],
    "a",
    "Training uses examples and an algorithm to create a model. Prediction then applies that model to new input.",
  ),
];

type AttemptPayload = Omit<QuizAttemptIssue, "token"> & { userId: string };
type RandomIndex = (upperExclusive: number) => number;

function secureRandomIndex(upperExclusive: number): number {
  const range = 0x1_0000_0000;
  const ceiling = range - (range % upperExclusive);
  const value = new Uint32Array(1);
  do {
    crypto.getRandomValues(value);
  } while (value[0]! >= ceiling);
  return value[0]! % upperExclusive;
}

function shuffle<T>(values: readonly T[], randomIndex: RandomIndex): T[] {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = randomIndex(index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex]!, result[index]!];
  }
  return result;
}

function sameQuestionSet(
  questionIds: readonly string[],
  previousQuestionIds: readonly string[],
): boolean {
  if (questionIds.length !== QUESTION_COUNT || previousQuestionIds.length !== QUESTION_COUNT)
    return false;
  return [...questionIds].sort().join("\u0000") === [...previousQuestionIds].sort().join("\u0000");
}

export function selectLessonOneQuestions(
  previousQuestionIds: readonly string[] = [],
  randomIndex: RandomIndex = secureRandomIndex,
): ClientQuestion[] {
  let selected = shuffle(lessonOneQuestionBank, randomIndex).slice(0, QUESTION_COUNT);
  for (
    let attempt = 0;
    attempt < 16 &&
    sameQuestionSet(
      selected.map((item) => item.id),
      previousQuestionIds,
    );
    attempt += 1
  ) {
    selected = shuffle(lessonOneQuestionBank, randomIndex).slice(0, QUESTION_COUNT);
  }

  return selected.map((item) => ({
    id: item.id,
    difficulty: item.difficulty,
    type: item.type,
    prompt: item.prompt,
    options: shuffle(item.options, randomIndex),
  }));
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> {
  if (!/^[\w-]+$/.test(value)) throw new Error("Invalid quiz attempt.");
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

function validateSecret(secret: string): void {
  if (encoder.encode(secret).byteLength < 32)
    throw new Error("Quiz attempts are unavailable because signing is not configured.");
}

async function importSigningKey(secret: string): Promise<CryptoKey> {
  validateSecret(secret);
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
}

async function signatureMatches(
  key: CryptoKey,
  signature: Uint8Array<ArrayBuffer>,
  signedData: Uint8Array<ArrayBuffer>,
): Promise<boolean> {
  const generated = await crypto.subtle.sign("HMAC", key, signedData);
  const expected = new Uint8Array(new ArrayBuffer(generated.byteLength));
  expected.set(new Uint8Array(generated));
  if (signature.byteLength !== expected.byteLength) return false;

  const workerdSubtle = crypto.subtle as SubtleCrypto & {
    timingSafeEqual?: (
      first: ArrayBufferView<ArrayBuffer>,
      second: ArrayBufferView<ArrayBuffer>,
    ) => boolean;
  };
  if (typeof workerdSubtle.timingSafeEqual === "function") {
    return workerdSubtle.timingSafeEqual(expected, signature);
  }

  const { timingSafeEqual } = await import("node:crypto");
  return timingSafeEqual(expected, signature);
}

function createAttemptId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function issueLessonOneAttempt(
  secret: string,
  userId: string,
  previousQuestionIds: readonly string[] = [],
  now = Date.now(),
  randomIndex: RandomIndex = secureRandomIndex,
): Promise<QuizAttemptIssue> {
  const payload: AttemptPayload = {
    attemptId: createAttemptId(),
    courseId: COURSE_ID,
    lesson: LESSON_NUMBER,
    issuedAt: now,
    expiresAt: now + ATTEMPT_LIFETIME_MS,
    bankVersion: BANK_VERSION,
    questions: selectLessonOneQuestions(previousQuestionIds, randomIndex),
    userId,
  };
  const encodedPayload = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await importSigningKey(secret);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(encodedPayload));
  const { userId: _userId, ...clientPayload } = payload;
  return { ...clientPayload, token: `${encodedPayload}.${toBase64Url(new Uint8Array(signature))}` };
}

function validateClientQuestion(question: ClientQuestion): boolean {
  const bankQuestion = lessonOneQuestionBank.find((item) => item.id === question.id);
  if (
    !bankQuestion ||
    question.prompt !== bankQuestion.prompt ||
    question.difficulty !== bankQuestion.difficulty ||
    question.type !== bankQuestion.type
  )
    return false;
  if (question.options.length !== bankQuestion.options.length) return false;
  return (
    question.options.every((selectedOption) =>
      bankQuestion.options.some(
        (bankOption) =>
          bankOption.id === selectedOption.id && bankOption.text === selectedOption.text,
      ),
    ) &&
    new Set(question.options.map((selectedOption) => selectedOption.id)).size ===
      bankQuestion.options.length
  );
}

export async function verifyLessonOneAttempt(
  secret: string,
  token: string,
  authenticatedUserId: string,
  now = Date.now(),
): Promise<QuizAttemptIssue> {
  try {
    if (token.length > 24_000) throw new Error();
    const [encodedPayload, encodedSignature, extra] = token.split(".");
    if (!encodedPayload || !encodedSignature || extra !== undefined) throw new Error();
    const key = await importSigningKey(secret);
    const validSignature = await signatureMatches(
      key,
      fromBase64Url(encodedSignature),
      encoder.encode(encodedPayload),
    );
    if (!validSignature) throw new Error();

    const payload = JSON.parse(
      new TextDecoder().decode(fromBase64Url(encodedPayload)),
    ) as AttemptPayload;
    if (
      payload.userId !== authenticatedUserId ||
      payload.courseId !== COURSE_ID ||
      payload.lesson !== LESSON_NUMBER
    )
      throw new Error();
    if (payload.bankVersion !== BANK_VERSION || !/^[a-f0-9]{32}$/.test(payload.attemptId))
      throw new Error();
    if (
      !Number.isSafeInteger(payload.issuedAt) ||
      !Number.isSafeInteger(payload.expiresAt) ||
      payload.issuedAt > now + 60_000 ||
      payload.expiresAt <= now ||
      payload.expiresAt - payload.issuedAt !== ATTEMPT_LIFETIME_MS
    )
      throw new Error();
    if (
      !Array.isArray(payload.questions) ||
      payload.questions.length !== QUESTION_COUNT ||
      new Set(payload.questions.map((item) => item.id)).size !== QUESTION_COUNT ||
      !payload.questions.every(validateClientQuestion)
    )
      throw new Error();

    const { userId: _userId, ...clientPayload } = payload;
    return { ...clientPayload, token };
  } catch {
    throw new Error("This quiz attempt is invalid or has expired. Start a new attempt.");
  }
}

export function gradeLessonOneAttempt(
  attempt: QuizAttemptIssue,
  answers: readonly QuizAnswerSubmission[],
): QuizAssessmentResult {
  if (
    answers.length !== QUESTION_COUNT ||
    new Set(answers.map((answer) => answer.questionId)).size !== QUESTION_COUNT
  ) {
    throw new Error("Submit one answer for each question.");
  }

  const submitted = new Map(answers.map((answer) => [answer.questionId, answer.selectedOptionId]));
  const questionIds = new Set(attempt.questions.map((item) => item.id));
  if (
    submitted.size !== questionIds.size ||
    [...submitted.keys()].some((questionId) => !questionIds.has(questionId))
  ) {
    throw new Error("The submitted questions do not match this attempt.");
  }

  const review = attempt.questions.map((clientQuestion) => {
    const bankQuestion = lessonOneQuestionBank.find((item) => item.id === clientQuestion.id)!;
    const selectedOptionId = submitted.get(clientQuestion.id)!;
    if (!bankQuestion.options.some((item) => item.id === selectedOptionId))
      throw new Error("Choose a valid option for every question.");
    return {
      questionId: clientQuestion.id,
      prompt: clientQuestion.prompt,
      selectedOptionId,
      correctOptionId: bankQuestion.correctOptionId,
      isCorrect: selectedOptionId === bankQuestion.correctOptionId,
      explanation: bankQuestion.explanation,
    };
  });
  const score = review.filter((item) => item.isCorrect).length;
  return {
    passed: score === QUESTION_COUNT,
    score,
    total: QUESTION_COUNT,
    percentage: Math.round((score / QUESTION_COUNT) * 100),
    review,
  };
}
