function ErrorScreen(errorMessage = 'Щось пішло не так') {
  return `
    <div class="quiz-container error-container fade-in">
      <div class="error-content">
        <div class="error-icon" role="img" aria-label="Помилка">404</div>

        <h2 class="error-title">${errorMessage}</h2>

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
  `;
}

export default ErrorScreen;
