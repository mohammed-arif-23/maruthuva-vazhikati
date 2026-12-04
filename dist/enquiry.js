const form = document.querySelector('form');
const area = form.elements.namedItem('area');
const support = form.elements.namedItem('support');
const draft = form.querySelector('.draft');
const message = draft.querySelector('textarea');
const copy = draft.querySelector('.copy');
const copyLabel = copy.textContent;

for (const link of document.querySelectorAll('[data-area]')) {
  link.addEventListener('click', () => {
    area.selectedIndex = Number(link.dataset.area) + 1;
    draft.hidden = true;
  });
}

form.addEventListener('change', () => {
  draft.hidden = true;
});

form.addEventListener('submit', event => {
  event.preventDefault();
  message.value = `${form.dataset.message}: ${area.value} — ${support.value}.`;
  copy.textContent = copyLabel;
  draft.hidden = false;
  message.focus();
});

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    copy.textContent = form.dataset.copied;
  } catch {
    message.focus();
    message.select();
  }
});
