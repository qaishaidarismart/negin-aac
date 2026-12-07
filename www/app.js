/* نگین AAC v2.3.0
   ۲۲ بخش، ۱۳۲ آیتم — دکمه‌های بزرگ شیشه‌ای، جریان دوضربه‌ای،
   آموزش املا با انیمیشن، جستجو، ورود با شماره تماس (واتساپ رایگان / پیامک)،
   رمز ادمین و صفحهٔ مدیریت کامل. همهٔ متن‌ها دری.
   داده‌ها از items.js (پیش‌فرض) + localStorage (تغییرهای ادمین).
   صدای ضبط‌شدهٔ داخلی: همهٔ متن‌های ثابت (بخش، آیتم، راهنما، حروف، خوش‌آمد)
   با فایل صوتی فارسی (www/audio/) پخش می‌شوند؛ TTS بومی فقط برای متن‌های تازهٔ ادمین است.
   همگام‌سازی ابری با Firebase Firestore (طرح رایگان): تغییرهای ادمین
   به همهٔ موبایل‌ها می‌رسد؛ هنگام باز شدن اپ، اگر محتوای تازه باشد،
   پیام به‌روزرسانی نشان داده می‌شود. آفلاین هم با دادهٔ محلی کار می‌کند. */


/* ================= داده ================= */

const LS_DATA = "negin2.data";
const LS_VERIFIED = "negin2.verified";
const LS_PHONE = "negin2.phone";
const LS_OTP = "negin2.otp";
const LS_OTP_PHONE = "negin2.otpPhone";
const LS_PIN = "negin2.adminPin";
const LS_PIN_SETUP = "negin2.pinSetup";
const LS_PIN_DEFAULT = "negin2.pinDefault";

const DEFAULT_PIN = "123456";


/* ================= همگام‌سازی ابری — Firebase Firestore (طرح رایگان) ================= */

/* پروژه: Negin Bayat (extended-poetry-460817-j3) — طرح Spark رایگان.
   کلید apiKey در تنظیمات وب Firebase عمومی است؛ امنیت از راه قوانین
   Firestore (فقط کاربران واردشده) + رمز ادمین در خود اپ تامین می‌شود. */

const LS_CONTENT_VER = "negin2.contentVersion";
const LS_PENDING_SYNC = "negin2.pendingSync";
const LS_DISMISSED_VER = "negin2.dismissedVersion";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBPxMxrXFnhE2D48Zv6tFgLyWeJyUmmqKk",
  authDomain: "extended-poetry-460817-j3.firebaseapp.com",
  projectId: "extended-poetry-460817-j3",
  storageBucket: "extended-poetry-460817-j3.firebasestorage.app",
  messagingSenderId: "379769641738",
  appId: "1:379769641738:web:741db7e1319670c30df8f3"
};

const CLOUD_COLLECTION = "app";
const CLOUD_DOC = "content";


function cloneDefaults() {

  return JSON.parse(
    JSON.stringify(
      NEGN_DEFAULTS.categories
    )
  );

}


function loadData() {

  try {

    const raw =
      localStorage.getItem(LS_DATA);

    if (!raw) {

      return cloneDefaults();

    }


    const parsed =
      JSON.parse(raw);


    if (
      !Array.isArray(parsed) ||
      !parsed.length
    ) {

      return cloneDefaults();

    }


    const ok =
      parsed.every(
        cat =>
          cat &&
          typeof cat.name === "string" &&
          Array.isArray(cat.items)
      );


    return ok
      ? parsed
      : cloneDefaults();

  } catch (e) {

    return cloneDefaults();

  }

}


function saveDataLocal() {

  localStorage.setItem(
    LS_DATA,
    JSON.stringify(store.categories)
  );

}


/* ذخیرهٔ محلی + فرستادن به ابر (ادمین) */

function saveData() {

  saveDataLocal();

  pushContentToCloud();

}


let store = {

  categories: loadData()

};


let cloudReady = false;

let cloudBusy = false;

let pendingRemoteData = null;


function getLocalVersion() {

  const v =
    parseInt(
      localStorage.getItem(LS_CONTENT_VER) || "0",
      10
    );

  return isNaN(v) ? 0 : v;

}


function setLocalVersion(v) {

  localStorage.setItem(
    LS_CONTENT_VER,
    String(v)
  );

}


function withTimeout(promise, ms) {

  return Promise.race([

    promise,

    new Promise(function (resolve, reject) {

      setTimeout(
        function () {

          reject(new Error("timeout"));

        },
        ms
      );

    })

  ]);

}


function initCloud() {

  return new Promise(function (resolve) {

    if (typeof firebase === "undefined") {

      resolve(false);

      return;

    }


    let done = false;


    function finish(ok) {

      if (!done) {

        done = true;

        resolve(ok);

      }

    }


    try {

      if (!firebase.apps.length) {

        firebase.initializeApp(FIREBASE_CONFIG);

      }


      if (cloudReady) {

        finish(true);

        return;

      }


      firebase.auth()
        .signInAnonymously()
        .then(function () {

          cloudReady = true;

          finish(true);

        })
        .catch(function () {

          finish(false);

        });


      setTimeout(
        function () {

          finish(cloudReady);

        },
        8000
      );

    } catch (e) {

      finish(false);

    }

  });

}


function cloudAvailable() {

  return (
    typeof firebase !== "undefined" &&
    firebase.apps &&
    firebase.apps.length > 0 &&
    cloudReady
  );

}


/* فرستادن فهرست فعلی به ابر (فقط ادمین، هنگام ذخیره) */

function pushContentToCloud() {

  if (!cloudAvailable() || cloudBusy) {

    localStorage.setItem(LS_PENDING_SYNC, "1");

    return;

  }


  cloudBusy = true;

  const version = Date.now();


  firebase.firestore()
    .collection(CLOUD_COLLECTION)
    .doc(CLOUD_DOC)
    .set({

      version: version,

      updatedAt: new Date().toISOString(),

      categories: store.categories

    })
    .then(function () {

      cloudBusy = false;

      setLocalVersion(version);

      localStorage.removeItem(LS_PENDING_SYNC);

    })
    .catch(function () {

      cloudBusy = false;

      localStorage.setItem(LS_PENDING_SYNC, "1");

    });

}


