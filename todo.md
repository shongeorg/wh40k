## ішью 1

сторнки примархів - знайтиінфу про кожного та розписати

## ішью 2

страници для всего імперіума

## ішью 3

на сторінках деталей перегляду доп інформаціїї з описом сутності зробити кнопку озвучки та зупинки озвучки

## ішью 4

хаос — сторінки для фракцій хаосу

## ішью 5

ксенос — розібрати що потрібно

План:
1. Створити src/data/xenos/ — JSON файли для кожної раси:
   - factions.json — загальний список всіх ксенос фракцій
   - aeldari.json — Craftworlds (Аельдарі)
   - drukhari.json — Drukhari (Темні Ельдари)
   - orks.json — Orks (Орки)
   - tyranids.json — Tyranids (Тіраніди)
   - necrons.json — Necrons (Некрони)
   - tau.json — T'au Empire (Тау)
   - Кожен файл: опис раси + структура даних (фракції, юніти, лідери)
2. Створити src/pages/xenos/index.astro — головна сторінка (як /imperium та /chaos)
3. Створити детальні сторінки src/pages/xenos/{race}/ — по аналогії з imperium/ та chaos/
4. Додати іконки (вже є: drukhari, necrons, orks, tyranids з 40k.gallery)
5. Додати TTS на всі сторінки
6. Навігація — додати посилання на /xenos в Header


Що є:
- 7 хаос фракцій в factions.json (Chaos Space Marines, Chaos Daemons, Chaos Knights, Death Guard, Emperor's Children, Thousand Sons, World Eaters)
- Trait-ор примархи та астартес вже фільтруються на /imperium

Чого немає:
- src/data/chaos/ — немає директорії з даними
- JSON файли з описами хаос організацій, лідерів, структур
- Unit файли для хаос армій
- src/pages/chaos/ — немає жодної сторінки
- Сторінка хаос примархів (Horus, Lorgar, Mortarion тощо)

План:
1. Створити src/data/chaos/ з JSON файлами для кожної фракції
2. Створити src/pages/chaos/index.astro — головна сторінка хаосу (як /imperium)
3. Створити детальні сторінки для кожної хаос фракції
4. Додати TTS на всі сторінки

# приклад

```css
#tts-input {
  min-height: 60px;
  padding: 12px;
  background: #333;
  border: 1px solid #444;
  border-radius: 8px;
  outline: none;
  white-space: pre-wrap;
  color: white;
  font-size: 1.1rem;
  line-height: 1.5;
}

#tts-input:focus {
  border-color: #646cff;
}

::highlight(speech-now) {
  background-color: #ff00ff !important;
  color: white !important;
}

.buttons {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

button {
  flex: 1;
  cursor: pointer;
  background-color: #646cff;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-weight: bold;
  transition: all 0.2s;
}

button:hover:not(:disabled) {
  background-color: #535bf2;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

#stop-btn {
  background-color: #444;
}

.speaking {
  background-color: #ff4747 !important;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(255, 71, 71, 0.7);
  }
  70% {
    transform: scale(1.03);
    box-shadow: 0 0 0 10px rgba(255, 71, 71, 0);
  }
  100% {
    transform: scale(1);
  }
```

```ts
import "./style.css";
import { faker } from "@faker-js/faker";

console.log("🚀 СКРИПТ ЗАПУЩЕНО");

const synth = window.speechSynthesis;
const inputForm = document.querySelector("#tts-form");
const inputDiv = document.querySelector("#tts-input");
const googleSelect = document.querySelector("#google-voices");
const systemSelect = document.querySelector("#system-voices");
const speakBtn = document.querySelector("#speak-btn");
const stopBtn = document.querySelector("#stop-btn");
const genBtn = document.querySelector("#gen-btn");

let voices = [];
let lastUsedSelect = googleSelect;

const speechHighlight = new Highlight();
if (CSS.highlights) {
  CSS.highlights.set("speech-now", speechHighlight);
}

function findRange(root, charIndex, charLength) {
  let currentIndex = 0;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const len = node.textContent.length;
    if (charIndex >= currentIndex && charIndex < currentIndex + len) {
      const start = charIndex - currentIndex;
      const range = new Range();
      range.setStart(node, start);
      range.setEnd(node, Math.min(start + charLength, len));
      return range;
    }
    currentIndex += len;
  }
  return null;
}

function gen() {
  reset();
  inputDiv.innerText = faker.hacker.phrase();
}

function loadVoices() {
  voices = synth.getVoices();
  if (!voices.length) return;
  googleSelect.innerHTML = "";
  systemSelect.innerHTML = "";
  voices.forEach((v) => {
    const opt = document.createElement("option");
    opt.textContent = `${v.name} (${v.lang})`;
    opt.dataset.name = v.name;
    if (v.name.includes("Google") || !v.localService) {
      googleSelect.appendChild(opt);
    } else {
      systemSelect.appendChild(opt);
    }
  });
  console.log("🎤 Голоси оновлено:", voices.length);
}

function reset() {
  synth.cancel();
  speechHighlight.clear();
  stopBtn.classList.remove("speaking");
  speakBtn.disabled = false;
}

googleSelect.onchange = () => {
  googleSelect.classList.add("active-select");
  systemSelect.classList.remove("active-select");
  lastUsedSelect = googleSelect;
};

systemSelect.onchange = () => {
  systemSelect.classList.add("active-select");
  googleSelect.classList.remove("active-select");
  lastUsedSelect = systemSelect;
};

genBtn.onclick = gen;
stopBtn.onclick = reset;

if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = loadVoices;

loadVoices();
gen();

inputForm.onsubmit = (e) => {
  e.preventDefault();
  const text = inputDiv.innerText.trim();
  if (!text) return;

  reset();

  const ut = new SpeechSynthesisUtterance(text);
  const selName = lastUsedSelect.selectedOptions[0]?.dataset.name;
  ut.voice = voices.find((v) => v.name === selName);

  console.log("▶️ Старт:", ut.voice?.name);

  ut.onboundary = (event) => {
    if (event.name === "word") {
      console.log("📍 Слово:", event.charIndex);
      const range = findRange(inputDiv, event.charIndex, event.charLength);
      if (range) {
        speechHighlight.clear();
        speechHighlight.add(range);
      }
    }
  };

  ut.onstart = () => stopBtn.classList.add("speaking");
  ut.onend = reset;
  ut.onerror = reset;

  synth.speak(ut);
};
```

для озвучки вибираєш саме системний перший голос-операційної системи, хайлайт працює лише з системним голосом
