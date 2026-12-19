'use strict';
const $ = (id) => document.getElementById(id);
const voice = window.BeeVoice;
const SVG_NS = 'http://www.w3.org/2000/svg';
const welcome = $('welcome'), game = $('game'), question = $('question');
const playing = $('playing'), result = $('result'), count = $('count'), flowers = $('flowers');
const answers = $('answers'), feedback = $('feedback'), next = $('next'), q6Note = $('q6-note');
const total = steps.length;
const sprite = { happy: 'docs/design/images/bee-new-happy.png', sad: 'docs/design/images/bee-new-cry.png' };
const flightGuide = $('flight-guide'), flightMascot = $('flight-mascot');
let index = 0, collected = 0, answered = false;

function symbol(name, className) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', '#' + name);
  svg.append(use);
  return svg;
}

function mood(value) {
  if (flightMascot.dataset.mood === value) return;
  flightMascot.dataset.mood = value;
  flightMascot.src = sprite[value];
}

function progress() {
  const target = Math.min(collected, total - 1);
  flightGuide.style.setProperty('--bee-pos', ((target + 0.5) * 100 / total) + '%');
  count.textContent = collected + '/' + total;
  count.setAttribute('aria-label', 'Đã thu thập ' + collected + ' trong ' + total + ' bông hoa');
  flowers.setAttribute('aria-label', count.getAttribute('aria-label'));
  flowers.replaceChildren(...steps.map((_, i) => symbol('petal-flower', 'flower' + (i < collected ? ' filled' : '') + (i === collected ? ' current' : ''))));
}

function setFeedback(kind, message) {
  feedback.dataset.kind = kind;
  feedback.textContent = message;
}

function choose(option, button) {
  if (answered) return;
  const item = steps[index];
  if (option !== item.correct) {
    mood('sad');
    answers.querySelectorAll('.wrong').forEach(el => el.classList.remove('wrong'));
    button.classList.add('wrong');
    setFeedback('retry', 'Chưa đúng rồi. Bé thử chọn hình khác nhé!');
    voice?.sayComfort(feedback.textContent);
    return;
  }
  answered = true;
  mood('happy');
  collected++;
  for (const choice of answers.children) {
    choice.classList.remove('wrong');
    choice.setAttribute('aria-disabled', 'true');
  }
  button.classList.add('correct');
  button.setAttribute('aria-label', button.textContent.trim() + ', đáp án đúng');
  const mark = document.createElement('span');
  mark.className = 'check'; mark.textContent = '✓'; mark.setAttribute('aria-hidden', 'true');
  button.append(mark);
  setFeedback('correct', 'Đúng rồi! ' + item.tip);
  progress();
  next.textContent = collected === total ? 'Xem vòng hoa' : 'Hoa tiếp theo';
  next.hidden = false;
  voice?.sayRecorded(collected, beeLines[collected - 1]);
  next.focus();
}

function drawQuestion() {
  const item = steps[index];
  answered = false;
  mood('happy');
  question.hidden = false;
  question.textContent = item.q;
  question.dataset.voiceIndex = String(index);
  $('step-label').textContent = 'Câu ' + (index + 1) + '/' + total;
  setFeedback('hint', 'Bé hãy chọn một hình nhé!');
  next.hidden = true;
  q6Note.hidden = index !== 5;
  answers.classList.toggle('picture-only', Boolean(item.pictureOnly));
  answers.replaceChildren(...item.a.map(([icon, label, illustration], i) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'answer';
    const picture = document.createElement('span');
    picture.className = 'picture';
    picture.setAttribute('aria-hidden', 'true');
    const custom = illustration || (icon === '🍃' ? 'leaf-icon' : null);
    if (custom) picture.append(symbol(custom, 'option-icon'));
    else if (icon === '🐝') {
      const pic = document.createElement('img');
      pic.className = 'option-mascot mascot-sprite';
      pic.src = sprite.happy; pic.alt = '';
      pic.width = 1536; pic.height = 1024;
      picture.append(pic);
    } else picture.textContent = icon;
    const caption = document.createElement('span');
    caption.className = 'answer-caption';
    caption.textContent = label;
    button.append(picture, caption);
    button.addEventListener('click', () => choose(i, button));
    return button;
  }));
  progress();
  voice?.sayQuestion(index, item.q);
  question.focus({preventScroll: true});
}

function reset() {
  index = 0; collected = 0;
  playing.hidden = false; result.hidden = true;
  drawQuestion();
  window.scrollTo(0, 0);
}

function showResult() {
  voice?.stop();
  question.hidden = true;
  playing.hidden = true; result.hidden = false;
  game.classList.add('celebration');
  const wreath = $('wreath');
  wreath.querySelectorAll('.wreath-flower').forEach(el => el.remove());
  for (let i = 0; i < total; i++) {
    const petal = symbol('petal-flower', 'flower filled wreath-flower');
    const radians = i * 2 * Math.PI / total;
    petal.style.setProperty('--x', (50 + 42 * Math.sin(radians)) + '%');
    petal.style.setProperty('--y', (50 - 42 * Math.cos(radians)) + '%');
    wreath.append(petal);
  }
  $('result-title').focus({preventScroll: true});
  window.scrollTo(0, 0);
}

$('start').addEventListener('click', () => {
  voice?.activate();
  welcome.hidden = true; game.hidden = false;
  reset();
});
$('replay').addEventListener('click', () => voice?.sayQuestion(index, steps[index].q));
next.addEventListener('click', () => {
  if (!answered) return;
  voice?.stop();
  if (collected === total) showResult();
  else { index++; drawQuestion(); window.scrollTo(0, 0); }
});
$('restart').addEventListener('click', () => { game.classList.remove('celebration'); reset(); });