function validCategories(data) {

  return (
    data &&
    Array.isArray(data.categories) &&
    data.categories.length > 0 &&
    data.categories.every(
      function (cat) {

        return (
          cat &&
          typeof cat.name === "string" &&
          Array.isArray(cat.items)
        );

      }
    )
  );

}


/* جایگزینی فهرست محلی با فهرست ابری (بدون فرستادن دوباره) */

function applyRemoteContent(data) {

  if (!validCategories(data)) {

    return;

  }


  store.categories =
    JSON.parse(JSON.stringify(data.categories));

  saveDataLocal();

  setLocalVersion(data.version || Date.now());

  armedCategoryId = null;

  renderCategories();

  onSearchInput();

}


function showUpdatePrompt(data) {

  pendingRemoteData = data;

  const ov = $("updateOverlay");

  if (ov) {

    ov.hidden = false;

  }

}


function dismissUpdatePrompt() {

  if (
    pendingRemoteData &&
    pendingRemoteData.version
  ) {

    localStorage.setItem(
      LS_DISMISSED_VER,
      String(pendingRemoteData.version)
    );

  }


  pendingRemoteData = null;

  const ov = $("updateOverlay");

  if (ov) {

    ov.hidden = true;

  }

}


function applyCloudUpdate() {

  if (pendingRemoteData) {

    applyRemoteContent(pendingRemoteData);

    pendingRemoteData = null;

  }


  const ov = $("updateOverlay");

  if (ov) {

    ov.hidden = true;

  }

}


/* بررسی به‌روزرسانی هنگام باز شدن اپ (و برگشت به خانه) */

async function syncOnBoot() {

  if (!navigator.onLine) {

    return;

  }


  if (window.__syncPrompted) {

    return;

  }


  const ok = await initCloud();

  if (!ok) {

    return;

  }


  try {

    if (
      localStorage.getItem(LS_PENDING_SYNC) === "1"
    ) {

      pushContentToCloud();

    }


    const doc = await withTimeout(

      firebase.firestore()
        .collection(CLOUD_COLLECTION)
        .doc(CLOUD_DOC)
        .get(),

      8000

    );


    if (!doc.exists) {

      /* هنوز سندی در ابر نیست: فهرست فعلی را بفرست */

      pushContentToCloud();

      return;

    }


    const data = doc.data();

    const remoteVersion =
      data && data.version ? data.version : 0;

    const localVersion = getLocalVersion();


    if (localVersion === 0) {

      const raw = localStorage.getItem(LS_DATA);

      if (raw) {

        /* این موبایل پیش از این تغییرهای ادمین دارد: همان را به ابر بفرست */

        pushContentToCloud();

      } else {

        /* اولین اجرا روی این موبایل: نسخهٔ ابری را بی‌صدا بپذیر */

        applyRemoteContent(data);

      }

      return;

    }


    const dismissed =
      localStorage.getItem(LS_DISMISSED_VER) || "";

    if (
      remoteVersion > localVersion &&
      String(remoteVersion) !== dismissed
    ) {

      window.__syncPrompted = true;

      showUpdatePrompt(data);

    }

  } catch (e) {

    /* آفلاین یا خطا — بی‌صدا با دادهٔ محلی ادامه بده */

  }

}


function findCategory(catId) {

  return store.categories.find(
    cat => cat.id === catId
  ) || null;

}


function findItem(catId, itemId) {

  const cat = findCategory(catId);

  if (!cat) {

    return null;

  }


  return cat.items.find(
    item => item.id === itemId
  ) || null;

}


function countItems() {

  return store.categories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

}


/* ================= ابزارهای کوچک ================= */

function $(id) {

  return document.getElementById(id);

}


function escapeHtml(text) {

  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

}


/* عددهای دری/عربی ← لاتین */

function normalizeDigits(text) {

  return String(text)
    .replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

}


/* عددهای لاتین ← دری (برای متن پیامک/واتساپ) */

function toDariDigits(text) {

  const dari = "۰۱۲۳۴۵۶۷۸۹";

  return String(text)
    .replace(/[0-9]/g, d => dari[Number(d)]);

}


/* یکسان‌سازی متن برای جستجو: عدد، ی/ک عربی، نیم‌فاصله */

function normText(text) {

  return normalizeDigits(String(text))
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/‌/g, "")
    .replace(/\s+/g, " ")
    .trim();

}


function newId(prefix) {

  return prefix +
    Date.now().toString(36) +
    Math.floor(Math.random() * 1000);

}


/* حروف املا: فاصله و نیم‌فاصله حذف می‌شوند */

function spellingLetters(name) {

  return [...String(name)].filter(
    ch =>
      ch !== " " &&
      ch !== "‌" &&
      ch !== "‍"
  );

}


/* ================= صدا — اول پلاگین بومی، بعد مرورگر (مثل v1.0.1) ================= */

/* باز کردن لینک بیرونی در برنامهٔ مربوطه (واتساپ، پیامک، پلی‌استور) */
function openExternal(url) {

  try {

    if (
      window.cordova &&
      cordova.InAppBrowser &&
      cordova.InAppBrowser.open
    ) {

      cordova.InAppBrowser.open(url, "_system");

      return;

    }

  } catch (e) {}


  try {

    window.open(url, "_system");

    return;

  } catch (e) {}


  window.location.href = url;

}


/* راهنمای نصب صدای فارسی — یک بار در هر بار باز شدن اپ نشان داده می‌شود */
function showVoiceHelp() {

  if (window.__voiceHelpShown) {

    return;

  }

  window.__voiceHelpShown = true;

  var bar = $("voiceHelpBar");

  if (bar) {

    bar.hidden = false;

  }

}


function hideVoiceHelp() {

  var bar = $("voiceHelpBar");

  if (bar) {

    bar.hidden = true;

  }

}


