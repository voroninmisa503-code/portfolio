(() => {
  const question = document.getElementById('question');
  const form = document.getElementById('answerForm');
  const input = document.getElementById('answer');
  const status = document.getElementById('status');
  const next = document.getElementById('next');
  let a = 7;
  let b = 8;

  function newQuestion() {
    a = Math.floor(Math.random() * 9) + 2;
    b = Math.floor(Math.random() * 9) + 2;
    question.textContent = `${a} × ${b} = ?`;
    input.value = '';
    status.textContent = '';
    status.className = 'status';
    input.focus();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (input.value.trim() === '') {
      status.textContent = 'Введи ответ.';
      status.className = 'status error';
      input.focus();
      return;
    }
    if (Number(input.value) === a * b) {
      status.textContent = 'Верно! Отличная работа.';
      status.className = 'status success';
    } else {
      status.textContent = 'Пока неверно. Попробуй ещё раз.';
      status.className = 'status error';
    }
  });

  next.addEventListener('click', newQuestion);
})();
