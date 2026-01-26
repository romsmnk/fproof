import { QUIZ_STATE_KEY } from "@utils/constants";

class StateManager {
  storageKey = QUIZ_STATE_KEY;

  constructor() {
    this.state = this.loadState();
  }

  loadState() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('State load error:', error);
    }

    return {
      currentStep: 0,
      answers: {},
      email: '',
      isCompleted: false
    };
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (error) {
      console.error('State save error:', error);
    }
  }

  getState() {
    return structuredClone(this.state);
  }

  setStep(step) {
    this.state.currentStep = step;
    this.saveState();
  }

  setAnswer(questionId, answerId) {
    this.state.answers[questionId] = answerId;
    this.saveState();
  }

  setEmail(email) {
    this.state.email = email;
    this.saveState();
  }

  setCompleted(completed) {
    this.state.isCompleted = completed;
    this.saveState();
  }

  reset() {
    this.state = {
      currentStep: 0,
      answers: {},
      email: '',
      isCompleted: false
    };
    this.saveState();
  }
}

export const stateManager = new StateManager();
