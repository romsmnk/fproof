(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const n of t)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function r(t){const n={};return t.integrity&&(n.integrity=t.integrity),t.referrerPolicy&&(n.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?n.credentials="include":t.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(t){if(t.ep)return;t.ep=!0;const n=r(t);fetch(t.href,n)}})();const c={questions:[{id:1,question:"Яка столиця України?",options:[{id:"a",text:"Львів",isCorrect:!1},{id:"b",text:"Київ",isCorrect:!0},{id:"c",text:"Харків",isCorrect:!1},{id:"d",text:"Одеса",isCorrect:!1}]},{id:2,question:"Скільки днів у високосному році?",options:[{id:"a",text:"365",isCorrect:!1},{id:"b",text:"364",isCorrect:!1},{id:"c",text:"366",isCorrect:!0},{id:"d",text:"367",isCorrect:!1}]}]},v="quizState",f=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,g=50;class S{storageKey=v;constructor(){this.state=this.loadState()}loadState(){try{const e=localStorage.getItem(this.storageKey);if(e)return JSON.parse(e)}catch(e){console.error("State load error:",e)}return{currentStep:0,answers:{},email:"",isCompleted:!1}}saveState(){try{localStorage.setItem(this.storageKey,JSON.stringify(this.state))}catch(e){console.error("State save error:",e)}}getState(){return structuredClone(this.state)}setStep(e){this.state.currentStep=e,this.saveState()}setAnswer(e,r){this.state.answers[e]=r,this.saveState()}setEmail(e){this.state.email=e,this.saveState()}setCompleted(e){this.state.isCompleted=e,this.saveState()}reset(){this.state={currentStep:0,answers:{},email:"",isCompleted:!1},this.saveState()}}const o=new S;function m(s,e){const r=e+2;return(s+1)/r*100}function b(s){return s>=g}function E(){const s=o.getState();return`
    <div class="quiz-container fade-in">
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${m(c.questions.length,c.questions.length)}%"></div>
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
            value="${s.email||""}"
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
  `}function w(s="Щось пішло не так"){return`
    <div class="quiz-container error-container fade-in">
      <div class="error-content">
        <div class="error-icon" role="img" aria-label="Помилка">404</div>

        <h2 class="error-title">${s}</h2>

        <p class="error-description">
          Не вдалося завантажити додаток. Спробуйте оновити сторінку або повернутися пізніше.
        </p>

        <div class="error-actions">
          <button
            id="reloadButton"
            class="next-button"
            aria-label="Оновити сторінку"
          >
            Оновити сторінку
          </button>
        </div>

        <details class="error-details">
          <summary>Технічна інформація</summary>
          <p class="error-hint">
            Можливі причини:
          </p>
          <ul class="error-reasons">
            <li>Проблеми з підключенням до інтернету</li>
            <li>Приватний режим браузера (заблокований localStorage)</li>
            <li>Застаріла версія браузера</li>
          </ul>
        </details>
      </div>
    </div>
  `}function y(s){const e=c.questions[s],r=o.getState(),t=r.answers[e.id]!==void 0,n=s<c.questions.length-1?"Далі":"До форми email";return`
    <div class="quiz-container fade-in">
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${m(s,c.questions.length)}%"></div>
      </div>

      <div class="question-header">
        <span class="question-number">Питання ${s+1} з ${c.questions.length}</span>
      </div>

      <h2 class="question-text">${e.question}</h2>

      <div class="options-container">
        ${e.options.map(l=>$(l,r,e)).join("")}
      </div>

      ${t?`
        <button class="next-button" id="nextButton">
          ${n}
          <span class="arrow">→</span>
        </button>
      `:""}
    </div>
  `}function $(s,e,r){const i=e.answers[r.id]===s.id,t=e.answers[r.id]!==void 0;return`
    <button =
      class="${C({hasAnswered:t,isCorrect:s.isCorrect,isSelected:i})}"
      data-option-id="${s.id}"
      ${t?"disabled":""}
    >
      <span class="option-letter">${s.id.toUpperCase()}</span>
      <span class="option-text">${s.text}</span>
      ${t&&s.isCorrect?'<span class="checkmark" aria-hidden="true">✓</span>':""}
      ${t&&i&&!s.isCorrect?'<span class="crossmark" aria-hidden="true">✗</span>':""}
    </button>
  `}function C({hasAnswered:s,isCorrect:e,isSelected:r}){return s?e?"option-button correct":r?"option-button incorrect":"option-button disabled":"option-button"}function q(){const{answers:s,email:e}=o.getState(),{resultsData:r,correctCount:i,percentage:t}=x(c.questions,s),n=b(t);return`
    <div class="quiz-container results-container fade-in">
      <div class="progress-bar">
        <div class="progress-fill" style="width: 100%"></div>
      </div>

      <div class="results-header">
        <div class="score-circle ${n?"pass":"fail"}" role="status" aria-label="Результат тесту: ${t} відсотків">
          <div class="score-number">${t}%</div>
          <div class="score-label">Ваш результат</div>
        </div>

        <h2 class="results-title">
          ${n?"🎉 Чудова робота! 🎉":"📚 Продовжуйте вчитися! 📚"}
        </h2>

        <p class="results-subtitle">
          Правильних відповідей: <strong>${i}</strong> з <strong>${c.questions.length}</strong>
        </p>
      </div>

      <div class="user-info">
        <span class="email-label">Email:</span>
        <span class="email-value">${e}</span>
      </div>

      <div class="answers-review">
        <h3 class="review-title">Перегляд відповідей</h3>
        ${r.map((a,l)=>`
          <div class="answer-item ${a.isCorrect?"correct-answer":"wrong-answer"}">
            <div class="answer-header">
              <span class="answer-number">Питання ${l+1}</span>
              <span class="answer-status">
                ${a.isCorrect?"✓ Правильно":"✗ Неправильно"}
              </span>
            </div>
            <p class="answer-question">${a.question.question}</p>
            <div class="answer-details">
              <p class="your-answer">
                <strong>Ваша відповідь:</strong>
                <span class="${a.isCorrect?"correct-text":"incorrect-text"}">
                  ${a.selectedOption?.text||"Не вибрано"}
                </span>
              </p>
              ${a.isCorrect?"":`
                <p class="correct-answer-text">
                  <strong>Правильна відповідь:</strong>
                  <span class="correct-text">${a.correctOption.text}</span>
                </p>
              `}
            </div>
          </div>
        `).join("")}
      </div>

      <button class="restart-button" id="restartButton">
        Почати заново
      </button>
    </div>
  `}function x(s,e){let r=0;const i=s.map(n=>{const a=e[n.id],l=n.options.find(d=>d.id===a),h=n.options.find(d=>d.isCorrect),u=l?.isCorrect??!1;return u&&r++,{question:n,selectedOption:l,correctOption:h,isCorrect:u}}),t=Math.round(r/s.length*100);return{resultsData:i,correctCount:r,percentage:t}}function p(s){return f.test(s)}class L{constructor(){this.appElement=document.querySelector("#app"),this.state=o.getState(),this.render()}render(){const e=o.getState();e.isCompleted?this.renderResultsScreen():e.currentStep<c.questions.length?this.renderQuestionScreen(e.currentStep):this.renderEmailScreen()}renderQuestionScreen(e){this.appElement.innerHTML=y(e),this.appElement.querySelectorAll(".option-button:not(.disabled)").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.optionId;this.handleAnswer(e,n)})});const i=this.appElement.querySelector("#nextButton");i&&i.addEventListener("click",()=>{this.goToNextStep()})}handleAnswer(e,r){const i=c.questions[e];o.setAnswer(i.id,r),this.render()}goToNextStep(){const e=o.getState();o.setStep(e.currentStep+1),this.render()}renderEmailScreen(){this.appElement.innerHTML=E();const e=this.appElement.querySelector("#emailForm"),r=this.appElement.querySelector("#emailInput"),i=this.appElement.querySelector("#emailError");r.addEventListener("blur",()=>{const t=r.value.trim();p(t)&&o.setEmail(t)}),e.addEventListener("submit",t=>{t.preventDefault();const n=r.value.trim();if(!p(n)){i.textContent="Будь ласка, введіть коректну email-адресу",r.classList.add("invalid");return}i.textContent="",r.classList.remove("invalid"),o.setEmail(n),o.setCompleted(!0),this.render()}),r.addEventListener("input",()=>{i.textContent="",r.classList.remove("invalid")})}renderResultsScreen(){this.appElement.innerHTML=q(),this.appElement.querySelector("#restartButton").addEventListener("click",()=>{this.restart()})}restart(){o.reset(),this.render()}}try{new L}catch(s){console.error("Error initializing QuizApp:",s);const e=document.querySelector("#app");if(e){e.innerHTML=w("Помилка ініціалізації");const r=e.querySelector("#reloadButton");r&&r.addEventListener("click",()=>{location.reload()})}}
