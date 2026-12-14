(() => {
  const lengthInput = document.getElementById('length');
  const lengthValue = document.getElementById('lengthValue');
  const output = document.getElementById('passwordOutput');
  const status = document.getElementById('status');
  const controls = {
    lowercase: document.getElementById('lowercase'),
    uppercase: document.getElementById('uppercase'),
    numbers: document.getElementById('numbers'),
    symbols: document.getElementById('symbols'),
  };

  const groups = {
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    numbers: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{}?'
  };

  function randomIndex(max) {
    if (!window.crypto || !window.crypto.getRandomValues) {
      throw new Error('Браузер не поддерживает безопасную генерацию случайных значений. Обнови браузер.');
    }
    const limit = Math.floor(0x100000000 / max) * max;
    const value = new Uint32Array(1);
    do {
      window.crypto.getRandomValues(value);
    } while (value[0] >= limit);
    return value[0] % max;
  }

  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = randomIndex(i + 1);
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function generatePassword() {
    const selected = Object.keys(controls).filter(key => controls[key].checked);
    const length = Number(lengthInput.value);
    if (selected.length === 0) {
      status.textContent = 'Выбери хотя бы один набор символов.';
      status.className = 'status error';
      output.value = '';
      return;
    }

    try {
      const available = selected.map(key => groups[key]).join('');
      const password = selected.map(key => {
        const group = groups[key];
        return group[randomIndex(group.length)];
      });
      while (password.length < length) {
        password.push(available[randomIndex(available.length)]);
      }
      output.value = shuffle(password).join('');
      status.textContent = `Пароль создан. Длина: ${length} символов.`;
      status.className = 'status success';
    } catch (error) {
      output.value = '';
      status.textContent = error.message || 'Не удалось создать пароль.';
      status.className = 'status error';
    }
  }

  lengthInput.addEventListener('input', () => {
    lengthValue.textContent = lengthInput.value;
  });
  document.getElementById('generateButton').addEventListener('click', generatePassword);
  document.getElementById('copyButton').addEventListener('click', async () => {
    if (!output.value) {
      status.textContent = 'Сначала создай пароль.';
      status.className = 'status error';
      return;
    }
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = 'Пароль скопирован.';
    } catch (_error) {
      output.focus();
      output.select();
      status.textContent = 'Пароль выделен — скопируй его сочетанием Ctrl+C.';
    }
    status.className = 'status success';
  });

  generatePassword();
})();
