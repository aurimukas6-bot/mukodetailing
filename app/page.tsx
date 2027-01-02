"use client";
import React, { useState } from 'react';

const SERVICES = [
  { img: '/paslauga1.jpg', title: 'Sausas salono valymas', desc: 'Kruopštus salono dulkių, kilimėlių, panelės ir sunkiai pasiekiamų vietų išvalymas.' },
  { img: '/paslauga2.jpg', title: 'Lempų poliravimas', desc: 'Pageltusių ir subraižytų žibintų atnaujinimas, skaidrumo ir apšvietimo atstatymas.' },
  { img: '/paslauga3.jpg', title: 'Ratų kosmetinis remontas', desc: 'Ratlankių pabraižymų tvarkymas, atnaujinimas ir estetinės išvaizdos grąžinimas.' },
  { img: '/paslauga4.jpg', title: 'Smulkūs dažymo darbai', desc: 'Lokalių kėbulo defektų, įbrėžimų ir smulkių pažeidimų paruošimas bei dažymas.' },
  { img: '/paslauga5.jpg', title: 'Tiuning elementų montavimas', desc: 'Spoilerių, slenksčių, grotelių ir kitų išorės ar vidaus stiliaus detalių montavimas.' },
  { img: '/paslauga6.jpg', title: 'Android sistemų montavimas', desc: 'Modernių multimedijos ekranų, galinio vaizdo kamerų ir CarPlay/Android Auto diegimas.' },
  { img: '/paslauga7.jpg', title: 'Smulkūs remonto darbai', desc: 'Įvairūs kasdieniai automobilio techniniai ir eksploataciniai tvarkymo darbai.' },
  { img: '/paslauga8.jpg', title: 'Sezoninis ratų keitimas ir saugojimas', desc: 'Paruoštų sezoninių ratų keitimas (be balansavimo) su galimybe juos saugoti pas mus.' },
];

const SHAPES = [
  '1. Klasikinė eglutė', '2. Stačiakampis su karūna', '3. Apskritimas su spidometru',
  '4. Karūna', '5. Skydas', '6. Anglies pluošto juostelė', '7. Automobilio siluetas',
  '8. Šešiakampis', '9. Lašantis siluetas', '10. Ratlankis', '11. Poliravimo mašinėlė'
];

const FAQS = [
  { q: 'Kur tiksliai esate įsikūrę ir kaip užsiregistruoti?', a: 'Esame įsikūrę Lentvaryje (Trakų raj.). Dėl konkretaus atvykimo laiko ir tikslaus adreso parašykite mums žinutę per Facebook arba Instagram.' },
  { q: 'Kiek laiko užtrunka lempų poliravimas ar salono valymas?', a: 'Žibintų poliravimas paprastai užtrunka apie 1–1,5 val., o sausas salono valymas – 2–3 val., priklausomai nuo automobilio būklės.' },
  { q: 'Kaip vyksta sezoninis ratų keitimas ir saugojimas?', a: 'Keičiame paruoštus (jau subalansuotus) sezoninius ratus be balansavimo paslaugos. Taip pat galite palikti savo ratų komplektą saugoti pas mus iki kito sezono.' },
  { q: 'Per kiek laiko pagaminate individualius kvapukus?', a: 'Pagal jūsų pasirinktą formą, automobilio modelį ir spalvą kvapukus pagaminame per 1–3 darbo dienas. Galime perduoti Lentvaryje arba išsiųsti paštomatu.' },
];

const SLASH = "/";
const USER = "mukodetailing";
const FB_PAGE = "https://facebook.com" + SLASH + USER;
const IG_PAGE = "https://instagram.com" + SLASH + USER + SLASH;
const FB_MSG = FB_PAGE;
const IG_MSG = IG_PAGE;