/* پخش با پلاگین بومی: fa-IR ← fa ← بدون زبان (صدای پیش‌فرض دستگاه) */
function speakNative(text, onOk, onFail) {

  if (
    !window.TTS ||
    typeof window.TTS.speak !== "function"
  ) {

    onFail();

    return;

  }


  var locales = ["fa-IR", "fa", null];

  var i = 0;


  function attempt() {

    if (i >= locales.length) {

      onFail();

      return;

    }


    var opts = {
      text: text,
      rate: 0.75
    };

    if (locales[i]) {

      opts.locale = locales[i];

    }

    i++;

    window.TTS.speak(opts, onOk, attempt);

  }


  attempt();

}


/* صدای ضبط‌شدهٔ داخلی (v2.3.0): اگر برای این متن فایل صوتی داریم، اول آن را پخش کن.
   برمی‌گرداند Promise<boolean>: true یعنی فایل پخش شد، false یعنی نقشه/فایل نیست یا پخش نشد —
   در آن صورت زنجیرهٔ TTS بومی مثل قبل استفاده می‌شود. */

var __audioEl = null;


function playMappedAudio(text) {

  try {

    if (
      typeof NEGN_AUDIO_MAP === "undefined" ||
      !NEGN_AUDIO_MAP
    ) {

      return Promise.resolve(false);

    }


    var file = NEGN_AUDIO_MAP[text];

    if (!file) {

      return Promise.resolve(false);

    }


    return new Promise(function (resolve) {

      try {

        if (__audioEl) {

          __audioEl.pause();

          __audioEl = null;

        }

      } catch (e) {}


      var a;

      try {

        a = new Audio(file);

      } catch (e) {

        resolve(false);

        return;

      }


      var done = false;

      function fin(ok) {

        if (!done) {

          done = true;

          resolve(ok);

        }

      }


      a.onended = function () {

        fin(true);

      };

      a.onerror = function () {

        fin(false);

      };


      try {

        var p = a.play();

        if (p && typeof p.catch === "function") {

          p.catch(function () {

            fin(false);

          });

        }

      } catch (e) {

        fin(false);

        return;

      }


      __audioEl = a;

    });

  } catch (e) {

    return Promise.resolve(false);

  }

}


function speak(text) {

  playMappedAudio(text).then(function (ok) {

    if (ok) {

      return;

    }


    speakNative(
      text,
      function () {},
      function () {

        speakWeb(text);

      }
    );

  });

}

function speakWeb(text) {

  if (!("speechSynthesis" in window)) {

    showVoiceHelp();

    return;

  }


  speechSynthesis.cancel();


  const utterance =
    new SpeechSynthesisUtterance(text);

  utterance.lang = "fa-IR";

  utterance.rate = 0.75;

  utterance.pitch = 1;

  speechSynthesis.speak(utterance);

}


/* آزمایش صدا از صفحهٔ «درباره» */
function testVoice() {

  var msg = $("voiceTestMsg");

  if (msg) {

    msg.textContent = "🔊 در حال پخش…";

    msg.hidden = false;

  }


  var greeting =
    "سلام! من نگین هستم. هر کودک، یک صدا.";


  playMappedAudio(greeting).then(function (ok) {

    if (ok) {

      if (msg) {

        msg.textContent = "✅ صدا پخش شد.";

      }

      return;

    }


    speakNative(
      greeting,
      function () {

        if (msg) {

          msg.textContent = "✅ صدا پخش شد.";

        }

      },
      function () {

        speakWeb(greeting);

        if (msg) {

          msg.textContent =
            "اگر صدا را نشنیدید، دکمهٔ «نصب صدای فارسی» را بزنید.";

        }

        showVoiceHelp();

      }
    );

  });

}

/* نسخهٔ promise برای زنجیرهٔ املا: هر حرف بعد از تمام شدن حرف قبل */

function speakAsync(text, maxMs) {

  maxMs = maxMs || 4000;

  return new Promise(function (resolve) {

    let done = false;

    function finish() {

      if (!done) {

        done = true;

        resolve();

      }

    }


    playMappedAudio(text).then(function (ok) {

      if (done) {

        return;

      }


      if (ok) {

        finish();

        return;

      }


      speakNative(
        text,
        finish,
        function () {

          speakWebAsync(text, maxMs)
            .then(finish);

        }
      );

    });


    setTimeout(finish, maxMs);

  });

}

function speakWebAsync(text, maxMs) {

  return new Promise(function (resolve) {

    if (!("speechSynthesis" in window)) {

      resolve();

      return;

    }


    const utterance =
      new SpeechSynthesisUtterance(text);

    utterance.lang = "fa-IR";

    utterance.rate = 0.75;


    let done = false;

    function finish() {

      if (!done) {

        done = true;

        resolve();

      }

    }


    utterance.onend = finish;

    utterance.onerror = finish;


    setTimeout(
      function () {

        try {

          speechSynthesis.cancel();

        } catch (e) {}

        finish();

      },
      maxMs || 4000
    );


    try {

      speechSynthesis.cancel();

      speechSynthesis.speak(utterance);

    } catch (e) {

      finish();

    }

  });

}


function stopSpeech() {

  try {

    if (__audioEl) {

      __audioEl.pause();

      __audioEl = null;

    }

  } catch (e) {}


  try {

    if ("speechSynthesis" in window) {

      speechSynthesis.cancel();

    }

  } catch (e) {}


  try {

    if (
      window.TTS &&
      typeof window.TTS.stop === "function"
    ) {

      window.TTS.stop();

    }

  } catch (e) {}

}

/* ================= ناوبری بین صفحه‌ها ================= */

let speechToken = 0;

let currentCategoryId = null;

let currentItem = null;

let returnTo = "home";


function showView(viewId) {

  speechToken++;

  stopSpeech();


  document
    .querySelectorAll(".view")
    .forEach(function (section) {

      section.hidden =
        section.id !== viewId;

    });


  window.scrollTo(0, 0);

}


