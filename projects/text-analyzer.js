(() => {
  const input = document.getElementById('sourceText');
  const fields = {
    words: document.getElementById('wordCount'),
    chars: document.getElementById('charCount'),
    charsNoSpaces: document.getElementById('charNoSpaces'),
    sentences: document.getElementById('sentenceCount'),
    paragraphs: document.getElementById('paragraphCount'),
  };
  const status = document.getElementById('status');

  function analyze() {
    const text = input.value;
    const trimmed = text.trim();
    const words = trimmed ? trimmed.match(/\S+/gu) || [] : [];
    const sentences = trimmed ? trimmed.split(/[.!?…]+(?:\s|$)/u).filter(part => part.trim()).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/u).filter(part => part.trim()).length : 0;

    fields.words.textContent = String(words.length);
    fields.chars.textContent = String(text.length);
    fields.charsNoSpaces.textContent = String(text.replace(/\s/gu, '').length);
    fields.sentences.textContent = String(sentences);
    fields.paragraphs.textContent = String(paragraphs);
    status.textContent = words.length
      ? 'Подсчёт выполнен.'
      : 'Добавь текст, чтобы увидеть статистику.';
  }

  input.addEventListener('input', analyze);
  document.getElementById('clearText').addEventListener('click', () => {
    input.value = '';
    analyze();
    input.focus();
  });
  analyze();
})();
