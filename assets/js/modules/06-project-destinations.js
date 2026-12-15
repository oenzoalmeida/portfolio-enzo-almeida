// Seleciona os destinos do cartão sem perder os links diretos se a melhoria não estiver disponível.
function initProjectDestinations() {
  const dialog = document.querySelector('#project-destinations');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const title = dialog.querySelector('#project-destinations-title');
  const choices = dialog.querySelector('[data-destination-choices]');
  const caseLink = dialog.querySelector('[data-destination-case]');
  const close = dialog.querySelector('[data-destination-close]');
  let opener;

  dialog.addEventListener('close', () => {
    document.body.classList.remove('project-destinations-open');
    opener?.focus();
    opener = undefined;
  });
  dialog.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      event.stopPropagation();
    }
  });
  close.addEventListener('click', () => dialog.close());

  document.querySelectorAll('.tile').forEach((card) => {
    const links = Array.from(card.querySelectorAll('[data-project-destination]'));
    if (!links.length) return;
    const name = card.querySelector('h3').textContent;
    card.querySelectorAll('[data-open-destinations]').forEach((trigger) => {
      trigger.hidden = false;
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.setAttribute('aria-controls', dialog.id);
      trigger.addEventListener('click', (event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;

        title.textContent = name;
        caseLink.setAttribute('href', trigger.getAttribute('href'));
        choices.replaceChildren(
          ...links.map((link) => {
            const option = link.cloneNode(true);
            option.hidden = false;
            option.className = 'btn destination-option';
            return option;
          })
        );
        dialog.showModal();
        event.preventDefault();
        opener = trigger;
        document.body.classList.add('project-destinations-open');
        choices.firstElementChild.focus();
      });
    });
    links.forEach((link) => (link.hidden = true));
  });
}