function goHome() {

  if (!isVerified()) {

    showOtpView();

    return;

  }


  if (!isPinSetupDone()) {

    showView("view-pinsetup");

    return;

  }


  armedCategoryId = null;

  renderCategories();

  onSearchInput();

  showView("view-home");

  syncOnBoot();

}


function goBackFromItem() {

  if (returnTo === "category" && currentCategoryId) {

    openCategory(currentCategoryId);

    return;

  }


  /* از جستجو آمده بود: جستجو را نگه دار */

  goHome();

}


/* ================= صفحهٔ اصلی — بخش‌ها (دوضربه‌ای) ================= */

let armedCategoryId = null;


function renderCategories() {

  const grid = $("categoryGrid");

  grid.innerHTML = "";


  if (!store.categories.length) {

    grid.innerHTML =
      '<div class="empty">هنوز بخشی نیست. از صفحهٔ مدیریت بخش اضافه کنید.</div>';

    return;

  }


  store.categories.forEach(function (cat) {

    const button =
      document.createElement("button");

    button.type = "button";

    button.className =
      "cat-tile" +
      (armedCategoryId === cat.id
        ? " armed"
        : "");

    button.setAttribute(
      "aria-label",
      cat.name
    );


    const badge =
      armedCategoryId === cat.id
        ? '<span class="cat-hint-badge">یک بار دیگر فشار دهید</span>'
        : "";


    button.innerHTML =
      '<span class="cat-icon" aria-hidden="true">' +
        escapeHtml(cat.icon || "📁") +
      "</span>" +
      '<span class="cat-name">' +
        escapeHtml(cat.name) +
      "</span>" +
      '<span class="cat-count">' +
        cat.items.length +
        " کلمه</span>" +
      badge;


    button.onclick = function () {

      onCategoryTap(cat.id);

    };


    grid.appendChild(button);

  });

}


function onCategoryTap(catId) {

  const cat = findCategory(catId);

  if (!cat) {

    return;

  }


  /* ضربهٔ دوم روی همان بخش → باز کردن */

  if (armedCategoryId === catId) {

    armedCategoryId = null;

    openCategory(catId);

    return;

  }


  /* ضربهٔ اول → نام + راهنما را بگو و دکمه را برجسته کن */

  armedCategoryId = catId;

  renderCategories();

  speak(
    cat.name +
    ". " +
    (cat.hint ||
      "برای " + cat.name + " یک بار دیگر فشار دهید")
  );

}


/* ================= صفحهٔ بخش ================= */

function openCategory(catId) {

  const cat = findCategory(catId);

  if (!cat) {

    goHome();

    return;

  }


  currentCategoryId = catId;

  armedCategoryId = null;


  $("categoryTitle").textContent =
    (cat.icon || "📁") + " " + cat.name;

  $("categoryHint").textContent =
    cat.items.length + " کلمه — روی یک کلمه فشار دهید";


  const grid = $("itemGrid");

  grid.innerHTML = "";


  if (!cat.items.length) {

    grid.innerHTML =
      '<div class="empty">در این بخش هنوز کلمه‌ای نیست.</div>';

  }


  cat.items.forEach(function (item) {

    grid.appendChild(
      buildItemTile(cat, item, null)
    );

  });


  showView("view-category");

}


/* ================= دکمهٔ آیتم (عکس / رنگ / عدد + حرف اول اگر عکس نبود) ================= */

function mediaHTML(item, big) {

  const first =
    escapeHtml(
      String(item.name || "?")
        .trim()
        .charAt(0)
    );


  if (item.color) {

    return (
      '<div class="' +
      (big ? "media-color" : "tile-color") +
      '" style="background:' +
      escapeHtml(item.color) +
      '"></div>'
    );

  }


  if (item.numeral) {

    return (
      '<div class="' +
      (big ? "media-numeral" : "tile-numeral") +
      '">' +
      escapeHtml(item.numeral) +
      "</div>"
    );

  }


  if (item.img) {

    return (
      '<span class="' +
      (big ? "media-letter" : "tile-letter") +
      '" aria-hidden="true">' +
      first +
      "</span>" +
      '<img src="' +
      escapeHtml(item.img) +
      '" alt="' +
      escapeHtml(item.name) +
      '" onerror="this.remove()">'
    );

  }


  return (
    '<span class="' +
    (big ? "media-letter" : "tile-letter") +
    '" aria-hidden="true">' +
    first +
    "</span>"
  );

}


function buildItemTile(cat, item, showCatName) {

  const button =
    document.createElement("button");

  button.type = "button";

  button.className = "item-tile";

  button.setAttribute(
    "aria-label",
    item.name
  );


  button.innerHTML =
    '<span class="tile-media">' +
      mediaHTML(item, false) +
    "</span>" +
    '<span class="tile-name">' +
      escapeHtml(item.name) +
    "</span>" +
    (showCatName
      ? '<span class="tile-cat">' +
        escapeHtml(cat.name) +
        "</span>"
      : "");


  button.onclick = function () {

    openItem(cat.id, item.id, showCatName ? "search" : "category");

  };


  return button;

}


/* ================= صفحهٔ آیتم + املا ================= */

function openItem(catId, itemId, from) {

  const cat = findCategory(catId);

  const item = findItem(catId, itemId);


  if (!cat || !item) {

    goHome();

    return;

  }


  currentCategoryId = catId;

  currentItem = item;

  returnTo = from || "category";


  $("itemMedia").innerHTML =
    mediaHTML(item, true);

  $("itemName").textContent = item.name;

  $("itemCategory").textContent =
    "بخش: " + cat.name;


  $("spellLetters").innerHTML = "";

  $("spellLetters").classList.remove("joined");

  $("spellWord").textContent = "";

  $("spellWord").classList.remove("pop");


  showView("view-item");


  playItem();

}


function replayItem() {

  if (currentItem) {

    playItem();

  }

}


