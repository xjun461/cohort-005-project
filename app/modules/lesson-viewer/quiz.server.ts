/** A lesson's quiz, a learner's best attempt at it, and grading a new attempt. */
export {
  getQuizByLessonId,
  getQuizWithQuestions,
  getBestAttempt,
  calculateGrade,
  computeResult,
} from "./lib/quiz.server";
export type { QuestionResult } from "./lib/quiz.server";
