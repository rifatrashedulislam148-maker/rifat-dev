// Saves the content a moment after the last change, one save at a time
import { api } from './api';
import { S } from './core';

let version = 0;
let timer = 0;
let running = false;
let again = false;
let waiting = false;

function show(text, bad = false) {
  const box = document.getElementById('svd');
  if (!box) return;
  box.textContent = text;
  box.classList.toggle('bad', bad);
}

async function save() {
  if (running) {
    again = true;
    return;
  }
  running = true;
  again = false;
  show('Saving...');
  try {
    version = (await api.save(S, version)).version;
    waiting = again;
    show(again ? 'Saving...' : 'Everything is saved');
  } catch (error) {
    show(`Not saved: ${error.message}`, true);
  }
  running = false;
  if (again) save();
}

export function saveSoon() {
  waiting = true;
  show('Saving...');
  clearTimeout(timer);
  timer = setTimeout(save, 900);
}

export function startSaving(first) {
  version = first;
  addEventListener('beforeunload', event => {
    if (waiting) event.preventDefault();
  });
}