async function playItem() {

  const item = currentItem;

  if (!item) {

    return;

  }


  const token = ++speechToken;


  /* اول نام کامل را بگو */

  await speakAsync(item.name, 5000);

  if (token !== speechToken) {

    return;

  }


  /* بعد حروف جداجدا، هر حرف با انیمیشن و تلفظ */

  const letters =
    spellingLetters(item.name);

  const box = $("spellLetters");

  box.innerHTML = "";

  box.classList.remove("joined");

  $("spellWord").textContent = "";


  for (let i = 0; i < letters.length; i++) {

    if (token !== speechToken) {

      return;

    }


    const span =
      document.createElement("span");

    span.className = "spell-letter";

    span.textContent = letters[i];

    box.appendChild(span);


    await speakAsync(letters[i], 2500);


    /* مکث کوتاه میان حرف‌ها تا هر حرف جداگانه و واضح شنیده شود */

    await new Promise(function (resolve) {

      setTimeout(resolve, 400);

    });

  }


  if (token !== speechToken) {

    return;

  }


  /* بعد حروف با انیمیشن یکجا می‌شوند */

  box.classList.add("joined");


  await new Promise(function (resolve) {

    setTimeout(resolve, 700);

  });


  if (token !== speechToken) {

    return;

  }


  /* و کلمهٔ کامل گفته می‌شود */

  const wordEl = $("spellWord");

  wordEl.textContent = item.name;

  wordEl.classList.remove("pop");

  void wordEl.offsetWidth;

  wordEl.classList.add("pop");


  await speakAsync(item.name, 5000);

}


/* ================= جستجو ================= */

function onSearchInput() {

  const input = $("searchInput");

  const query = normText(input.value);


  const resultsBox = $("searchResults");

  const grid = $("categoryGrid");


  if (!query) {

    resultsBox.hidden = true;

    resultsBox.innerHTML = "";

    grid.hidden = false;

    return;

  }


  const results = [];


  store.categories.forEach(function (cat) {

    cat.items.forEach(function (item) {

      if (normText(item.name).includes(query)) {

        results.push({
          cat: cat,
          item: item
        });

      }

    });

  });


  grid.hidden = true;

  resultsBox.hidden = false;

  resultsBox.innerHTML = "";


  if (!results.length) {

    resultsBox.innerHTML =
      '<div class="empty">چیزی پیدا نشد.</div>';

    return;

  }


  results.forEach(function (hit) {

    resultsBox.appendChild(
      buildItemTile(hit.cat, hit.item, true)
    );

  });

}


/* ================= ورود با شماره تماس (OTP) ================= */

function isVerified() {

  return (
    localStorage.getItem(LS_VERIFIED) === "1"
  );

}


function isPinSetupDone() {

  return (
    localStorage.getItem(LS_PIN_SETUP) === "1"
  );

}


function getAdminPin() {

  return (
    localStorage.getItem(LS_PIN) ||
    DEFAULT_PIN
  );

}


function isPinDefault() {

  return (
    localStorage.getItem(LS_PIN_DEFAULT) === "1" ||
    !localStorage.getItem(LS_PIN)
  );

}


function showOtpView() {

  $("otpStepPhone").hidden = false;

  $("otpStepCode").hidden = true;

  $("otpAdminBox").hidden = true;

  $("otpError").hidden = true;

  showView("view-otp");

}


function cleanPhone(raw) {

  return normalizeDigits(String(raw || ""))
    .replace(/[^0-9+]/g, "")
    .trim();

}


/* شماره برای واتساپ: قالب بین‌المللی بدون + (مثال: 0799… ← 93799…) */

function waNumber(phone) {

  let digits =
    cleanPhone(phone).replace(/^\+/, "");


  if (digits.startsWith("00")) {

    digits = digits.slice(2);

  }


  if (digits.startsWith("0")) {

    digits = "93" + digits.slice(1);

  }


  if (
    digits.length === 9 &&
    digits.startsWith("7")
  ) {

    digits = "93" + digits;

  }


  return digits;

}


function generateOtpCode() {

  return String(
    Math.floor(100000 + Math.random() * 900000)
  );

}


function otpMessageText(code) {

  return (
    "کد ورود به اپلیکیشن نگین: " +
    toDariDigits(code)
  );

}


function buildOtpLinks(phone, code) {

  const text = otpMessageText(code);


  $("waLink").href =
    "https://wa.me/" +
    waNumber(phone) +
    "?text=" +
    encodeURIComponent(text);


  $("smsLink").href =
    "sms:" +
    cleanPhone(phone) +
    "?body=" +
    encodeURIComponent(text);


  /* باز کردن واتساپ/پیامک در برنامهٔ خودش، نه داخل اپ */

  $("waLink").onclick = function (e) {

    if (e) {

      e.preventDefault();

    }

    openExternal($("waLink").href);

    return false;

  };


  $("smsLink").onclick = function (e) {

    if (e) {

      e.preventDefault();

    }

    openExternal($("smsLink").href);

    return false;

  };

}


function sendOtpCode() {

  const phone = cleanPhone($("phoneInput").value);


  if (phone.replace(/[^0-9]/g, "").length < 9) {

    alert("لطفاً شمارهٔ تماس درست وارد کنید.");

    return;

  }


  const code = generateOtpCode();


  localStorage.setItem(LS_OTP, code);

  localStorage.setItem(LS_OTP_PHONE, phone);


  $("otpPhoneShown").textContent = phone;

  $("otpInput").value = "";

  $("otpError").hidden = true;

  $("otpAdminBox").hidden = true;


  buildOtpLinks(phone, code);

  $("otpCodeShown").textContent = toDariDigits(code);


  $("otpStepPhone").hidden = true;

  $("otpStepCode").hidden = false;

}


function resendOtpCode() {

  const phone =
    localStorage.getItem(LS_OTP_PHONE) || "";

  const code = generateOtpCode();


  localStorage.setItem(LS_OTP, code);


  $("otpInput").value = "";

  $("otpError").hidden = true;


  buildOtpLinks(phone, code);

  $("otpCodeShown").textContent = toDariDigits(code);

}


