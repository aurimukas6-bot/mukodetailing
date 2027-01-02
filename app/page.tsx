"use client";
import React, { useState } from 'react';

const SERVICES = [
  { img: '/paslauga1.jpg', title: 'Sausas salono valymas', desc: 'Kruopštus salono dulkių, kilimėlių, panelės ir sunkiai pasiekiamų vietų išvalymas.' },
  { img: '/paslauga2.jpg', title: 'Lempų poliravimas', price: '40 €', desc: 'Pageltusių ir subraižytų žibintų atnaujinimas, skaidrumo ir apšvietimo atstatymas.' },
  { img: '/paslauga1.jpg', title: 'Dviejų etapų poliravimas', price: 'nuo 150 €', desc: 'Gilus kėbulo įbrėžimų šalinimas ir maksimalaus blizgesio atstatymas dviem etapais.' },
  { img: '/paslauga3.jpg', title: 'Ratų kosmetinis remontas', desc: 'Ratlankių pabraižymų tvarkymas, atnaujinimas ir estetinės išvaizdos grąžinimas.' },
  { img: '/paslauga4.jpg', title: 'Smulkūs dažymo darbai', desc: 'Lokalių kėbulo defektų, įbrėžimų ir smulkių pažeidimų paruošimas bei dažymas.' },
  { img: '/paslauga5.jpg', title: 'Tiuning elementų montavimas', desc: 'Spoilerių, slenksčių, grotelių ir kitų išorės ar vidaus stiliaus detalių montavimas.' },
  { img: '/paslauga6.jpg', title: 'Android sistemų montavimas', desc: 'Modernių multimedijos ekranų, galinio vaizdo kamerų ir CarPlay/Android Auto diegimas.' },
  { img: '/paslauga7.jpg', title: 'Smulkūs remonto darbai', desc: 'Įvairūs kasdieniai automobilio techniniai ir eksploataciniai tvarkymo darbai.' },
  { img: '/paslauga8.jpg', title: 'Sezoninis ratų keitimas ir saugojimas', desc: 'Paruoštų sezoninių ratų keitimas (be balansavimo) su galimybe juos saugoti pas mus.' },
];

const BEFORE_AFTER = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  before: `/darbaspries${i + 1}.jpg`,
  after: `/darbaspo${i + 1}.jpg`,
}));

const GALLERY_PHOTOS = Array.from({ length: 22 }, (_, i) => `/darbas${i + 1}.jpg`);

