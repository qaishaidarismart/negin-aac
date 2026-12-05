const symbols = [

  {
    id: "water",
    title: "آب",
    category: "نوشیدنی",
    emoji: "💧"
  },

  {
    id: "milk",
    title: "شیر",
    category: "نوشیدنی",
    emoji: "🥛"
  },

  {
    id: "tea",
    title: "چای",
    category: "نوشیدنی",
    emoji: "🍵"
  },

  {
    id: "juice",
    title: "آبمیوه",
    category: "نوشیدنی",
    emoji: "🧃"
  },

  {
    id: "food",
    title: "غذا",
    category: "غذا",
    emoji: "🍲"
  },

  {
    id: "bread",
    title: "نان",
    category: "غذا",
    emoji: "🍞"
  },

  {
    id: "rice",
    title: "برنج",
    category: "غذا",
    emoji: "🍚"
  },

  {
    id: "apple",
    title: "سیب",
    category: "غذا",
    emoji: "🍎"
  },

  {
    id: "mother",
    title: "مادر",
    category: "افراد",
    emoji: "👩"
  },

  {
    id: "father",
    title: "پدر",
    category: "افراد",
    emoji: "👨"
  },

  {
    id: "brother",
    title: "برادر",
    category: "افراد",
    emoji: "👦"
  },

  {
    id: "sister",
    title: "خواهر",
    category: "افراد",
    emoji: "👧"
  },

  {
    id: "teacher",
    title: "معلم",
    category: "افراد",
    emoji: "👩‍🏫"
  },

  {
    id: "toilet",
    title: "تشناب",
    category: "نیازها",
    emoji: "🚻"
  },

  {
    id: "sleep",
    title: "خواب",
    category: "نیازها",
    emoji: "😴"
  },

  {
    id: "help",
    title: "کمک",
    category: "نیازها",
    emoji: "🆘"
  },

  {
    id: "yes",
    title: "بلی",
    category: "نیازها",
    emoji: "✅"
  },

  {
    id: "no",
    title: "نخیر",
    category: "نیازها",
    emoji: "❌"
  },

  {
    id: "happy",
    title: "خوشحال",
    category: "احساسات",
    emoji: "😊"
  },

  {
    id: "sad",
    title: "غمگین",
    category: "احساسات",
    emoji: "😢"
  },

  {
    id: "angry",
    title: "عصبانی",
    category: "احساسات",
    emoji: "😡"
  },

  {
    id: "afraid",
    title: "ترسیده",
    category: "احساسات",
    emoji: "😨"
  },

  {
    id: "pain",
    title: "درد",
    category: "سلامت",
    emoji: "🤕"
  },

  {
    id: "doctor",
    title: "دکتر",
    category: "سلامت",
    emoji: "👨‍⚕️"
  },

  {
    id: "medicine",
    title: "دوا",
    category: "سلامت",
    emoji: "💊"
  },

  {
    id: "hospital",
    title: "شفاخانه",
    category: "سلامت",
    emoji: "🏥"
  },

  {
    id: "home",
    title: "خانه",
    category: "مکان‌ها",
    emoji: "🏠"
  },

  {
    id: "school",
    title: "مکتب",
    category: "مکان‌ها",
    emoji: "🏫"
  },

  {
    id: "park",
    title: "پارک",
    category: "مکان‌ها",
    emoji: "🌳"
  }

];


let sentence = [];

let currentCategory = "همه";


function loadList(key) {

  try {

    return JSON.parse(
      localStorage.getItem(key) || "[]"
    );

  } catch {

    return [];

  }

}


function saveList(key, value) {

  localStorage.setItem(
    key,
    JSON.stringify(value)
  );

}


let favorites =
  loadList("neginFavorites");


let recent =
  loadList("neginRecent");


/* نمایش کلمات */

function renderSymbols(list = symbols) {

  const grid =
    document.getElementById("aacGrid");

  grid.innerHTML = "";


  if (list.length === 0) {

    grid.innerHTML =
      '<div class="empty">کلمه‌ای پیدا نشد.</div>';

    return;

  }


  list.forEach(symbol => {

    const button =
      document.createElement("button");

    button.className = "symbol";

    button.type = "button";

    button.setAttribute(
      "aria-label",
      symbol.title
    );


    button.innerHTML = `

      <span
        class="symbol-emoji"
        aria-hidden="true"
      >
        ${symbol.emoji}
      </span>

      <span>
        ${symbol.title}
      </span>

    `;


    button.onclick = () =>
      addWord(symbol);


    button.ondblclick = () =>
      toggleFavorite(symbol);


    grid.appendChild(button);

  });

}


/* افزودن کلمه */