function copyOtpCode() {

  const code =
    localStorage.getItem(LS_OTP) || "";

  if (!code) {

    return;

  }


  const btn = $("copyOtpButton");


  function done() {

    if (btn) {

      btn.textContent = "✅ کاپی شد";

      setTimeout(
        function () {

          btn.textContent = "📋 کاپی کد";

        },
        2000
      );

    }

  }


  if (
    navigator.clipboard &&
    navigator.clipboard.writeText
  ) {

    navigator.clipboard
      .writeText(code)
      .then(done, function () {

        fallbackCopy(code);

        done();

      });

  } else {

    fallbackCopy(code);

    done();

  }

}


function fallbackCopy(text) {

  try {

    const ta =
      document.createElement("textarea");

    ta.value = text;

    ta.style.position = "fixed";

    ta.style.opacity = "0";

    document.body.appendChild(ta);

    ta.select();

    document.execCommand("copy");

    document.body.removeChild(ta);

  } catch (e) {}

}


function changeOtpPhone() {

  $("otpStepCode").hidden = true;

  $("otpStepPhone").hidden = false;

  $("phoneInput").value =
    localStorage.getItem(LS_OTP_PHONE) || "";

}


function verifyOtpCode() {

  const entered =
    normalizeDigits($("otpInput").value).trim();

  const real =
    localStorage.getItem(LS_OTP) || "";

  const errorEl = $("otpError");


  if (!entered || entered !== real) {

    errorEl.textContent =
      "کد درست نیست. لطفاً دوباره کوشش کنید یا «ارسال دوباره» را بزنید.";

    errorEl.hidden = false;

    return;

  }


  finishVerification(
    localStorage.getItem(LS_OTP_PHONE) || ""
  );

}


function openOtpAdminFallback() {

  $("otpAdminBox").hidden = false;

}


function verifyOtpAdmin() {

  const entered = $("otpAdminPin").value.trim();

  const errorEl = $("otpError");


  if (entered !== getAdminPin()) {

    errorEl.textContent =
      "رمز ادمین درست نیست.";

    errorEl.hidden = false;

    return;

  }


  finishVerification(
    localStorage.getItem(LS_OTP_PHONE) ||
    localStorage.getItem(LS_PHONE) ||
    ""
  );

}


function finishVerification(phone) {

  localStorage.setItem(LS_VERIFIED, "1");


  if (phone) {

    localStorage.setItem(LS_PHONE, phone);

  }


  localStorage.removeItem(LS_OTP);

  localStorage.removeItem(LS_OTP_PHONE);


  if (isPinSetupDone()) {

    goHome();

  } else {

    showView("view-pinsetup");

  }

}


/* ================= تعیین رمز ادمین (اولین اجرا) ================= */

function saveAdminPinSetup() {

  const pin = $("pinNew").value.trim();

  const confirm = $("pinConfirm").value.trim();

  const errorEl = $("pinSetupError");


  if (!/^[0-9]{6}$/.test(pin)) {

    errorEl.textContent =
      "رمز باید دقیقاً ۶ رقم باشد.";

    errorEl.hidden = false;

    return;

  }


  if (pin !== confirm) {

    errorEl.textContent =
      "دو رمز یکی نیستند. دوباره بنویسید.";

    errorEl.hidden = false;

    return;

  }


  localStorage.setItem(LS_PIN, pin);

  localStorage.setItem(LS_PIN_SETUP, "1");

  localStorage.setItem(LS_PIN_DEFAULT, "0");


  goHome();

}


function skipAdminPinSetup() {

  localStorage.setItem(LS_PIN, DEFAULT_PIN);

  localStorage.setItem(LS_PIN_SETUP, "1");

  localStorage.setItem(LS_PIN_DEFAULT, "1");


  goHome();

}


/* ================= ورود به مدیریت ================= */

function openAdminPin() {

  $("adminPinInput").value = "";

  $("adminPinError").hidden = true;

  showView("view-adminpin");

}


function checkAdminPin() {

  const entered =
    $("adminPinInput").value.trim();

  const errorEl = $("adminPinError");


  if (entered !== getAdminPin()) {

    errorEl.textContent =
      "رمز درست نیست. دوباره کوشش کنید.";

    errorEl.hidden = false;

    return;

  }


  renderAdmin();

  showView("view-admin");

}


/* ================= صفحهٔ ادمین ================= */

let adminCategoryId = null;

let editingCategoryId = null;

let editingItemId = null;

let armedDeleteId = null;


function bundledImageOptions() {

  const seen = {};

  const list = [];


  NEGN_DEFAULTS.categories.forEach(function (cat) {

    cat.items.forEach(function (item) {

      if (item.img && !seen[item.img]) {

        seen[item.img] = true;

        list.push(item.img);

      }

    });

  });


  return list.sort();

}


function renderAdmin() {

  $("adminPhoneShown").textContent =
    localStorage.getItem(LS_PHONE) || "—";

  $("adminPhoneInput").value =
    localStorage.getItem(LS_PHONE) || "";


  $("pinDefaultWarning").hidden =
    !isPinDefault();


  $("pinChangeMsg").hidden = true;

  $("pinOld").value = "";

  $("pinChangeNew").value = "";

  $("pinChangeConfirm").value = "";


  hideCategoryForm();

  hideItemForm();

  renderAdminCategories();

  renderAdminItems();

}


function renderAdminCategories() {

  const list = $("adminCategoryList");

  list.innerHTML = "";


  store.categories.forEach(function (cat) {

    const row =
      document.createElement("div");

    row.className = "admin-row";


    row.innerHTML =
      '<span class="row-name">' +
        escapeHtml(cat.icon || "📁") +
        " " +
        escapeHtml(cat.name) +
      "</span>" +
      '<span class="row-sub">' +
        cat.items.length +
        " آیتم</span>";


    row.appendChild(
      adminButton("آیتم‌ها", function () {

        adminCategoryId = cat.id;

        hideItemForm();

        renderAdminItems();

      })
    );


    row.appendChild(
      adminButton("ویرایش", function () {

        showCategoryForm(cat.id);

      })
    );


    row.appendChild(
      deleteButton("cat:" + cat.id, function () {

        store.categories =
          store.categories.filter(
            c => c.id !== cat.id
          );

        if (adminCategoryId === cat.id) {

          adminCategoryId = null;

        }

        saveData();

        renderAdminCategories();

        renderAdminItems();

      })
    );


    list.appendChild(row);

  });

}


