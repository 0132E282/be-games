"use strict";
const $ = (id) => document.getElementById(id);
const voice = window.BeeVoice;
const SVG_NS = "http://www.w3.org/2000/svg";
const welcome = $("welcome"),
  game = $("game"),
  question = $("question");
const playing = $("playing"),
  result = $("result"),
  count = $("count"),
  flowers = $("flowers");
const answers = $("answers"),
  feedback = $("feedback"),
  next = $("next"),
  q6Note = $("q6-note");
const total = steps.length;
const successDialog = $("success-dialog"),
  successMessage = $("success-message");

const flightGuide = $("flight-guide"),
  flightMascot = $("flight-mascot");
let index = 0,
  collected = 0,
  answered = false,
  transitionTimer,
  departureTimer;

function symbol(name, className) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVG_NS, "use");
  use.setAttribute("href", "#" + name);
  svg.append(use);
  return svg;
}

function mood(value) {
  if (flightMascot.dataset.mood === value) return;
  flightMascot.dataset.mood = value;
  flightMascot.classList.toggle("pose-sad", value === "sad");
}

function progress() {
  const target = Math.min(index, total - 1);
  flightGuide.style.setProperty(
    "--bee-pos",
    ((target + 0.5) * 100) / total + "%",
  );
  count.textContent = collected + "/" + total;
  $("progress-dots").replaceChildren(
    ...steps.map((_, i) => {
      const dot = document.createElement("span");
      dot.className = i < collected ? "lit" : "";
      return dot;
    }),
  );
  count.setAttribute(
    "aria-label",
    "Đã thu thập " + collected + " trong " + total + " bông hoa",
  );
  flowers.setAttribute("aria-label", count.getAttribute("aria-label"));
  flowers.replaceChildren(
    ...steps.map((_, i) => {
      const flower = document.createElement("span");
      flower.className =
        "flower garden-flower" +
        (i < collected ? " filled" : "") +
        (i === collected ? " current" : "");
      flower.setAttribute("aria-hidden", "true");
      flower.dataset.number = String(i + 1);
      const art = document.createElement("span");
      art.className = "flower-art";
      flower.append(art);
      return flower;
    }),
  );
  if (window.matchMedia("(min-width: 800px)").matches)
    requestAnimationFrame(() => {
      const flower = flowers.children[target];
      if (!flower) return;
      const area = flightGuide.getBoundingClientRect(),
        box = flower.getBoundingClientRect();
      flightGuide.style.setProperty(
        "--bee-pos",
        box.left + box.width / 2 - area.left + "px",
      );
      flightMascot.style.top =
        Math.max(0, box.top - area.top - flightMascot.offsetHeight * 0.8) +
        "px";
    });
  else flightMascot.style.top = "";
}

function setFeedback(kind, message) {
  feedback.dataset.kind = kind;
  feedback.textContent = message;
}

function choose(option, button) {
  if (answered) return;
  const item = steps[index];
  if (option !== item.correct) {
    mood("sad");
    answers
      .querySelectorAll(".wrong")
      .forEach((el) => el.classList.remove("wrong"));
    button.classList.add("wrong");
    setFeedback("retry", "Chưa đúng rồi. Bé thử chọn hình khác nhé!");
    voice?.sayComfort(feedback.textContent);
    return;
  }
  answered = true;
  mood("happy");
  collected++;
  for (const choice of answers.children) {
    choice.classList.remove("wrong");
    choice.setAttribute("aria-disabled", "true");
  }
  button.classList.add("correct");
  button.setAttribute(
    "aria-label",
    button.textContent.trim() + ", đáp án đúng",
  );
  const mark = document.createElement("span");
  mark.className = "check";
  mark.textContent = "✓";
  mark.setAttribute("aria-hidden", "true");
  button.append(mark);
  setFeedback("correct", "Đúng rồi! " + item.tip);
  progress();
  successMessage.textContent = "Đúng rồi! " + item.tip;
  successDialog.showModal();
  voice?.sayRecorded(collected, beeLines[collected - 1]);
  next.focus();
}

