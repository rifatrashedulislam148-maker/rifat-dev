// Starts the page. PortfolioApp.tsx calls this once, after the markup is on the screen
import { $, set_S } from './core';
import { algo, bars2, beat, btn, drawCpx } from './dsa';
import { stage } from './foundation';
import { size, tick } from './globe';
import { flow } from './howiwork';
import { leave } from './leave';
import { phoneMenu } from './menu';
import { startTyping } from './name';
import { draw } from './page';

export function start(content) {
  set_S(content);
  draw();
  stage(0);
  algo(0);
  btn();
  beat();
  size();
  drawCpx();
  bars2();
  flow();
  startTyping();
  phoneMenu();
  requestAnimationFrame(tick);
  $('ft').onclick = () => leave('/admin');
}
