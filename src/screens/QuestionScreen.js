// Data
import { quizData } from '@data/quizData.js';

// Services
import { stateManager } from '@services/StateManager.js';

// Utils
import { calculateQuizProgress } from '@utils/calculations.js';

function QuestionScreen(questionIndex) {
  const question = quizData.questions[questionIndex];
  const state = stateManager.getState();
  const selectedAnswer = state.answers[question.id];
  const hasAnswered = selectedAnswer !== undefined;

  const nextButtonLabel = questionIndex < quizData.questions.length - 1 ? 'Далі' : 'До форми email';

  const progress = calculateQuizProgress(questionIndex, quizData.questions.length);

  return `
    <div class="quiz-container fade-in">
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>

      <div class="question-header">
        <span class="question-number">Питання ${questionIndex + 1} з ${quizData.questions.length}</span>
      </div>

      <h2 class="question-text">${question.question}</h2>

      <div class="options-container">
        ${question.options.map(option =>
          renderOption(option, state, question)
        ).join('')}
      </div>

      ${hasAnswered ? `
        <button class="next-button" id="nextButton">
          ${nextButtonLabel}
          <span class="arrow">→</span>
        </button>
      ` : ''}
    </div>
  `;
}

export default QuestionScreen;

function renderOption(option, state, question) {
  const isSelected = state.answers[question.id] === option.id;
  const hasAnswered = state.answers[question.id] !== undefined;

  const className = getOptionClass({
    hasAnswered,
    isCorrect: option.isCorrect,
    isSelected
  });

  return `
    <button =
      class="${className}"
      data-option-id="${option.id}"
      ${hasAnswered ? 'disabled' : ''}
    >
      <span class="option-letter">${option.id.toUpperCase()}</span>
      <span class="option-text">${option.text}</span>
      ${hasAnswered && option.isCorrect ? '<span class="checkmark" aria-hidden="true">✓</span>' : ''}
      ${hasAnswered && isSelected && !option.isCorrect ? '<span class="crossmark" aria-hidden="true">✗</span>' : ''}
    </button>
  `;
}

function getOptionClass({ hasAnswered, isCorrect, isSelected }) {
  if (!hasAnswered) return 'option-button';
  if (isCorrect) return 'option-button correct';
  if (isSelected) return 'option-button incorrect';
  return 'option-button disabled';
}