function addWord(symbol) {

  sentence.push(symbol.title);

  updateSentence();

  speak(symbol.title);

  addRecent(symbol);

}


/* نمایش جمله */

function updateSentence() {

  const element =
    document.getElementById("sentence");


  element.textContent =
    sentence.length
      ? sentence.join(" ")
      : "جمله خود را بسازید";

}


/* تبدیل متن به صدا — اول پلاگین بومی اندروید (TTS)، بعد صدای مرورگر */

function speak(text) {
  
    if (window.TTS && typeof window.TTS.speak === "function") {
      
          window.TTS.speak(
            {
                      text: text,
                      locale: "fa-IR",
                      rate: 0.75
            },
                  function () {},
                  function () {
                            speakWeb(text);
                  }
                );
      
          return;
      
    }
  
    speakWeb(text);
  
}


function speakWeb(text) {
  
    if !("speechSynthesis" in window)) {
      
          if !(window.__ttsWarned) {
            
                  window.__ttsWarned = true;
            
                  alert(
                            "دستگاه شما از پخش صدا پشتیبانی نمی‌کند. لطفاً Google Text-to-Speech را نصب کنید."
                          );
            
          }
      
          return;
      
    }
  
  
  speechSynthesis.cancel();


  const utterance =
    new SpeechSynthesisUtterance(text);


  /*
    fa-IR برای فارسی است.
    صدای دری بسته به موتور TTS
    نصب‌شده روی دستگاه متفاوت است.
  */

  utterance.lang = "fa-IR";

  utterance.rate = 0.75;

  utterance.pitch = 1;


  speechSynthesis.speak(
    utterance
  );

}


/* پخش جمله */

function speakSentence() {

  if (sentence.length) {

    speak(
      sentence.join(" ")
    );

  }

}


/* پاک کردن جمله */

function clearSentence() {

  sentence = [];

  updateSentence();

}


/* فیلتر دسته‌بندی */

function filterCategory(category) {

  currentCategory = category;

  searchSymbols();

}


/* جستجو */

function searchSymbols() {

  const input =
    document.getElementById(
      "searchInput"
    );


  const query =
    input.value
      .trim()
      .toLowerCase();


  let list =
    currentCategory === "همه"
      ? symbols
      : symbols.filter(
          symbol =>
            symbol.category ===
            currentCategory
        );


  if (query) {

    list =
      list.filter(
        symbol =>
          symbol.title
            .toLowerCase()
            .includes(query)
      );

  }


  renderSymbols(list);

}


/* علاقه‌مندی */

function toggleFavorite(symbol) {

  const exists =
    favorites.some(
      item =>
        item.id === symbol.id
    );


  if (exists) {

    favorites =
      favorites.filter(
        item =>
          item.id !== symbol.id
      );

  } else {

    favorites = [
      ...favorites,
      symbol
    ];

  }


  saveList(
    "neginFavorites",
    favorites
  );

}


/* اخیر */

function addRecent(symbol) {

  recent =
    recent.filter(
      item =>
        item.id !== symbol.id
    );


  recent.unshift(symbol);


  recent =
    recent.slice(0, 10);


  saveList(
    "neginRecent",
    recent
  );

}


/* نمایش علاقه‌مندی */

function showFavorites() {

  if (!favorites.length) {

    alert(
      "هنوز کلمه‌ای به علاقه‌مندی‌ها اضافه نشده است. برای افزودن، روی یک کلمه دوبار لمس کنید."
    );

    return;

  }


  currentCategory = "همه";

  renderSymbols(favorites);

}


/* نمایش اخیر */

function showRecent() {

  if (!recent.length) {

    alert(
      "هنوز کلمه‌ای استفاده نشده است."
    );

    return;

  }


  currentCategory = "همه";

  renderSymbols(recent);

}


/* کمک فوری */

function showEmergency() {

  sentence = [
    "کمک",
    "لطفاً",
    "من به کمک نیاز دارم"
  ];


  updateSentence();


  speak(
    "کمک لطفاً من به کمک نیاز دارم"
  );

}


/* وضعیت اینترنت */

function updateConnection() {

  const element =
    document.getElementById(
      "connectionStatus"
    );


  element.textContent =
    navigator.onLine
      ? "🟢 آنلاین"
      : "🟠 حالت آفلاین";

}


window.addEventListener(
  "online",
  updateConnection
);


window.addEventListener(
  "offline",
  updateConnection
);


/* Service Worker */

if ("serviceWorker" in navigator) {

  window.addEventListener(
    "load",
    () => {

      navigator.serviceWorker
        .register("sw.js")
        .catch(
          error =>
            console.log(
              "Service Worker:",
              error
            )
        );

    }
  );

}


/* شروع برنامه */

renderSymbols();

updateConnection();
