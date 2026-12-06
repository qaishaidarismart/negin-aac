/* نگین AAC v2.1.0 — پیش‌فرض بخش‌ها و آیتم‌ها
   ۲۲ بخش، ۱۳۲ آیتم. عکس‌ها در www/img/<slug>.jpg هستند.
   رنگ‌ها (rangha) بلوک رنگی و اعداد (adad) عدد بزرگ دری نشان می‌دهند؛ عکس نمی‌خواهند.
   «hint» جمله‌ای است که در ضربهٔ اول بخش، بعد از نام بخش گفته می‌شود.
   این فایل فقط پیش‌فرض‌هاست؛ تغییرهای ادمین در localStorage ذخیره می‌شود و با Firebase به همهٔ موبایل‌ها می‌رسد. */

const NEGN_DEFAULTS = {

  categories: [

    {
      id: "ghaza",
      name: "غذا",
      icon: "🍲",
      color: "#ff7043",
      hint: "برای غذاها یک بار دیگر فشار دهید",
      items: [
        { id: "berenj", name: "برنج", img: "img/berenj.jpg" },
        { id: "nan", name: "نان", img: "img/nan.jpg" },
        { id: "gosht", name: "گوشت", img: "img/gosht.jpg" },
        { id: "morgh-food", name: "مرغ", img: "img/morgh-food.jpg" },
        { id: "tokhm", name: "تخم‌مرغ", img: "img/tokhm.jpg" },
        { id: "makaroni", name: "مکرونی", img: "img/makaroni.jpg" }
      ]
    },

    {
      id: "noshidani",
      name: "نوشیدنی‌ها",
      icon: "🥤",
      color: "#29b6f6",
      hint: "برای نوشیدنی‌ها یک بار دیگر فشار دهید",
      items: [
        { id: "ab", name: "آب", img: "img/ab.jpg" },
        { id: "shir", name: "شیر", img: "img/shir.jpg" },
        { id: "chai", name: "چای", img: "img/chai.jpg" },
        { id: "abmive", name: "آبمیوه", img: "img/abmive.jpg" },
        { id: "qahwa", name: "قهوه", img: "img/qahwa.jpg" },
        { id: "dogh", name: "دوغ", img: "img/dogh.jpg" }
      ]
    },

    {
      id: "qirtasia",
      name: "قرطاسیه",
      icon: "📚",
      color: "#ab47bc",
      hint: "برای قرطاسیه یک بار دیگر فشار دهید",
      items: [
        { id: "ketab", name: "کتاب", img: "img/ketab.jpg" },
        { id: "qalam", name: "قلم", img: "img/qalam.jpg" },
        { id: "pensil", name: "پنسل", img: "img/pensil.jpg" },
        { id: "baks", name: "بکس", img: "img/baks.jpg" },
        { id: "range", name: "رنگه", img: "img/range.jpg" },
        { id: "ketabcha", name: "کتابچه", img: "img/ketabcha.jpg" }
      ]
    },

    {
      id: "sabzijat",
      name: "سبزیجات",
      icon: "🥕",
      color: "#66bb6a",
      hint: "برای سبزیجات یک بار دیگر فشار دهید",
      items: [
        { id: "kachalu", name: "کچالو", img: "img/kachalu.jpg" },
        { id: "piyaz", name: "پیاز", img: "img/piyaz.jpg" },
        { id: "romi", name: "رومی", img: "img/romi.jpg" },
        { id: "zardak", name: "زردک", img: "img/zardak.jpg" },
        { id: "kadu", name: "کدو", img: "img/kadu.jpg" },
        { id: "badrang", name: "بادرنگ", img: "img/badrang.jpg" }
      ]
    },

    {
      id: "mivejat",
      name: "میوه‌جات",
      icon: "🍎",
      color: "#ef5350",
      hint: "برای میوه‌جات یک بار دیگر فشار دهید",
      items: [
        { id: "sib", name: "سیب", img: "img/sib.jpg" },
        { id: "kela", name: "کیله", img: "img/kela.jpg" },
        { id: "angur", name: "انگور", img: "img/angur.jpg" },
        { id: "narenj", name: "نارنج", img: "img/narenj.jpg" },
        { id: "anar", name: "انار", img: "img/anar.jpg" },
        { id: "tarboz", name: "تربوز", img: "img/tarboz.jpg" }
      ]
    },

    {
      id: "mive-khoshk",
      name: "میوه خشک",
      icon: "🌰",
      color: "#8d6e63",
      hint: "برای میوه‌های خشک یک بار دیگر فشار دهید",
      items: [
        { id: "badam", name: "بادام", img: "img/badam.jpg" },
        { id: "charmughz", name: "چهارمغز", img: "img/charmughz.jpg" },
        { id: "kishmish", name: "کشمش", img: "img/kishmish.jpg" },
        { id: "pista", name: "پسته", img: "img/pista.jpg" },
        { id: "khasta", name: "خسته", img: "img/khasta.jpg" },
        { id: "anjir", name: "انجیر خشک", img: "img/anjir.jpg" }
      ]
    },

    {
      id: "lawazim-khanagi",
      name: "لوازم خانگی",
      icon: "🪑",
      color: "#78909c",
      hint: "برای لوازم خانگی یک بار دیگر فشار دهید",
      items: [
        { id: "chawki", name: "چوکی", img: "img/chawki.jpg" },
        { id: "mez", name: "میز", img: "img/mez.jpg" },
        { id: "bistar", name: "بستر", img: "img/bistar.jpg" },
        { id: "kampal", name: "کمپل", img: "img/kampal.jpg" },
        { id: "balisht", name: "بالش", img: "img/balisht.jpg" },
        { id: "almari", name: "الماری", img: "img/almari.jpg" }
      ]
    },

    {
      id: "lawazim-barqi",
      name: "لوازم برقی",
      icon: "💡",
      color: "#fdd835",
      hint: "برای لوازم برقی یک بار دیگر فشار دهید",
      items: [
        { id: "bulb", name: "بلب", img: "img/bulb.jpg" },
        { id: "tv", name: "تلویزیون", img: "img/tv.jpg" },
        { id: "yakhchal", name: "یخچال", img: "img/yakhchal.jpg" },
        { id: "panka", name: "پنکه", img: "img/panka.jpg" },
        { id: "mobile", name: "موبایل", img: "img/mobile.jpg" },
        { id: "mashin", name: "ماشین لباس‌شویی", img: "img/mashin.jpg" }
      ]
    },

    {
      id: "lawazim-sport",
      name: "لوازم سپورت",
      icon: "⚽",
      color: "#26a69a",
      hint: "برای لوازم سپورت یک بار دیگر فشار دهید",
      items: [
        { id: "toop", name: "توپ", img: "img/toop.jpg" },
        { id: "bicycle", name: "بایسکل", img: "img/bicycle.jpg" },
        { id: "cricket", name: "کرکت", img: "img/cricket.jpg" },
        { id: "football", name: "فوتبال", img: "img/football.jpg" },
        { id: "risman", name: "ریسمان", img: "img/risman.jpg" },
        { id: "basketball", name: "توپ باسکتبال", img: "img/basketball.jpg" }
      ]
    },

    {
      id: "khana",
      name: "خانه",
      icon: "🏠",
      color: "#ec407a",
      hint: "برای خانه یک بار دیگر فشار دهید",
      items: [
        { id: "darwaza", name: "دروازه", img: "img/darwaza.jpg" },
        { id: "panjara", name: "پنجره", img: "img/panjara.jpg" },
        { id: "ashpazkhana", name: "آشپزخانه", img: "img/ashpazkhana.jpg" },
        { id: "hamam", name: "حمام", img: "img/hamam.jpg" },
        { id: "otaq", name: "اتاق", img: "img/otaq.jpg" },
        { id: "bam", name: "بام", img: "img/bam.jpg" }
      ]
    },

    {
      id: "maktab",
      name: "مکتب",
      icon: "🏫",
      color: "#5c6bc0",
      hint: "برای مکتب یک بار دیگر فشار دهید",
      items: [
        { id: "maktab", name: "مکتب", img: "img/maktab.jpg" },
        { id: "moalem", name: "معلم", img: "img/moalem.jpg" },
        { id: "shagird", name: "شاگرد", img: "img/shagird.jpg" },
        { id: "takhta", name: "تخته", img: "img/takhta.jpg" },
        { id: "sinf", name: "صنف", img: "img/sinf.jpg" },
        { id: "ketabkhana", name: "کتابخانه", img: "img/ketabkhana.jpg" }
      ]
    },

    {
      id: "daktar",
      name: "داکتر",
      icon: "🩺",
      color: "#26c6da",
      hint: "برای داکتر یک بار دیگر فشار دهید",
      items: [
        { id: "daktar", name: "داکتر", img: "img/daktar.jpg" },
        { id: "shafakhana", name: "شفاخانه", img: "img/shafakhana.jpg" },
        { id: "dawa", name: "دوا", img: "img/dawa.jpg" },
        { id: "pichkari", name: "پیچکاری", img: "img/pichkari.jpg" },
        { id: "stethoscope", name: "ستیتوسکوپ", img: "img/stethoscope.jpg" },
        { id: "nars", name: "نرس", img: "img/nars.jpg" }
      ]
    },

    {
      id: "marizi",
      name: "تکلیف‌ها / مریضی‌ها",
      icon: "🤒",
      color: "#ffa726",
      hint: "برای مریضی‌ها یک بار دیگر فشار دهید",
      items: [
        { id: "tab", name: "تب", img: "img/tab.jpg" },
        { id: "sorfa", name: "سرفه", img: "img/sorfa.jpg" },
        { id: "sardardi", name: "سردردی", img: "img/sardardi.jpg" },
        { id: "dildardi", name: "دل‌دردی", img: "img/dildardi.jpg" },
        { id: "zokam", name: "زکام", img: "img/zokam.jpg" },
        { id: "dandan", name: "دندان‌دردی", img: "img/dandan.jpg" }
      ]
    },

    {
      id: "lawazim-arayishi",
      name: "لوازم آرایشی",
      icon: "🧴",
      color: "#f06292",
      hint: "برای لوازم آرایشی یک بار دیگر فشار دهید",
      items: [
        { id: "shampoo", name: "شامپو", img: "img/shampoo.jpg" },
        { id: "sabun", name: "صابون", img: "img/sabun.jpg" },
        { id: "bors", name: "برس", img: "img/bors.jpg" },
        { id: "ayina", name: "آینه", img: "img/ayina.jpg" },
        { id: "atr", name: "عطر", img: "img/atr.jpg" },
        { id: "karim", name: "کریمه", img: "img/karim.jpg" }
      ]
    },

    {
      id: "bazi",
      name: "بازی / سرگرمی",
      icon: "🧸",
      color: "#7e57c2",
      hint: "برای بازی‌ها یک بار دیگر فشار دهید",
      items: [
        { id: "aroosak", name: "عروسک", img: "img/aroosak.jpg" },
        { id: "puzzle", name: "پازل", img: "img/puzzle.jpg" },
        { id: "qisa", name: "کتاب قصه", img: "img/qisa.jpg" },
        { id: "musiqi", name: "موسیقی", img: "img/musiqi.jpg" },
        { id: "naqashi", name: "نقاشی", img: "img/naqashi.jpg" },
        { id: "toop-bazi", name: "توپ", img: "img/toop.jpg" }
      ]
    },

    {
      id: "ashpazi",
      name: "آشپزی",
      icon: "🍳",
      color: "#ff8a65",
      hint: "برای آشپزی یک بار دیگر فشار دهید",
      items: [
        { id: "deg", name: "دیگ", img: "img/deg.jpg" },
        { id: "qablama", name: "قابلمه", img: "img/qablama.jpg" },
        { id: "kafgir", name: "کفگیر", img: "img/kafgir.jpg" },
        { id: "chaqu", name: "چاقو", img: "img/chaqu.jpg" },
        { id: "ojagh", name: "اجاق", img: "img/ojagh.jpg" },
        { id: "bishqab", name: "بشقاب", img: "img/bishqab.jpg" }
      ]
    },

    {
      id: "reshta",
      name: "رشته‌های تحصیلی",
      icon: "🎓",
      color: "#00897b",
      hint: "برای رشته‌های تحصیلی یک بار دیگر فشار دهید",
      items: [
        { id: "tib", name: "طب", img: "img/tib.jpg" },
        { id: "enjineri", name: "انجنیری", img: "img/enjineri.jpg" },
        { id: "hoquq", name: "حقوق", img: "img/hoquq.jpg" },
        { id: "moalemi", name: "معلمی", img: "img/moalemi.jpg" },
        { id: "computer", name: "کمپیوتر", img: "img/computer.jpg" },
        { id: "ziraat", name: "زراعت", img: "img/ziraat.jpg" }
      ]
    },

    {
      id: "hayvanat",
      name: "حیوانات",
      icon: "🐶",
      color: "#9ccc65",
      hint: "برای حیوانات یک بار دیگر فشار دهید",
      items: [
        { id: "sag", name: "سگ", img: "img/sag.jpg" },
        { id: "pishak", name: "پشک", img: "img/pishak.jpg" },
        { id: "gaw", name: "گاو", img: "img/gaw.jpg" },
        { id: "gosfand", name: "گوسفند", img: "img/gosfand.jpg" },
        { id: "morgh-bird", name: "مرغ", img: "img/morgh-bird.jpg" },
        { id: "mahi", name: "ماهی", img: "img/mahi.jpg" }
      ]
    },

    {
      id: "aza",
      name: "اعضای بدن",
      icon: "🖐️",
      color: "#4db6ac",
      hint: "برای اعضای بدن یک بار دیگر فشار دهید",
      items: [
        { id: "sar", name: "سر", img: "img/sar.jpg" },
        { id: "dast", name: "دست", img: "img/dast.jpg" },
        { id: "pa", name: "پا", img: "img/pa.jpg" },
        { id: "chashm", name: "چشم", img: "img/chashm.jpg" },
        { id: "gosh", name: "گوش", img: "img/gosh.jpg" },
        { id: "dahan", name: "دهان", img: "img/dahan.jpg" }
      ]
    },

    {
      id: "rangha",
      name: "رنگ‌ها",
      icon: "🎨",
      color: "#e91e63",
      hint: "برای رنگ‌ها یک بار دیگر فشار دهید",
      items: [
        { id: "sorkh", name: "سرخ", color: "#e53935" },
        { id: "abi", name: "آبی", color: "#1e88e5" },
        { id: "sabz", name: "سبز", color: "#43a047" },
        { id: "zard", name: "زرد", color: "#fdd835" },
        { id: "safid", name: "سفید", color: "#ffffff" },
        { id: "siyah", name: "سیاه", color: "#212121" }
      ]
    },

    {
      id: "adad",
      name: "اعداد",
      icon: "🔢",
      color: "#ff9800",
      hint: "برای اعداد یک بار دیگر فشار دهید",
      items: [
        { id: "yak", name: "یک", numeral: "۱" },
        { id: "do", name: "دو", numeral: "۲" },
        { id: "se", name: "سه", numeral: "۳" },
        { id: "chahar", name: "چهار", numeral: "۴" },
        { id: "panj", name: "پنج", numeral: "۵" },
        { id: "dah", name: "ده", numeral: "۱۰" }
      ]
    },

    {
      id: "wasayit",
      name: "وسایط نقلیه",
      icon: "🚗",
      color: "#42a5f5",
      hint: "برای وسایط نقلیه یک بار دیگر فشار دهید",
      items: [
        { id: "motar", name: "موتر", img: "img/motar.jpg" },
        { id: "bus", name: "بس", img: "img/bus.jpg" },
        { id: "tayyara", name: "طیاره", img: "img/tayyara.jpg" },
        { id: "rail", name: "ریل", img: "img/rail.jpg" },
        { id: "bicycle-wasayit", name: "بایسکل", img: "img/bicycle.jpg" },
        { id: "kashti", name: "کشتی", img: "img/kashti.jpg" }
      ]
    }

  ]

};
