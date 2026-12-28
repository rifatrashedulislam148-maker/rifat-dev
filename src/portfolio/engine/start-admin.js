// The admin area: the same page as visitors see, with the forms on top
import { api } from './api';
import { open, panel, say, setMessages } from './admin';
import { startSaving } from './save';
import { start } from './start';

export async function startAdmin(content, version) {
  document.body.classList.add('owner');
  start(content);
  document.getElementById('ft').onclick = () => open(true);
  startSaving(version);
  open(true);
  try {
    setMessages(await api.messages());
    panel();
  } catch (error) {
    say(error.message);
  }
}
