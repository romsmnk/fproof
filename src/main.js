// Styles
import '@/styles/style.css';

// Data
import { quizData } from '@data/quizData.js';

// Screens
import EmailScreen from '@screens/EmailScreen.js';
import ErrorScreen from '@screens/ErrorScreen.js';
import QuestionScreen from '@screens/QuestionScreen.js';
import ResultsScreen from '@screens/ResultsScreen.js';

// Services
import { stateManager } from '@services/StateManager.js';

// Utils
import { validateEmail } from '@utils/validators.js';

class QuizApp {
  constructor() {
    this.appElement = document.querySelector('#app');
    this.state = stateManager.getState();
    this.render();
  }

  render() {
    const state = stateManager.getState();

    if (state.isCompleted) {
      this.renderResultsScreen();
    } else if (state.currentStep < quizData.questions.length) {
      this.renderQuestionScreen(state.currentStep);
    } else {
      this.renderEmailScreen();
    }
  }

  renderQuestionScreen(questionIndex) {
    this.appElement.innerHTML = QuestionScreen(questionIndex);

    const optionButtons = this.appElement.querySelectorAll('.option-button:not(.disabled)');
    optionButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const optionId = button.dataset.optionId;
        this.handleAnswer(questionIndex, optionId);
      });
    });

    const nextButton = this.appElement.querySelector('#nextButton');
    if (nextButton) {
      nextButton.addEventListener('click', () => {
        this.goToNextStep();
      });
    }
  }

  handleAnswer(questionIndex, optionId) {
    const question = quizData.questions[questionIndex];
    stateManager.setAnswer(question.id, optionId);

    this.render();
  }

  goToNextStep() {
    const state = stateManager.getState();
    stateManager.setStep(state.currentStep + 1);
    this.render();
  }

  renderEmailScreen() {
    this.appElement.innerHTML = EmailScreen();

    const emailForm = this.appElement.querySelector('#emailForm');
    const emailInput = this.appElement.querySelector('#emailInput');
    const emailError = this.appElement.querySelector('#emailError');

    emailInput.addEventListener('blur', () => {
      const email = emailInput.value.trim();

      if (validateEmail(email)) {
        stateManager.setEmail(email);
      }
    });


    emailForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = emailInput.value.trim();

      if (!validateEmail(email)) {
        emailError.textContent = 'Будь ласка, введіть коректну email-адресу';
        emailInput.classList.add('invalid');
        return;
      }

      emailError.textContent = '';
      emailInput.classList.remove('invalid');

      stateManager.setEmail(email);
      stateManager.setCompleted(true);
      this.render();
    });

    emailInput.addEventListener('input', () => {
      emailError.textContent = '';
      emailInput.classList.remove('invalid');
    });
  }

  renderResultsScreen() {
    this.appElement.innerHTML = ResultsScreen();

    const restartButton = this.appElement.querySelector('#restartButton');
    restartButton.addEventListener('click', () => {
      this.restart();
    });
  }

  restart() {
    stateManager.reset();
    this.render();
  }
}

try {
  new QuizApp();
} catch (error) {
  console.error('Error initializing QuizApp:', error);

  const appElement = document.querySelector('#app');
  if (appElement) {
    appElement.innerHTML = ErrorScreen('Помилка ініціалізації');

    const reloadButton = appElement.querySelector('#reloadButton');
    if (reloadButton) {
      reloadButton.addEventListener('click', () => {
        location.reload();
      });
    }
  }
}