const TEMPLATES = [
  { id: 1, img: '/sablonas1.png', name: '#1 BMW (Mėlynas)' },
  { id: 2, img: '/sablonas2.png', name: '#2 Audi (Raudonas)' },
  { id: 3, img: '/sablonas3.png', name: '#3 Mercedes-Benz (Žydras)' },
  { id: 4, img: '/sablonas4.png', name: '#4 Volkswagen (Violetinis)' },
  { id: 5, img: '/sablonas5.png', name: '#5 GR Sport (Raudonas)' },
  { id: 6, img: '/sablonas6.png', name: '#6 Vertikali juostelė (Raudona)' },
  { id: 7, img: '/sablonas7.png', name: '#7 Spidometras (Violetinis)' },
  { id: 8, img: '/sablonas8.png', name: '#8 Lamborghini (Geltonas)' },
  { id: 9, img: '/sablonas9.png', name: '#9 Porsche (Auksinis)' },
  { id: 10, img: '/sablonas10.png', name: '#10 Tesla (Žydras)' },
  { id: 11, img: '/sablonas11.png', name: '#11 BMW M (Trispalvis)' },
  { id: 12, img: '/sablonas12.png', name: '#12 Šešiakampis su karūna' },
  { id: 13, img: '/sablonas13.jpg', name: '#13 Siluetas su karūna' },
  { id: 14, img: '/sablonas14.jpg', name: '#14 Automobilio siluetas' },
  { id: 15, img: '/sablonas15.jpg', name: '#15 Šešiakampis (Pilkas)' },
  { id: 16, img: '/sablonas16.jpg', name: '#16 Anglies juostelė (Raudona)' },
  { id: 17, img: '/sablonas17.jpg', name: '#17 Stūmokliai su karūna' },
  { id: 18, img: '/sablonas18.jpg', name: '#18 Lašantis siluetas' },
  { id: 19, img: '/sablonas19.jpg', name: '#19 Stačiakampis (Pilkas)' },
  { id: 20, img: '/sablonas20.jpg', name: '#20 Vertikali juostelė (Mėlyna)' },
  { id: 21, img: '/sablonas21.jpg', name: '#21 Poliravimo mašinėlė' },
  { id: 22, img: '/sablonas22.jpg', name: '#22 Eglutė su spidometru' },
  { id: 23, img: '/sablonas23.jpg', name: '#23 Stačiakampis su karūna' },
  { id: 24, img: '/sablonas24.jpg', name: '#24 Eglutė (Juoda/Balta)' },
  { id: 25, img: '/sablonas25.jpg', name: '#25 Juostelė (Auksinė)' },
  { id: 26, img: '/sablonas26.jpg', name: '#26 Sport siluetas (Raudonas)' },
  { id: 27, img: '/sablonas27.jpg', name: '#27 Ratlankis (Raudonas)' },
  { id: 28, img: '/sablonas28.jpg', name: '#28 Sport siluetas (Žydras)' },
  { id: 29, img: '/sablonas29.jpg', name: '#29 Gorilla Edition (Žydras)' },
  { id: 30, img: '/sablonas30.jpg', name: '#30 Eglutė (Neoninė)' },
  { id: 31, img: '/sablonas31.jpg', name: '#31 Eglutė (Violetinė)' },
  { id: 32, img: '/sablonas32.jpg', name: '#32 Eglutė (Raudona)' },
  { id: 33, img: '/sablonas33.jpg', name: '#33 Korys su karūna (Auksinis)' },
  { id: 34, img: '/sablonas34.jpg', name: '#34 Lašantis Neon (Spalvotas)' },
];

const COLORS = [
  { name: 'Kaip šablone', hex: 'linear-gradient(135deg, #3b82f6, #ef4444)' },
  { name: 'Raudona', hex: '#ef4444' },
  { name: 'Mėlyna', hex: '#3b82f6' },
  { name: 'Balta / Sidabrinė', hex: '#e4e4e7' },
  { name: 'Violetinė', hex: '#a855f7' },
  { name: 'Žalia', hex: '#22c55e' },
  { name: 'Geltona / Auksinė', hex: '#eab308' },
  { name: 'Žydra', hex: '#06b6d4' },
  { name: 'Rožinė', hex: '#ec4899' },
];

const AROMAS = [
  { name: 'Desert Soul', desc: 'Rytietiškai šiltas aromatas su gaiviu laimo atspalviu, santalmedžiu, oda ir tabaku.' },
  { name: 'Gintaro magija', desc: 'Švytinčios gėlių natos su smilkalais ir gintaru sukuria prabangų ir elegantišką aromatą.' },
  { name: 'Aurora', desc: 'Prabangios gintaro ir sodrios medienos natos, subtiliai papildytos tabako ir saldžios vanilės akcentais.' },
  { name: 'Cardamono Aura', desc: 'Šiltas ir romantiškas kardamono, figų ir karamelės saldumas su švelniomis muskuso ir pačiulių natomis.' },
  { name: 'Levandų Brizas', desc: 'Gaivus tamsių levandų švelnumas, medienos natų gilumas ir citrinų dvelksmo energija.' },
  { name: 'Rožinė simfonija', desc: 'Šviežios citrinos ir peonijų natos susipina su jazminu, rožėmis, braškėmis, gintaru ir muskusais.' },
  { name: 'Uogų prabanga', desc: 'Figų ir gervuogių derinys, apgaubtas cukraus vatos, vanilės, angliškos rožės ir šilto gintaro akcentais.' },
  { name: 'Nordic Cranberry', desc: 'Švelniai gaivus, saldžiai rūgštus aromatas, apgaubiantis žiemos jaukumu.' },
  { name: 'Vanilla Essence', desc: 'Lengvas, šiltas ir saldus aromatas, apgaubiantis automobilį švaros ir jaukumo atmosfera.' },
  { name: 'Leather Reserve', desc: 'Klasikinis, solidus kvapas, įkūnijantis subtilų charakterį ir eleganciją.' },
  { name: 'Rouge Essence', desc: 'Įkvėptas legendinio Baccarat Rouge – šiltas, spindintis aromatas.' },
  { name: 'Million Glow', desc: 'Švytintis, prabangus aromatas, įkvėptas moteriškos energijos ir spindesio.' },
];