function drawQuestion() {
  const item = steps[index];
  answered = false;
  mood("happy");
  clearTimeout(transitionTimer);
  clearTimeout(departureTimer);
  playing.classList.remove("departing", "arriving");
  playing.classList.add("waiting");
  question.hidden = true;
  answers.hidden = true;
  $("replay").hidden = true;
  playing.setAttribute("aria-busy", "true");
  question.textContent = item.q;
  question.dataset.voiceIndex = String(index);
  $("step-label").textContent = "Câu " + (index + 1) + "/" + total;
  setFeedback("hint", "Bé hãy chọn một hình nhé!");
  q6Note.hidden = index !== 5;
  answers.classList.toggle("picture-only", Boolean(item.pictureOnly));
  answers.replaceChildren(
    ...item.a.map(([icon, label, illustration], i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer";
      const picture = document.createElement("span");
      picture.className = "picture";
      picture.setAttribute("aria-hidden", "true");
      const custom = illustration || (icon === "🍃" ? "leaf-icon" : null);
      if (index === 0) {
        const paint = document.createElement("span");
        paint.className = "paint-sprite paint-" + i;
        picture.append(paint);
      } else if (custom) picture.append(symbol(custom, "option-icon"));
      else if (icon === "🐝") {
        const pic = document.createElement("span");
        pic.className = "option-mascot mascot-sprite pose-answer";
        picture.append(pic);
      } else picture.textContent = icon;
      const caption = document.createElement("span");
      caption.className = "answer-caption";
      caption.textContent = label;
      button.append(picture, caption);
      button.addEventListener("click", () => choose(i, button));
      return button;
    }),
  );
  progress();
  window.BeeWings?.fly();
  const reveal = () => {
    question.hidden = false;
    answers.hidden = false;
    $("replay").hidden = false;
    playing.removeAttribute("aria-busy");
    playing.classList.remove("waiting");
    playing.classList.add("arriving");
    voice?.sayQuestion(index, item.q);
    question.focus({ preventScroll: true });
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) reveal();
  else transitionTimer = setTimeout(reveal, 700);
}

function reset() {
  if (successDialog.open) successDialog.close();
  index = 0;
  collected = 0;
  playing.hidden = false;
  result.hidden = true;
  drawQuestion();
  window.scrollTo(0, 0);
}

function showResult() {
  voice?.playFinish();
  question.hidden = true;
  playing.hidden = true;
  result.hidden = false;
  game.classList.add("celebration");
  const wreath = $("wreath");
  wreath.querySelectorAll(".wreath-flower").forEach((el) => el.remove());
  for (let i = 0; i < total; i++) {
    const petal = symbol("petal-flower", "flower filled wreath-flower");
    const radians = (i * 2 * Math.PI) / total;
    petal.style.setProperty("--x", 50 + 42 * Math.sin(radians) + "%");
    petal.style.setProperty("--y", 50 - 42 * Math.cos(radians) + "%");
    wreath.append(petal);
  }
  $("result-title").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

const guide = $("story-guide");
$("start").addEventListener("click", () => {
  welcome.hidden = true;
  guide.hidden = false;
  $("guide-title").focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
$("guide-back").addEventListener("click", () => {
  guide.hidden = true;
  welcome.hidden = false;
  $("start").focus();
});
$("guide-start").addEventListener("click", () => {
  voice?.activate();
  guide.hidden = true;
  game.hidden = false;
  reset();
});
$("replay").addEventListener("click", () =>
  voice?.sayQuestion(index, steps[index].q),
);
next.addEventListener("click", () => {
  if (!answered) return;
  voice?.stop();
  successDialog.close();
  if (collected === total) showResult();
  else {
    answered = false;
    next.disabled = true;
    playing.setAttribute("aria-busy", "true");
    playing.classList.remove("arriving");
    playing.classList.add("departing");
    flightGuide.setAttribute("tabindex", "-1");
    flightGuide.focus({ preventScroll: true });
    const advance = () => {
      next.disabled = false;
      index++;
      drawQuestion();
      window.scrollTo(0, 0);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      advance();
    else departureTimer = setTimeout(advance, 180);
  }
});
successDialog.addEventListener("cancel", (event) => event.preventDefault());
$("restart").addEventListener("click", () => {
  game.classList.remove("celebration");
  reset();
});

$("home").addEventListener("click", () => {
  clearTimeout(transitionTimer);
  clearTimeout(departureTimer);
  next.disabled = false;
  voice?.stop();
  game.hidden = true;
  welcome.hidden = false;
  $("start").focus();
});
