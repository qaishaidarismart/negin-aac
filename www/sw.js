const CACHE_NAME =
  "negin-aac-v2.2.0";


const FILES = [

  "index.html",

  "style.css",

  "app.js",

  "items.js",

  "manifest.json",

  "audio-map.js",

  "audio/cat-adad.mp3",

  "audio/cat-ashpazi.mp3",

  "audio/cat-aza.mp3",

  "audio/cat-bazi.mp3",

  "audio/cat-daktar.mp3",

  "audio/cat-ghaza.mp3",

  "audio/cat-hayvanat.mp3",

  "audio/cat-khana.mp3",

  "audio/cat-lawazim-arayishi.mp3",

  "audio/cat-lawazim-barqi.mp3",

  "audio/cat-lawazim-khanagi.mp3",

  "audio/cat-lawazim-sport.mp3",

  "audio/cat-maktab.mp3",

  "audio/cat-marizi.mp3",

  "audio/cat-mive-khoshk.mp3",

  "audio/cat-mivejat.mp3",

  "audio/cat-noshidani.mp3",

  "audio/cat-qirtasia.mp3",

  "audio/cat-rangha.mp3",

  "audio/cat-reshta.mp3",

  "audio/cat-sabzijat.mp3",

  "audio/cat-wasayit.mp3",

  "audio/greeting.mp3",

  "audio/item-ab.mp3",

  "audio/item-abi.mp3",

  "audio/item-abmive.mp3",

  "audio/item-almari.mp3",

  "audio/item-anar.mp3",

  "audio/item-angur.mp3",

  "audio/item-anjir.mp3",

  "audio/item-aroosak.mp3",

  "audio/item-ashpazkhana.mp3",

  "audio/item-atr.mp3",

  "audio/item-ayina.mp3",

  "audio/item-badam.mp3",

  "audio/item-badrang.mp3",

  "audio/item-baks.mp3",

  "audio/item-balisht.mp3",

  "audio/item-bam.mp3",

  "audio/item-basketball.mp3",

  "audio/item-berenj.mp3",

  "audio/item-bicycle.mp3",

  "audio/item-bishqab.mp3",

  "audio/item-bistar.mp3",

  "audio/item-bors.mp3",

  "audio/item-bulb.mp3",

  "audio/item-bus.mp3",

  "audio/item-chahar.mp3",

  "audio/item-chai.mp3",

  "audio/item-chaqu.mp3",

  "audio/item-charmughz.mp3",

  "audio/item-chashm.mp3",

  "audio/item-chawki.mp3",

  "audio/item-computer.mp3",

  "audio/item-cricket.mp3",

  "audio/item-dah.mp3",

  "audio/item-dahan.mp3",

  "audio/item-dandan.mp3",

  "audio/item-darwaza.mp3",

  "audio/item-dast.mp3",

  "audio/item-dawa.mp3",

  "audio/item-deg.mp3",

  "audio/item-dildardi.mp3",

  "audio/item-do.mp3",

  "audio/item-dogh.mp3",

  "audio/item-enjineri.mp3",

  "audio/item-football.mp3",

  "audio/item-gaw.mp3",

  "audio/item-gosfand.mp3",

  "audio/item-gosh.mp3",

  "audio/item-gosht.mp3",

  "audio/item-hamam.mp3",

  "audio/item-hoquq.mp3",

  "audio/item-kachalu.mp3",

  "audio/item-kadu.mp3",

  "audio/item-kafgir.mp3",

  "audio/item-kampal.mp3",

  "audio/item-karim.mp3",

  "audio/item-kashti.mp3",

  "audio/item-kela.mp3",

  "audio/item-ketab.mp3",

  "audio/item-ketabcha.mp3",

  "audio/item-ketabkhana.mp3",

  "audio/item-khasta.mp3",

  "audio/item-kishmish.mp3",

  "audio/item-mahi.mp3",

  "audio/item-makaroni.mp3",

  "audio/item-mashin.mp3",

  "audio/item-mez.mp3",

  "audio/item-moalem.mp3",

  "audio/item-moalemi.mp3",

  "audio/item-mobile.mp3",

  "audio/item-morgh-food.mp3",

  "audio/item-motar.mp3",

  "audio/item-musiqi.mp3",

  "audio/item-nan.mp3",

  "audio/item-naqashi.mp3",

  "audio/item-narenj.mp3",

  "audio/item-nars.mp3",

  "audio/item-ojagh.mp3",

  "audio/item-otaq.mp3",

  "audio/item-pa.mp3",

  "audio/item-panj.mp3",

  "audio/item-panjara.mp3",

  "audio/item-panka.mp3",

  "audio/item-pensil.mp3",

  "audio/item-pichkari.mp3",

  "audio/item-pishak.mp3",

  "audio/item-pista.mp3",

  "audio/item-piyaz.mp3",

  "audio/item-puzzle.mp3",

  "audio/item-qablama.mp3",

  "audio/item-qahwa.mp3",

  "audio/item-qalam.mp3",

  "audio/item-qisa.mp3",

  "audio/item-rail.mp3",

  "audio/item-range.mp3",

  "audio/item-risman.mp3",

  "audio/item-romi.mp3",

  "audio/item-sabun.mp3",

  "audio/item-sabz.mp3",

  "audio/item-safid.mp3",

  "audio/item-sag.mp3",

  "audio/item-sar.mp3",

  "audio/item-sardardi.mp3",

  "audio/item-se.mp3",

  "audio/item-shafakhana.mp3",

  "audio/item-shagird.mp3",

  "audio/item-shampoo.mp3",

  "audio/item-shir.mp3",

  "audio/item-sib.mp3",

  "audio/item-sinf.mp3",

  "audio/item-siyah.mp3",

  "audio/item-sorfa.mp3",

  "audio/item-sorkh.mp3",

  "audio/item-stethoscope.mp3",

  "audio/item-tab.mp3",

  "audio/item-takhta.mp3",

  "audio/item-tarboz.mp3",

  "audio/item-tayyara.mp3",

  "audio/item-tib.mp3",

  "audio/item-tokhm.mp3",

  "audio/item-toop.mp3",

  "audio/item-tv.mp3",

  "audio/item-yak.mp3",

  "audio/item-yakhchal.mp3",

  "audio/item-zard.mp3",

  "audio/item-zardak.mp3",

  "audio/item-ziraat.mp3",

  "audio/item-zokam.mp3",

  "audio/letter-alef.mp3",

  "audio/letter-be.mp3",

  "audio/letter-che.mp3",

  "audio/letter-dal.mp3",

  "audio/letter-eyn.mp3",

  "audio/letter-fe.mp3",

  "audio/letter-gaf.mp3",

  "audio/letter-he.mp3",

  "audio/letter-heh.mp3",

  "audio/letter-jim.mp3",

  "audio/letter-kaf.mp3",

  "audio/letter-khe.mp3",

  "audio/letter-lam.mp3",

  "audio/letter-mim.mp3",

  "audio/letter-nun.mp3",

  "audio/letter-pe.mp3",

  "audio/letter-qaf.mp3",

  "audio/letter-qeyn.mp3",

  "audio/letter-re.mp3",

  "audio/letter-sad.mp3",

  "audio/letter-se.mp3",

  "audio/letter-shin.mp3",

  "audio/letter-sin.mp3",

  "audio/letter-ta.mp3",

  "audio/letter-te.mp3",

  "audio/letter-vav.mp3",

  "audio/letter-ye.mp3",

  "audio/letter-za.mp3",

  "audio/letter-zad.mp3",

  "audio/letter-zal.mp3",

  "audio/letter-ze.mp3",

  "audio/letter-zhe.mp3",

  "audio/prompt-adad.mp3",

  "audio/prompt-ashpazi.mp3",

  "audio/prompt-aza.mp3",

  "audio/prompt-bazi.mp3",

  "audio/prompt-daktar.mp3",

  "audio/prompt-ghaza.mp3",

  "audio/prompt-hayvanat.mp3",

  "audio/prompt-khana.mp3",

  "audio/prompt-lawazim-arayishi.mp3",

  "audio/prompt-lawazim-barqi.mp3",

  "audio/prompt-lawazim-khanagi.mp3",

  "audio/prompt-lawazim-sport.mp3",

  "audio/prompt-maktab.mp3",

  "audio/prompt-marizi.mp3",

  "audio/prompt-mive-khoshk.mp3",

  "audio/prompt-mivejat.mp3",

  "audio/prompt-noshidani.mp3",

  "audio/prompt-qirtasia.mp3",

  "audio/prompt-rangha.mp3",

  "audio/prompt-reshta.mp3",

  "audio/prompt-sabzijat.mp3",

  "audio/prompt-wasayit.mp3"

];


self.addEventListener(
  "install",
  event => {

    event.waitUntil(

      caches
        .open(CACHE_NAME)
        .then(
          cache =>
            cache.addAll(FILES)
        )

    );


    self.skipWaiting();

  }
);


self.addEventListener(
  "activate",
  event => {

    event.waitUntil(

      caches
        .keys()
        .then(keys =>

          Promise.all(

            keys
              .filter(
                key =>
                  key !==
                  CACHE_NAME
              )

              .map(
                key =>
                  caches.delete(key)
              )

          )

        )

    );


    self.clients.claim();

  }
);


self.addEventListener(
  "fetch",
  event => {

    event.respondWith(

      caches
        .match(event.request)
        .then(
          cached =>
            cached ||
            fetch(event.request)
        )

    );

  }
);
