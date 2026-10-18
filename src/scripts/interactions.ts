const feedback = document.querySelector<HTMLElement>('#copy-feedback');
let feedbackTimer: ReturnType<typeof setTimeout>;

document
  .querySelectorAll<HTMLButtonElement>('[data-copy]')
  .forEach((button) => {
    button.addEventListener('click', async () => {
      const address = button.dataset.copy!;
      let message: string;
      try {
        await navigator.clipboard.writeText(address);
        message = 'Server address copied. See you around the campfire!';
      } catch {
        message = `Could not copy automatically. Select and copy this address: ${address}`;
      }
      if (feedback) {
        clearTimeout(feedbackTimer);
        feedback.textContent = message;
        feedback.classList.add('visible');
        feedbackTimer = setTimeout(
          () => feedback.classList.remove('visible'),
          10000,
        );
      }
    });
  });

const menu = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.querySelector<HTMLElement>('#site-nav');
const closeMenu = () => {
  menu?.setAttribute('aria-expanded', 'false');
  nav?.classList.remove('is-open');
};
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('is-open', open);
});
nav
  ?.querySelectorAll('a')
  .forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (
    event.key === 'Escape' &&
    menu?.getAttribute('aria-expanded') === 'true'
  ) {
    closeMenu();
    menu.focus();
  }
});
nav?.closest('header')?.classList.add('menu-ready');

const galleryCards =
  document.querySelectorAll<HTMLButtonElement>('[data-gallery]');
document
  .querySelectorAll<HTMLButtonElement>('[data-filter]')
  .forEach((button) => {
    button.addEventListener('click', () => {
      document
        .querySelectorAll('[data-filter]')
        .forEach((filter) =>
          filter.setAttribute('aria-pressed', String(filter === button)),
        );
      let count = 0;
      galleryCards.forEach((card) => {
        card.hidden =
          button.dataset.filter !== 'all' &&
          button.dataset.filter !== card.dataset.category;
        if (!card.hidden) count++;
      });
      document.querySelector('#gallery-count')!.textContent =
        `${count} screenshot${count === 1 ? '' : 's'} shown`;
    });
  });

const dialog = document.querySelector<HTMLDialogElement>('#gallery-dialog');
const image = document.querySelector<HTMLImageElement>('#lightbox-image');
galleryCards.forEach((card) => {
  card.addEventListener('click', () => {
    if (!dialog || !image) return;
    image.src = card.dataset.image!;
    image.alt = card.dataset.alt!;
    document.querySelector('#lightbox-title')!.textContent =
      card.dataset.title!;
    document.querySelector('#lightbox-description')!.textContent =
      card.dataset.description!;
    dialog.showModal();
    document.body.classList.add('modal-open');
  });
});
dialog
  ?.querySelector('.dialog-close')
  ?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      dialog.close();
  }
});
dialog?.addEventListener('close', () =>
  document.body.classList.remove('modal-open'),
);