const FAQS = [
  { q: 'Kur tiksliai esate įsikūrę ir kaip užsiregistruoti?', a: 'Esame įsikūrę Lentvaryje (Trakų raj.). Dėl konkretaus atvykimo laiko ir tikslaus adreso parašykite mums žinutę per Facebook arba Instagram.' },
  { q: 'Kiek laiko užtrunka lempų poliravimas ar salono valymas?', a: 'Žibintų poliravimas paprastai užtrunka apie 1–1,5 val., o sausas salono valymas – 2–3 val., priklausomai nuo automobilio būklės.' },
  { q: 'Kaip vyksta sezoninis ratų keitimas ir saugojimas?', a: 'Keičiame paruoštus (jau subalansuotus) sezoninius ratus be balansavimo paslaugos. Taip pat galite palikti savo ratų komplektą saugoti pas mus iki kito sezono.' },
  { q: 'Per kiek laiko pagaminate individualius kvapukus?', a: 'Pagal jūsų pasirinktą šabloną arba jūsų atsiųstą nuotrauką kvapukus pagaminame per 1–3 darbo dienas. Galime perduoti Lentvaryje arba išsiųsti paštomatu.' },
];

const SLASH = "/";
const USER = "mukodetailing";
const FB_PAGE = "https://facebook.com" + SLASH + USER;
const IG_PAGE = "https://instagram.com" + SLASH + USER + SLASH;
const FB_MSG = FB_PAGE;
const IG_MSG = IG_PAGE;