export default function Home() {
  const [selectedShape, setSelectedShape] = useState(SHAPES[0]);
  const [carModel, setCarModel] = useState('');
  const [color, setColor] = useState('Mėlyna');
  const [copiedMsg, setCopiedMsg] = useState('');
  const [zoomImg, setZoomImg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.origin : 'https://mukodetailing-p4tm-rho.' + 'vercel.app';
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'MukO detailing | Lentvaris',
          text: 'Automobilių estetika, remontas ir individualūs kvapukai Lentvaryje:',
          url: shareUrl,
        });
      } catch {}
    } else {
      navigator.clipboard.writeText(shareUrl);
      setCopiedMsg('Nuoroda nukopijuota! Galite siųsti draugams.');
      setTimeout(() => setCopiedMsg(''), 3000);
    }
  };

  const copyOrderText = () => {
    const text = `Sveiki! Norėčiau užsisakyti MukO detailing kvapuką:\n• Forma: ${selectedShape}${carModel ? `\n• Automobilio modelis: ${carModel}` : ''}\n• Spalva: ${color}`;
    navigator.clipboard.writeText(text);
    setCopiedMsg('Užsakymo tekstas nukopijuotas! Tiesiog įklijuokite (Paste) į žinutę.');
    setTimeout(() => setCopiedMsg(''), 4000);
  };
  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans">
      <nav className="border-b border-zinc-800 bg-black/95 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-28 md:h-32 flex items-center justify-between">
          <div className="flex items-center">
            <img src="/logo.png" alt="MukO detailing" className="h-24 md:h-28 w-auto object-contain" />
          </div>
          <div className="hidden md:flex gap-8 text-sm text-zinc-400">
            <a href="#galerija" className="hover:text-white">Atlikti darbai</a>
            <a href="#paslaugos" className="hover:text-white">Paslaugos</a>
            <a href="#kvapukai" className="hover:text-white">Kvapukai</a>
            <a href="#duk" className="hover:text-white">D.U.K.</a>
          </div>
          <div className="flex gap-2">
            <button onClick={handleShare} className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-3 py-1.5 rounded-lg text-xs text-zinc-200 cursor-pointer">
              🔗 Dalintis
            </button>
            <a href={IG_MSG} target="_blank" rel="noreferrer" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-3 py-1.5 rounded-lg text-xs">Instagram</a>
            <a href={FB_MSG} target="_blank" rel="noreferrer" className="bg-white hover:bg-zinc-200 text-black px-3 py-1.5 rounded-lg text-xs font-bold">Facebook</a>
          </div>
        </div>
      </nav>

      {zoomImg && (
        <div onClick={() => setZoomImg(null)} className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-zoom-out">
          <button onClick={() => setZoomImg(null)} className="absolute top-5 right-5 bg-zinc-800 text-white w-10 h-10 rounded-full font-bold text-lg cursor-pointer">✕</button>
          <img src={zoomImg} alt="Padidinta nuotrauka" className="max-w-full max-h-[90vh] rounded-2xl object-contain border border-zinc-700" />
        </div>
      )}

      {copiedMsg && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white text-xs font-bold px-5 py-3 rounded-full shadow-2xl">
          ✓ {copiedMsg}
        </div>
      )}

      <section id="galerija" className="py-12 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Atliktų darbų galerija</h2>
            <p className="text-zinc-400 text-sm mt-1">Pavyzdžiai iš mūsų studijos Lentvaryje (paspauskite ant nuotraukos, kad padidintumėte).</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a href={FB_PAGE} target="_blank" rel="noreferrer" className="text-xs bg-white text-black font-bold px-4 py-2.5 rounded-xl">Facebook puslapis →</a>
            <a href={IG_PAGE} target="_blank" rel="noreferrer" className="text-xs bg-zinc-900 border border-zinc-700 text-white px-4 py-2.5 rounded-xl">Instagram profilis →</a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {['/darbas1.jpg', '/darbas2.jpg', '/darbas3.jpg', '/darbas4.jpg'].map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Atliktas darbas ${i + 1}`}
              onClick={() => setZoomImg(src)}
              className="w-full h-64 object-cover rounded-2xl border border-zinc-800 hover:border-zinc-500 transition cursor-zoom-in"
            />
          ))}
        </div>
      </section>

      <section id="paslaugos" className="py-16 px-4 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Atliekami darbai</h2>
          <p className="text-zinc-400 text-sm mb-10">Dėl konkretaus darbo apimties ir laiko parašykite mums per Facebook arba Instagram.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((item, idx) => (
              <div key={idx} className="bg-black border border-zinc-800 rounded-2xl overflow-hidden flex flex-col hover:border-zinc-600 transition">
                <img src={item.img} alt={item.title} onClick={() => setZoomImg(item.img)} className="w-full h-40 object-cover border-b border-zinc-900 cursor-zoom-in" />
                <div className="p-5 flex-1">
                  <h3 className="font-bold mb-2 text-white">{item.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="kvapukai" className="py-16 px-4 max-w-6xl mx-auto">
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
          <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Firminė atributika</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-1 mb-2">Automobilių kvapukai pagal šablonus</h2>
          <p className="text-zinc-400 text-sm mb-8">Paspauskite ant šablono nuotraukos norėdami ją padidinti, o žemiau pasirinkite formą:</p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div onClick={() => setZoomImg('/sablonai1.png')} className="bg-black border border-zinc-800 hover:border-zinc-600 rounded-2xl p-4 text-center cursor-zoom-in">
              <img src="/sablonai1.png" alt="11 firminių formų" className="w-full h-auto rounded-xl object-contain" />
              <p className="text-xs text-zinc-300 mt-3 font-semibold">1. Firminių formų šablonai (11 variantų) 🔍</p>
            </div>
            <div onClick={() => setZoomImg('/sablonai2.png')} className="bg-black border border-zinc-800 hover:border-zinc-600 rounded-2xl p-4 text-center cursor-zoom-in">
              <img src="/sablonai2.png" alt="Audi modeliai" className="w-full h-auto rounded-xl object-contain" />
              <p className="text-xs text-zinc-300 mt-3 font-semibold">2. Vardiniai su modeliu (pvz., Audi S / RS) 🔍</p>
            </div>
            <div onClick={() => setZoomImg('/sablonai3.png')} className="bg-black border border-zinc-800 hover:border-zinc-600 rounded-2xl p-4 text-center cursor-zoom-in">
              <img src="/sablonai3.png" alt="VW Multivan spalvos" className="w-full h-auto rounded-xl object-contain" />
              <p className="text-xs text-zinc-300 mt-3 font-semibold">3. Individualus dizainas ir spalvos (pvz., VW) 🔍</p>
            </div>
          </div>

          <div className="bg-black border border-zinc-800 p-6 rounded-2xl space-y-6">
            <div>
              <h3 className="font-bold text-white mb-3 text-sm">Pasirinkite kvapuko formą:</h3>
              <div className="flex flex-wrap gap-2">
                {SHAPES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedShape(s)}
                    className={`text-xs px-3 py-2 rounded-lg border transition cursor-pointer ${
                      selectedShape === s
                        ? 'bg-white text-black font-bold border-white'
                        : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-900">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Jei norite vardinio – įrašykite automobilio modelį (nebūtina):</label>
                <input
                  type="text"
                  placeholder="Pvz., Audi A6 / VW Multivan"
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">Pasirinkite akcento spalvą:</label>
                <select
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-xs text-white"
                >
                  <option>Raudona</option>
                  <option>Mėlyna</option>
                  <option>Balta / Sidabrinė</option>
                  <option>Violetinė</option>
                  <option>Žalia</option>
                  <option>Geltona / Oranžinė</option>
                  <option>Žydra</option>
                  <option>Rožinė</option>
                </select>
              </div>
            </div>

            <div className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-xl flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="text-xs text-zinc-300">
                Jūsų pasirinkimas: <strong className="text-white">{selectedShape}</strong>
                {carModel && <> • Modelis: <strong className="text-white">{carModel}</strong></>}
                {' '}• Spalva: <strong className="text-white">{color}</strong>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button type="button" onClick={copyOrderText} className="text-xs bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-white font-semibold px-4 py-2.5 rounded-lg cursor-pointer">
                  📋 Kopijuoti tekstą
                </button>
                <a href={FB_MSG} onClick={copyOrderText} target="_blank" rel="noreferrer" className="text-xs bg-white text-black font-bold px-4 py-2.5 rounded-lg">
                  Siųsti per Facebook
                </a>
                <a href={IG_MSG} onClick={copyOrderText} target="_blank" rel="noreferrer" className="text-xs bg-zinc-950 border border-zinc-700 text-white font-semibold px-4 py-2.5 rounded-lg">
                  Siųsti per Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="duk" className="py-12 px-4 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Dažniausiai užduodami klausimai</h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex justify-between items-center font-semibold text-sm text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <span className="text-zinc-400">{openFaq === idx ? '−' : '+'}</span>
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 text-xs text-zinc-400 leading-relaxed border-t border-zinc-900 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-zinc-900 py-12 px-4 text-center space-y-5">
        <img src="/logo.png" alt="MukO detailing" className="h-12 mx-auto object-contain opacity-80" />
        <div className="text-sm text-zinc-400">📍 Lentvaris, Trakų raj.</div>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-zinc-300">
          <a href={FB_PAGE} target="_blank" rel="noreferrer" className="underline hover:text-white">Facebook: mukodetailing</a>
          <a href={IG_PAGE} target="_blank" rel="noreferrer" className="underline hover:text-white">Instagram: @mukodetailing</a>
          <button onClick={handleShare} className="underline hover:text-white cursor-pointer">🔗 Dalintis programėle</button>
        </div>
        <p className="text-xs text-zinc-600 pt-2">© 2027 MukO detailing. Visos teisės saugomos.</p>
      </footer>
    </div>
  );
}
