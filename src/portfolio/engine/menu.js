// Phone menu: the button opens the list of sections
import { $ } from './core';

function set(open) {
  $('nav').classList.toggle('shown', open);
  $('mb').setAttribute('aria-expanded', open);
  $('mb').setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu');
}

export function phoneMenu() {
  const isOpen = () => $('nav').classList.contains('shown');
  $('mb').addEventListener('click', () => set(!isOpen()));
  document.addEventListener('click', event => {
    if (!isOpen() || event.target.closest('#mb')) return;
    // A link, the chat button or any place outside the list closes it
    if (event.target.closest('a') || !event.target.closest('#nav')) set(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return;
    set(false);
    $('mb').focus();
  });
}
