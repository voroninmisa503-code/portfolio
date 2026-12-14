(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const year = document.getElementById('year');

  if (year) year.textContent = String(new Date().getFullYear());

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
    navigation?.classList.toggle('open', !isOpen);
  });

  navigation?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
      menuButton?.setAttribute('aria-label', 'Открыть меню');
    });
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.elements.namedItem('name');
    const email = form.elements.namedItem('email');
    const message = form.elements.namedItem('message');
    const fields = [name, email, message];
    fields.forEach((field) => field.removeAttribute('aria-invalid'));
    status.className = 'form-status';

    const values = {
      name: name.value.trim(),
      email: email.value.trim(),
      message: message.value.trim()
    };

    const missing = fields.filter((field) => !field.value.trim());
    if (missing.length) {
      missing.forEach((field) => field.setAttribute('aria-invalid', 'true'));
      status.textContent = 'Заполните все поля формы.';
      status.classList.add('error');
      missing[0].focus();
      return;
    }

    if (!values.email.includes('@') || values.email.startsWith('@') || values.email.endsWith('@')) {
      email.setAttribute('aria-invalid', 'true');
      status.textContent = 'Проверьте Email: адрес должен содержать символ @.';
      status.classList.add('error');
      email.focus();
      return;
    }

    const recipient = form.dataset.recipient || 'irbsss01@gmail.com';
    const subject = encodeURIComponent(`Сообщение с сайта-портфолио от ${values.name}`);
    const body = encodeURIComponent(`Имя: ${values.name}\nEmail: ${values.email}\n\nСообщение:\n${values.message}`);
    status.textContent = 'Откроется почтовая программа с подготовленным письмом. Нажмите «Отправить» в ней.';
    status.classList.add('success');
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
})();