function renderAdminItems() {

  const card = $("adminItemsCard");

  const list = $("adminItemList");

  const cat = adminCategoryId
    ? findCategory(adminCategoryId)
    : null;


  if (!cat) {

    card.hidden = true;

    list.innerHTML = "";

    return;

  }


  card.hidden = false;

  $("adminItemsTitle").textContent =
    "آیتم‌های بخش «" + cat.name + "»";

  list.innerHTML = "";


  cat.items.forEach(function (item) {

    const row =
      document.createElement("div");

    row.className = "admin-row";


    let thumb = "";


    if (item.color) {

      thumb =
        '<span class="row-thumb" style="background:' +
        escapeHtml(item.color) +
        '"></span>';

    } else if (item.numeral) {

      thumb =
        '<span class="row-thumb-letter">' +
        escapeHtml(item.numeral) +
        "</span>";

    } else {

      thumb =
        '<span class="row-thumb-letter">' +
        escapeHtml(
          String(item.name).trim().charAt(0)
        ) +
        "</span>";

    }


    row.innerHTML =
      thumb +
      '<span class="row-name">' +
        escapeHtml(item.name) +
      "</span>";


    row.appendChild(
      adminButton("ویرایش", function () {

        showItemForm(item.id);

      })
    );


    row.appendChild(
      deleteButton("item:" + item.id, function () {

        cat.items =
          cat.items.filter(
            it => it.id !== item.id
          );

        saveData();

        renderAdminCategories();

        renderAdminItems();

      })
    );


    list.appendChild(row);

  });

}


function adminButton(label, onClick) {

  const button =
    document.createElement("button");

  button.type = "button";

  button.className = "row-button";

  button.textContent = label;

  button.onclick = onClick;

  return button;

}


/* دکمهٔ حذف دو مرحله‌ای: ضربهٔ اول آماده می‌کند، ضربهٔ دوم حذف می‌کند */

function deleteButton(key, onDelete) {

  const button =
    document.createElement("button");

  button.type = "button";

  button.className = "row-button delete";

  button.textContent = "حذف";


  button.onclick = function () {

    if (armedDeleteId !== key) {

      armedDeleteId = key;

      button.textContent = "حتماً حذف شود؟";

      button.classList.add("armed-delete");

      setTimeout(function () {

        if (armedDeleteId === key) {

          armedDeleteId = null;

          button.textContent = "حذف";

          button.classList.remove("armed-delete");

        }

      }, 4000);

      return;

    }


    armedDeleteId = null;

    onDelete();

  };


  return button;

}


/* ----- فرم بخش ----- */

function showCategoryForm(catId) {

  editingCategoryId = catId || null;

  const cat = catId
    ? findCategory(catId)
    : null;


  $("categoryFormTitle").textContent =
    cat ? "ویرایش بخش" : "افزودن بخش";

  $("catName").value = cat ? cat.name : "";

  $("catIcon").value = cat ? (cat.icon || "") : "";

  $("catColor").value = cat ? (cat.color || "#007f8b") : "#007f8b";

  $("catHint").value = cat ? (cat.hint || "") : "";


  $("adminCategoryForm").hidden = false;

}


function hideCategoryForm() {

  $("adminCategoryForm").hidden = true;

  editingCategoryId = null;

}


function saveCategoryForm() {

  const name = $("catName").value.trim();

  const icon = $("catIcon").value.trim();

  const color = $("catColor").value;

  const hint = $("catHint").value.trim();


  if (!name) {

    alert("نام بخش را بنویسید.");

    return;

  }


  const finalHint =
    hint ||
    "برای " + name + " یک بار دیگر فشار دهید";


  if (editingCategoryId) {

    const cat = findCategory(editingCategoryId);

    if (!cat) {

      return;

    }

    cat.name = name;

    cat.icon = icon || "📁";

    cat.color = color;

    cat.hint = finalHint;

  } else {

    store.categories.push({

      id: newId("cat-"),

      name: name,

      icon: icon || "📁",

      color: color,

      hint: finalHint,

      items: []

    });

  }


  saveData();

  hideCategoryForm();

  renderAdminCategories();

  renderAdminItems();

  renderCategories();

}


/* ----- فرم آیتم ----- */

function fillImageSelect(selectedValue) {

  const select = $("itemImage");

  select.innerHTML = "";


  const noneOption =
    document.createElement("option");

  noneOption.value = "__none__";

  noneOption.textContent = "بدون عکس (حرف اول نشان داده می‌شود)";

  select.appendChild(noneOption);


  bundledImageOptions().forEach(function (path) {

    const option =
      document.createElement("option");

    option.value = path;

    option.textContent = path.replace("img/", "");

    select.appendChild(option);

  });


  const urlOption =
    document.createElement("option");

  urlOption.value = "__url__";

  urlOption.textContent = "آدرس اینترنتی (در پایین بنویسید)";

  select.appendChild(urlOption);


  if (selectedValue) {

    select.value = selectedValue;

  }

}


function onItemTypeChange() {

  const type = $("itemType").value;

  $("itemPhotoFields").hidden = type !== "photo";

  $("itemColorFields").hidden = type !== "color";

  $("itemNumeralFields").hidden = type !== "numeral";

}


