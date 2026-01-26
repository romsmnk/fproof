// Data
import { quizData } from '@data/quizData.js';

// Services
import { stateManager } from '@services/StateManager.js';

// Utils
import { calculateQuizProgress } from '@utils/calculations.js';

function EmailScreen() {
  const state = stateManager.getState();
  const progress = calculateQuizProgress(quizData.questions.length, quizData.questions.length);

  return `
    <div class="quiz-container fade-in">
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>

      <h2 class="question-text">Майже готово!</h2>
      <p class="email-description">Введіть вашу email-адресу, щоб побачити результати</p>

      <form id="emailForm" class="email-form">
        <div class="input-group">
          <input
            type="email"
            id="emailInput"
            class="email-input"
            placeholder="example@email.com"
            value="${state.email || ''}"
            required
          />
          <span class="input-icon">📨</span>
        </div>
        <div id="emailError" class="error-message"></div>

        <button type="submit" class="next-button">
          Переглянути результати
          <span class="arrow" aria-hidden="true">→</span>
        </button>
      </form>
    </div>
  `;
}

export default EmailScreen;