export default function Home() {
  const [baIndex, setBaIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [showAllGallery, setShowAllGallery] = useState(false);

  const [selectedTemplate, setSelectedTemplate] = useState<string>(TEMPLATES[0].name);
  const [isCustomPhoto, setIsCustomPhoto] = useState<boolean>(false);
  const [customNote, setCustomNote] = useState<string>('');
  const [selectedAroma, setSelectedAroma] = useState(AROMAS[0]);
  const [carModel, setCarModel] = useState('');
  const [color, setColor] = useState(COLORS[0].name);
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
    const designPart = isCustomPhoto
      ? `Individualus dizainas su mano nuotrauka / tekstu${customNote ? ` (${customNote})` : ''}`
      : `Šablonas: ${selectedTemplate}`;
    const text = `Sveiki! Norėčiau užsisakyti MukO detailing kvapuką:\n• Dizainas: ${designPart}\n• Aromatas: ${selectedAroma.name}${carModel ? `\n• Automobilio modelis: ${carModel}` : ''}\n• Spalva: ${color}\n• Kaina: 15 €`;
    navigator.clipboard.writeText(text);
    setCopiedMsg(isCustomPhoto
      ? 'Tekstas nukopijuotas! Įklijuokite jį į žinutę ir prisekite savo nuotrauką.'
      : 'Užsakymo tekstas nukopijuotas! Tiesiog įklijuokite (Paste) į žinutę.');
    setTimeout(() => setCopiedMsg(''), 4500);
  };

  const currentBA = BEFORE_AFTER[baIndex];
  const visiblePhotos = showAllGallery ? GALLERY_PHOTOS : GALLERY_PHOTOS.slice(0, 8);

    return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans">
      <nav className="border-b border-zinc-800 bg-black/95 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-28 md:h-32 flex items-center justify-between">
          <div className="flex items-center">
            <img src="/logo.png" alt="MukO detailing" className="h-24 md:h-28 w-auto object-contain" />
          </div>
          <div className="hidden md:flex gap-8 text-sm text-zinc-400">
            <a href="#paslaugos" className="hover:text-white">Paslaugos</a>
            <a href="#galerija" className="hover:text-white">Darbų galerija</a>
            <a href="#pries-po" className="hover:text-white">Prieš ir Po</a>
            <a href="#kvapukai" className="hover:text-white">Kvapukai</a>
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
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white text-xs font-bold px-5 py-3 rounded-full shadow-2xl text-center">
          ✓ {copiedMsg}
        </div>
      )}

      <section id="paslaugos" className="py-12 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Atliekami darbai</h2>
            <p className="text-zinc-400 text-sm mt-1">Dėl konkretaus darbo apimties ir laiko parašykite mums per Facebook arba Instagram.</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a href={FB_PAGE} target="_blank" rel="noreferrer" className="text-xs bg-white text-black font-bold px-4 py-2.5 rounded-xl">Facebook puslapis →</a>
            <a href={IG_PAGE} target="_blank" rel="noreferrer" className="text-xs bg-zinc-900 border border-zinc-700 text-white px-4 py-2.5 rounded-xl">Instagram profilis →</a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((item, idx) => (
            <div key={idx} className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col hover:border-zinc-600 transition relative">
              {item.price && (
                <span className="absolute top-3 right-3 bg-emerald-500 text-black text-xs font-extrabold px-3 py-1 rounded-full shadow-lg">
                  {item.price}
                </span>
              )}
              <img src={item.img} alt={item.title} onClick={() => setZoomImg(item.img)} className="w-full h-44 object-cover border-b border-zinc-900 cursor-zoom-in" />
              <div className="p-5 flex-1">
                <h3 className="font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="galerija" className="py-16 px-4 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Atliktų darbų galerija ({GALLERY_PHOTOS.length})</h2>
            <p className="text-zinc-400 text-sm mt-1">Pavyzdžiai iš mūsų studijos Lentvaryje (paspauskite ant nuotraukos, kad padidintumėte per visą ekraną).</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {visiblePhotos.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Atliktas darbas ${i + 1}`}
                onClick={() => setZoomImg(src)}
                className="w-full h-56 sm:h-64 object-cover rounded-2xl border border-zinc-800 hover:border-zinc-500 transition cursor-zoom-in"
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllGallery(!showAllGallery)}
              className="bg-black hover:bg-zinc-900 border border-zinc-700 text-white text-xs font-bold px-6 py-3 rounded-xl cursor-pointer"
            >
              {showAllGallery ? 'Suskleisti galeriją ↑' : `Rodyti visus darbus (${GALLERY_PHOTOS.length}) ↓`}
            </button>
          </div>
        </div>
      </section>

            <section id="pries-po" className="py-16 px-4 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Rezultatai gyvai</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">Prieš ir Po slankiklis ({BEFORE_AFTER.length} darbų)</h2>
            <p className="text-zinc-400 text-sm mt-1">Traukite juostelę į kairę ir į dešinę, kad pamatytumėte skirtumą.</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setBaIndex((prev) => (prev === 0 ? BEFORE_AFTER.length - 1 : prev - 1))}
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
            >
              ← Ankstesnis
            </button>
            <button
              type="button"
              onClick={() => setBaIndex((prev) => (prev === BEFORE_AFTER.length - 1 ? 0 : prev + 1))}
              className="bg-white hover:bg-zinc-200 text-black px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
            >
              Kitas darbas →
            </button>
          </div>
        </div>

        <div className="relative w-full h-[340px] sm:h-[460px] md:h-[520px] rounded-3xl overflow-hidden border border-zinc-800 select-none bg-zinc-950">
          <img src={currentBA.after} alt="Po darbo" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
            <img src={currentBA.before} alt="Prieš darbą" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.8)] pointer-events-none" style={{ left: `${sliderPos}%` }}>
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white text-black rounded-full font-extrabold text-xs flex items-center justify-center shadow-xl">
              ↔
            </div>
          </div>
          <span className="absolute top-4 left-4 bg-black/75 border border-zinc-700 text-white text-xs font-bold px-3 py-1 rounded-full">PRIEŠ (#{currentBA.id})</span>
          <span className="absolute top-4 right-4 bg-emerald-500 text-black text-xs font-extrabold px-3 py-1 rounded-full">PO (#{currentBA.id})</span>
          <input
            type="range"
            min={0}
            max={100}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="Prieš ir Po slankiklis"
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 mt-4 justify-center">
          {BEFORE_AFTER.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setBaIndex(idx)}
              className={`w-8 h-8 rounded-lg text-xs font-bold border transition cursor-pointer ${
                baIndex === idx
                  ? 'bg-white text-black border-white'
                  : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-600'
              }`}
            >
              {item.id}
            </button>
          ))}
        </div>
      </section>

      <section id="kvapukai" className="py-16 px-4 max-w-6xl mx-auto border-t border-zinc-900">
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
            <div>
              <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Firminė atributika</span>
              <h2 className="text-2xl md:text-3xl font-bold mt-1">Susikurkite savo automobilio kvapuką</h2>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 px-4 py-2 rounded-2xl text-sm font-extrabold">
              Kaina: 15 € / vnt.
            </div>
          </div>
          <p className="text-zinc-400 text-sm mb-8">Pasirinkite vieną iš 34 paruoštų dizaino šablonų arba užsisakykite kvapuką su savo nuotrauka!</p>

          <div className="bg-black border border-zinc-800 p-5 md:p-6 rounded-2xl space-y-8">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h3 className="font-bold text-white text-sm">1 žingsnis: Pasirinkite šabloną arba gamybą su Jūsų nuotrauka</h3>
                <span className="text-xs text-emerald-400 font-medium">
                  Pasirinkta: {isCustomPhoto ? '📸 Su Jūsų nuotrauka' : selectedTemplate}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3 max-h-[540px] overflow-y-auto pr-1">
                <div
                  onClick={() => setIsCustomPhoto(true)}
                  className={`rounded-xl border p-3 flex flex-col items-center justify-center text-center cursor-pointer transition min-h-[165px] ${
                    isCustomPhoto
                      ? 'bg-emerald-950/40 border-emerald-400 ring-2 ring-emerald-400/40'
                      : 'bg-zinc-900/70 border-dashed border-zinc-600 hover:border-white'
                  }`}
                >
                  <div className="text-3xl mb-2">📸</div>
                  <div className="text-xs font-bold text-white">Su Jūsų nuotrauka</div>
                  <p className="text-[11px] text-zinc-400 mt-1">Individualus foto, logo ar užrašo dizainas</p>
                  {isCustomPhoto && <span className="mt-2 text-[10px] bg-emerald-500 text-black font-bold px-2 py-0.5 rounded-full">✓ Pasirinkta</span>}
                </div>

                {TEMPLATES.map((t) => {
                  const active = !isCustomPhoto && selectedTemplate === t.name;
                  return (
                    <div
                      key={t.id}
                      onClick={() => { setIsCustomPhoto(false); setSelectedTemplate(t.name); }}
                      className={`group relative rounded-xl border overflow-hidden cursor-pointer transition flex flex-col ${
                        active
                          ? 'bg-zinc-900 border-white ring-2 ring-white/40'
                          : 'bg-zinc-950 border-zinc-800 hover:border-zinc-500'
                      }`}
                    >
                      <div className="relative h-32 w-full bg-black">
                        <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setZoomImg(t.img); }}
                          title="Padidinti šabloną"
                          className="absolute top-1.5 right-1.5 bg-black/75 hover:bg-black text-white text-[11px] w-6 h-6 rounded-full flex items-center justify-center border border-zinc-700"
                        >
                          🔍
                        </button>
                        {active && (
                          <span className="absolute top-1.5 left-1.5 bg-emerald-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                            ✓
                          </span>
                        )}
                      </div>
                      <div className="p-2 text-[11px] font-medium text-zinc-200 leading-tight flex-1 flex items-center">
                        {t.name}
                      </div>
                    </div>
                  );
                })}
              </div>

              {isCustomPhoto && (
                <div className="mt-4 bg-emerald-950/30 border border-emerald-700/60 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-bold text-emerald-300">📸 Užsakymas su Jūsų nuotrauka ar logotipu:</div>
                  <p className="text-xs text-zinc-300">Apačioje paspaudus <strong>„Siųsti per Facebook“</strong> arba <strong>„Siųsti per Instagram“</strong>, tiesiog prisekite savo nuotrauką pokalbio lange – mes paruošime maketą!</p>
                  <input
                    type="text"
                    placeholder="Trumpai aprašykite, kokia nuotrauka ar užrašas bus (nebūtina)"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    className="w-full bg-black border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white mt-1"
                  />
                </div>
              )}
            </div>

                        <div className="pt-6 border-t border-zinc-900">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <h3 className="font-bold text-white text-sm">2 žingsnis: Pasirinkite kvapo aromatą</h3>
                <span className="text-xs text-emerald-400 font-medium">Pasirinkta: {selectedAroma.name}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 mb-4">
                {AROMAS.map((a) => (
                  <button
                    key={a.name}
                    type="button"
                    onClick={() => setSelectedAroma(a)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                      selectedAroma.name === a.name
                        ? 'bg-zinc-900 border-white text-white shadow-md'
                        : 'bg-zinc-950 border-zinc-800/90 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center justify-between">
                      <span>{a.name}</span>
                      {selectedAroma.name === a.name && <span className="text-emerald-400">✓</span>}
                    </div>
                  </button>
                ))}
              </div>
              <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4 text-xs text-zinc-300">
                <strong className="text-white">{selectedAroma.name}:</strong> {selectedAroma.desc}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-zinc-900">
              <div>
                <h3 className="font-bold text-white mb-3 text-sm">3 žingsnis: Pasirinkite akcento spalvą</h3>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setColor(c.name)}
                      className={`flex items-center gap-2 text-xs px-3 py-2 rounded-xl border transition cursor-pointer ${
                        color === c.name
                          ? 'bg-zinc-900 border-white text-white font-bold'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-600'
                      }`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ background: c.hex }} />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-white mb-3 text-sm">4 žingsnis: Automobilio modelis / užrašas (nebūtina)</h3>
                <input
                  type="text"
                  placeholder="Pvz., Audi A6 / VW Multivan / BMW E60"
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-700 p-4 rounded-xl flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="text-xs text-zinc-300 space-y-1">
                <div>Dizainas: <strong className="text-white">{isCustomPhoto ? '📸 Su Jūsų nuotrauka' : selectedTemplate}</strong> • Aromatas: <strong className="text-emerald-400">{selectedAroma.name}</strong></div>
                <div>Spalva: <strong className="text-white">{color}</strong> {carModel && <>• Modelis: <strong className="text-white">{carModel}</strong></>} • Kaina: <strong className="text-emerald-400">15 €</strong></div>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button type="button" onClick={copyOrderText} className="text-xs bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-white font-semibold px-4 py-2.5 rounded-lg cursor-pointer">
                  📋 Kopijuoti užsakymą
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