function showItemForm(itemId) {

  if (!adminCategoryId) {

    return;

  }


  editingItemId = itemId || null;

  const item = itemId
    ? findItem(adminCategoryId, itemId)
    : null;


  $("itemFormTitle").textContent =
    item ? "ویرایش آیتم" : "افزودن آیتم";

  $("itemName").value = item ? item.name : "";


  let type = "photo";

  if (item && item.color) {

    type = "color";

  } else if (item && item.numeral) {

    type = "numeral";

  }


  $("itemType").value = type;


  if (type === "photo") {

    let selected = "__none__";

    let url = "";


    if (item && item.img) {

      if (item.img.startsWith("http")) {

        selected = "__url__";

        url = item.img;

      } else if (
        bundledImageOptions().includes(item.img)
      ) {

        selected = item.img;

      } else {

        selected = "__url__";

        url = item.img;

      }

    }


    fillImageSelect(selected);

    $("itemImageUrl").value = url;

  } else {

    fillImageSelect("__none__");

    $("itemImageUrl").value = "";

  }


  $("itemColor").value =
    item && item.color ? item.color : "#e53935";

  $("itemNumeral").value =
    item && item.numeral ? item.numeral : "";


  onItemTypeChange();

  $("adminItemForm").hidden = false;

}


function hideItemForm() {

  $("adminItemForm").hidden = true;

  editingItemId = null;

}


function saveItemForm() {

  const cat = findCategory(adminCategoryId);

  if (!cat) {

    return;

  }


  const name = $("itemName").value.trim();

  const type = $("itemType").value;


  if (!name) {

    alert("نام آیتم را بنویسید.");

    return;

  }


  const item = {

    id: editingItemId || newId("item-"),

    name: name

  };


  if (type === "color") {

    item.color = $("itemColor").value;

  } else if (type === "numeral") {

    const numeral = $("itemNumeral").value.trim();

    if (!numeral) {

      alert("عدد را بنویسید.");

      return;

    }

    item.numeral = numeral;

  } else {

    const selected = $("itemImage").value;

    const url = $("itemImageUrl").value.trim();


    if (selected === "__url__") {

      if (!url) {

        alert("آدرس اینترنتی عکس را بنویسید یا یک عکس انتخاب کنید.");

        return;

      }

      item.img = url;

    } else if (selected === "__none__") {

      /* بدون عکس — حرف اول نشان داده می‌شود */

    } else {

      item.img = selected;

    }

  }


  if (editingItemId) {

    const index = cat.items.findIndex(
      it => it.id === editingItemId
    );

    if (index >= 0) {

      cat.items[index] = item;

    }

  } else {

    cat.items.push(item);

  }


  saveData();

  hideItemForm();

  renderAdminCategories();

  renderAdminItems();

}


/* ----- تغییر رمز ادمین ----- */

function changeAdminPin() {

  const oldPin = $("pinOld").value.trim();

  const newPin = $("pinChangeNew").value.trim();

  const confirm = $("pinChangeConfirm").value.trim();

  const msgEl = $("pinChangeMsg");


  if (oldPin !== getAdminPin()) {

    msgEl.textContent = "رمز فعلی درست نیست.";

    msgEl.className = "error-text";

    msgEl.hidden = false;

    return;

  }


  if (!/^[0-9]{6}$/.test(newPin)) {

    msgEl.textContent = "رمز تازه باید دقیقاً ۶ رقم باشد.";

    msgEl.className = "error-text";

    msgEl.hidden = false;

    return;

  }


  if (newPin !== confirm) {

    msgEl.textContent = "دو رمز تازه یکی نیستند.";

    msgEl.className = "error-text";

    msgEl.hidden = false;

    return;

  }


  localStorage.setItem(LS_PIN, newPin);

  localStorage.setItem(LS_PIN_DEFAULT, "0");


  $("pinOld").value = "";

  $("pinChangeNew").value = "";

  $("pinChangeConfirm").value = "";


  msgEl.textContent = "✅ رمز ادمین تغییر کرد.";

  msgEl.className = "ok-text";

  msgEl.hidden = false;


  $("pinDefaultWarning").hidden = true;

}


/* ----- تغییر شمارهٔ ثبت‌شده ----- */

function saveAdminPhone() {

  const phone =
    cleanPhone($("adminPhoneInput").value);


  if (phone.replace(/[^0-9]/g, "").length < 9) {

    alert("لطفاً شمارهٔ تماس درست وارد کنید.");

    return;

  }


  localStorage.setItem(LS_PHONE, phone);

  $("adminPhoneShown").textContent = phone;

  alert("شمارهٔ تماس ذخیره شد.");

}


/* ----- برگرداندن به پیش‌فرض‌ها ----- */

function resetToDefaults() {

  const button = $("resetDefaultsButton");


  if (button.dataset.armed !== "1") {

    button.dataset.armed = "1";

    button.textContent = "حتماً همه پاک شود؟ دوباره فشار دهید";

    setTimeout(function () {

      button.dataset.armed = "";

      button.textContent = "برگرداندن به پیش‌فرض‌ها";

    }, 4000);

    return;

  }


  button.dataset.armed = "";

  button.textContent = "برگرداندن به پیش‌فرض‌ها";


  store.categories = cloneDefaults();

  saveData();

  /* فهرست محلی تازه‌تر از ابر است تا بازگشت، جای آن را نگیرد */

  setLocalVersion(Date.now());

  localStorage.removeItem(LS_DISMISSED_VER);

  adminCategoryId = null;

  armedCategoryId = null;


  renderAdmin();

  renderCategories();

  alert("فهرست اصلی برگردانده شد: ۲۲ بخش و ۱۳۲ آیتم.");

}


/* ================= درباره ================= */

function openAbout() {

  $("aboutOverlay").hidden = false;

}


function closeAbout() {

  $("aboutOverlay").hidden = true;

}


/* ================= وضعیت اینترنت ================= */

function updateConnection() {

  const element = $("connectionStatus");

  if (!element) {

    return;

  }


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


/* ================= Service Worker ================= */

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


/* ================= شروع برنامه ================= */

(function boot() {

  updateConnection();


  if (!isVerified()) {

    showOtpView();

    return;

  }


  if (!isPinSetupDone()) {

    showView("view-pinsetup");

    return;

  }


  renderCategories();

  showView("view-home");

  syncOnBoot();

})();
