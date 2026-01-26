import { PASSING_THRESHOLD } from "@utils/constants";

export function calculateQuizProgress(currentStep, totalQuestions) {
  const totalSteps = totalQuestions + 2;
  return ((currentStep + 1) / totalSteps) * 100;
}

export function calculateScore(correctCount, totalQuestions) {
  if (totalQuestions === 0) return 0;
  return Math.round((correctCount / totalQuestions) * 100);
}

export function isQuizPassed(percentage) {
  return percentage >= PASSING_THRESHOLD;
}
