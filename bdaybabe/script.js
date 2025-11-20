// ======== НАСТРОЙКИ =========
const recipientName = "Dilka"; // имя в первой строке

// ======== ЭЛЕМЕНТЫ =========
const terminalTextEl = document.getElementById("terminalText");
const hintEl = document.getElementById("hint");

// текст, который "печатается"
const messages = [
  `> ${recipientName}`,
  "> today is your birthday",
  "> so i made you this computer program",
  "> ٩(◕‿◕｡)۶ ٩(◕‿◕｡)۶ ٩(◕‿◕｡)۶",
  "",
  "> press SPACE to see your cake 🎂",
];

let msgIndex = 0;
let charIndex = 0;
let currentLine = "";
let printedLines = [];
let typingDone = false;

// ======== ЭФФЕКТ ПЕЧАТИ =========
function typeNextChar() {
  if (msgIndex >= messages.length) {
    typingDone = true;
    hintEl.textContent =
      "Нажми ПРОБЕЛ или подожди пару секунд, чтобы увидеть торт 🎂";

    // авто-переход через 2 секунды
    setTimeout(() => {
      if (typingDone) {
        showScene();
      }
    }, 2000);
    return;
  }

  const msg = messages[msgIndex];

  if (charIndex < msg.length) {
    charIndex++;
    currentLine = msg.slice(0, charIndex);

    let html = "";
    if (printedLines.length > 0) {
      html += printedLines.join("<br>") + "<br>";
    }
    html += currentLine;
    terminalTextEl.innerHTML = html;

    setTimeout(typeNextChar, 60); // скорость печати
  } else {
    printedLines.push(msg);
    currentLine = "";
    charIndex = 0;
    msgIndex++;

    terminalTextEl.innerHTML = printedLines.join("<br>");
    setTimeout(typeNextChar, 500); // пауза между строками
  }
}

// старт печати
setTimeout(typeNextChar, 800);

// ======== ПЕРЕКЛЮЧЕНИЕ НА ТОРТ =========

document.addEventListener("keydown", (e) => {
  if ((e.code === "Space" || e.key === " ") && typingDone) {
    e.preventDefault();
    showScene();
  }
});

function showScene() {
  const sceneContainer = document.getElementById("sceneContainer");
  const terminal = document.getElementById("terminal");

  // если уже показан — выходим
  if (sceneContainer.style.display === "flex") return;

  // показать сцену
  sceneContainer.style.display = "flex";
  requestAnimationFrame(() => {
    sceneContainer.classList.add("visible");
  });

  // спрятать терминал
  terminal.classList.add("hidden");
  setTimeout(() => {
    terminal.style.display = "none";
  }, 800);

  // ЗАПУСТИТЬ АНІМАЦИЮ SVG-ТОРТА (ВАЖНО ДЛЯ CHROME)
  const firstAnim = document.getElementById("bizcocho_1");
  if (firstAnim && typeof firstAnim.beginElement === "function") {
    firstAnim.beginElement();
  }
}
