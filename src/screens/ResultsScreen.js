
// Data
import { quizData } from '@data/quizData.js';

// Services
import { stateManager } from '@services/StateManager.js';
import { isQuizPassed } from '@utils/calculations';

function ResultsScreen() {
  const { answers, email } = stateManager.getState();
  const { resultsData, correctCount, percentage } = calculateResults(quizData.questions, answers);
  const hasPassed = isQuizPassed(percentage);

  return `
    <div class="quiz-container results-container fade-in">
      <div class="progress-bar">
        <div class="progress-fill" style="width: 100%"></div>
      </div>

      <div class="results-header">
        <div class="score-circle ${hasPassed ? 'pass' : 'fail'}" role="status" aria-label="Результат тесту: ${percentage} відсотків">
          <div class="score-number">${percentage}%</div>
          <div class="score-label">Ваш результат</div>
        </div>

        <h2 class="results-title">
          ${hasPassed ? '🎉 Чудова робота! 🎉' : '📚 Продовжуйте вчитися! 📚'}
        </h2>

        <p class="results-subtitle">
          Правильних відповідей: <strong>${correctCount}</strong> з <strong>${quizData.questions.length}</strong>
        </p>
      </div>

      <div class="user-info">
        <span class="email-label">Email:</span>
        <span class="email-value">${email}</span>
      </div>

      <div class="answers-review">
        <h3 class="review-title">Перегляд відповідей</h3>
        ${resultsData.map((result, index) => `
          <div class="answer-item ${result.isCorrect ? 'correct-answer' : 'wrong-answer'}">
            <div class="answer-header">
              <span class="answer-number">Питання ${index + 1}</span>
              <span class="answer-status">
                ${result.isCorrect ? '✓ Правильно' : '✗ Неправильно'}
              </span>
            </div>
            <p class="answer-question">${result.question.question}</p>
            <div class="answer-details">
              <p class="your-answer">
                <strong>Ваша відповідь:</strong>
                <span class="${result.isCorrect ? 'correct-text' : 'incorrect-text'}">
                  ${result.selectedOption?.text || 'Не вибрано'}
                </span>
              </p>
              ${!result.isCorrect ? `
                <p class="correct-answer-text">
                  <strong>Правильна відповідь:</strong>
                  <span class="correct-text">${result.correctOption.text}</span>
                </p>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>

      <button class="restart-button" id="restartButton">
        Почати заново
      </button>
    </div>
  `;
}

export default ResultsScreen;

function calculateResults(questions, answers) {
  let correctCount = 0;

  const resultsData = questions.map(question => {
    const selectedAnswerId = answers[question.id];
    const selectedOption = question.options.find(o => o.id === selectedAnswerId);
    const correctOption = question.options.find(o => o.isCorrect);
    const isCorrect = selectedOption?.isCorrect ?? false;

    if (isCorrect) correctCount++;

    return {
      question,
      selectedOption,
      correctOption,
      isCorrect
    };
  });

  const percentage = Math.round((correctCount / questions.length) * 100);

  return { resultsData, correctCount, percentage };
}
