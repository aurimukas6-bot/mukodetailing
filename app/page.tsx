"use client";
import React, { useState } from 'react';

const SERVICES = [
  { img: '/paslauga1.jpg', title: 'Sausas salono valymas', desc: 'Kruopštus salono dulkių, kilimėlių, panelės ir sunkiai pasiekiamų vietų išvalymas.' },
  { img: '/paslauga2.jpg', title: 'Lempų poliravimas', price: '40 €', desc: 'Pageltusių ir subraižytų žibintų atnaujinimas, skaidrumo ir apšvietimo atstatymas.' },
  { img: '/paslauga1.jpg', title: 'Dviejų etapų poliravimas', price: 'nuo 150 €', desc: 'Gilus kėbulo įbrėžimų šalinimas ir maksimalaus blizgesio atstatymas dviem etapais.' },
  { img: '/paslauga3.jpg', title: 'Ratų kosmetinis remontas', price: 'nuo 80 €', desc: 'Ratlankių pabraižymų tvarkymas, atnaujinimas ir estetinės išvaizdos grąžinimas.' },
  { img: '/paslauga5.jpg', title: 'Tiuning elementų montavimas', desc: 'Spoilerių, slenksčių, grotelių ir kitų išorės ar vidaus stiliaus detalių montavimas.' },
  { img: '/paslauga6.jpg', title: 'Android sistemų montavimas', price: 'nuo 50 €', desc: 'Modernių multimedijos ekranų, galinio vaizdo kamerų ir CarPlay/Android Auto diegimas.' },
  { img: '/paslauga7.jpg', title: 'Smulkūs remonto darbai', desc: 'Įvairūs kasdieniai automobilio techniniai ir eksploataciniai tvarkymo darbai.' },
  { img: '/paslauga8.jpg', title: 'Sezoninis ratų keitimas ir saugojimas', price: 'nuo 35 €', desc: 'Paruoštų sezoninių ratų keitimas (be balansavimo) su galimybe juos saugoti pas mus.' },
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

  const [regService, setRegService] = useState(SERVICES[0].title);
  const [regCar, setRegCar] = useState('');
  const [regDate, setRegDate] = useState('');
  const [regNote, setRegNote] = useState('');

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.origin : 'https://mukodetailing.lt';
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

  const copyServiceRegText = () => {
    const text = `Sveiki! Norėčiau užsiregistruoti / pasitarti dėl paslaugos MukO detailing:\n• Paslauga: ${regService}${regCar ? `\n• Automobilis: ${regCar}` : ''}${regDate ? `\n• Pageidaujamas laikas: ${regDate}` : ''}${regNote ? `\n• Komentaras: ${regNote}` : ''}\n(Prisegu automobilio / defekto nuotrauką įvertinimui)`;
    navigator.clipboard.writeText(text);
    setCopiedMsg('Užklausos tekstas nukopijuotas! Įklijuokite jį į žinutę ir prisekite nuotrauką.');
    setTimeout(() => setCopiedMsg(''), 5000);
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
    <div className="min-h-screen bg-[#070709] text-zinc-100 font-sans selection:bg-amber-500 selection:text-black">
      <nav className="border-b border-white/10 bg-[#070709]/85 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-28 md:h-32 flex items-center justify-between">
          <a href="#" className="flex items-center">
            <img src="/logo.png" alt="MukO detailing" className="h-24 md:h-28 w-auto object-contain drop-shadow-[0_0_15px_rgba(245,158,11,0.15)]" />
          </a>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
            <a href="#paslaugos" className="hover:text-amber-400 transition">Paslaugos</a>
            <a href="#galerija" className="hover:text-amber-400 transition">Darbų galerija</a>
            <a href="#pries-po" className="hover:text-amber-400 transition">Prieš ir Po</a>
            <a href="#kvapukai" className="hover:text-amber-400 transition">Kvapukai</a>
          </div>
          <div className="flex gap-2">
            <button onClick={handleShare} className="bg-white/5 hover:bg-white/10 border border-white/15 px-3 py-2 rounded-xl text-xs text-zinc-200 transition cursor-pointer">
              🔗 Dalintis
            </button>
            <a href={IG_MSG} target="_blank" rel="noreferrer" className="bg-white/5 hover:bg-white/10 border border-white/15 px-3 py-2 rounded-xl text-xs transition">Instagram</a>
            <a href={FB_MSG} target="_blank" rel="noreferrer" className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black px-3.5 py-2 rounded-xl text-xs font-extrabold shadow-lg shadow-amber-500/20 transition">Facebook</a>
          </div>
        </div>
      </nav>

      {zoomImg && (
        <div onClick={() => setZoomImg(null)} className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out">
          <button onClick={() => setZoomImg(null)} className="absolute top-5 right-5 bg-white/10 hover:bg-white/20 text-white w-10 h-10 rounded-full font-bold text-lg cursor-pointer">✕</button>
          <img src={zoomImg} alt="Padidinta nuotrauka" className="max-w-full max-h-[90vh] rounded-2xl object-contain border border-white/15 shadow-2xl" />
        </div>
      )}

      {copiedMsg && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-amber-500 text-black text-xs font-extrabold px-5 py-3 rounded-full shadow-2xl text-center">
          ✓ {copiedMsg}
        </div>
      )}

      <header className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.14),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.08),transparent_50%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 relative flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-center lg:text-left">
            <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-amber-400 font-bold bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 rounded-full">
              📍 Lentvaris • Trakų raj.
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Automobilių estetika, remontas ir <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">individualūs kvapukai</span>
            </h1>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Profesionalus kėbulo bei žibintų poliravimas, salono valymas, ratlankių kosmetinis remontas, Android sistemų montavimas ir rankų darbo kvapukai pagal jūsų automobilį.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
              <a href="#paslaugos" className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-extrabold text-xs px-6 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition">
                Paslaugos ir registracija ↓
              </a>
              <a href="#kvapukai" className="bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition">
                🌿 Susikurti kvapuką (15 €)
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 w-full max-w-md shrink-0">
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
              <div className="text-2xl font-extrabold text-amber-400">8</div>
              <div className="text-[11px] text-zinc-400 mt-1">Paslaugų kryptys</div>
            </div>
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
              <div className="text-2xl font-extrabold text-amber-400">34</div>
              <div className="text-[11px] text-zinc-400 mt-1">Kvapukų šablonai</div>
            </div>
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
              <div className="text-2xl font-extrabold text-amber-400">12</div>
              <div className="text-[11px] text-zinc-400 mt-1">Prabangių aromatų</div>
            </div>
          </div>
        </div>
      </header>

      <section id="paslaugos" className="py-16 px-4 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Kainoraštis ir darbai</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">Atliekami darbai</h2>
            <p className="text-zinc-400 text-sm mt-1">Dėl konkretaus darbo apimties ir laiko užpildykite užklausą apačioje arba parašykite mums.</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a href={FB_PAGE} target="_blank" rel="noreferrer" className="text-xs bg-white text-black font-bold px-4 py-2.5 rounded-xl hover:bg-zinc-200 transition">Facebook puslapis →</a>
            <a href={IG_PAGE} target="_blank" rel="noreferrer" className="text-xs bg-white/5 border border-white/15 text-white px-4 py-2.5 rounded-xl hover:bg-white/10 transition">Instagram profilis →</a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((item, idx) => (
            <div key={idx} className="group bg-zinc-900/50 border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-amber-400/50 hover:shadow-[0_10px_30px_rgba(245,158,11,0.08)] transition relative">
              {item.price && (
                <span className="absolute top-3 right-3 z-10 bg-gradient-to-r from-amber-400 to-amber-500 text-black text-xs font-extrabold px-3 py-1 rounded-full shadow-lg">
                  {item.price}
                </span>
              )}
              <div className="overflow-hidden h-44 border-b border-white/10">
                <img src={item.img} alt={item.title} onClick={() => setZoomImg(item.img)} className="w-full h-full object-cover group-hover:scale-105 transition duration-500 cursor-zoom-in" />
              </div>
              <div className="p-5 flex-1">
                <h3 className="font-bold mb-2 text-white text-sm group-hover:text-amber-300 transition">{item.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-gradient-to-b from-zinc-900/90 to-zinc-950 border border-amber-400/30 rounded-3xl p-6 md:p-8 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Greita registracija ir įvertinimas</span>
            <span className="text-xs text-zinc-400">📸 Galite pridėti defekto / automobilio foto žinutėje</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Užsiregistruokite darbams arba atsiųskite nuotrauką įvertinimui</h3>
          <p className="text-xs text-zinc-400 mb-6">Pasirinkite dominančią paslaugą, įrašykite automobilio duomenis – sugeneruosime paruoštą žinutę, kurią galėsite išsiųsti kartu su nuotraukomis.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1.5">1. Pasirinkite paslaugą</label>
              <select
                value={regService}
                onChange={(e) => setRegService(e.target.value)}
                className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-amber-400 outline-none"
              >
                {SERVICES.map((s) => (
                  <option key={s.title} value={s.price ? `${s.title} (${s.price})` : s.title}>
                    {s.title} {s.price ? `(${s.price})` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1.5">2. Automobilio markė / modelis</label>
              <input
                type="text"
                placeholder="Pvz., BMW F10 / Audi A6"
                value={regCar}
                onChange={(e) => setRegCar(e.target.value)}
                className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-amber-400 outline-none"
              />
            </div>

            <div>
