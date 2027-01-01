"use client";
import React, { useState } from 'react';

const SERVICES = [
  { icon: '✨', title: 'Sausas salono valymas', desc: 'Kruopštus salono dulkių, kilimėlių, panelės ir sunkiai pasiekiamų vietų išvalymas.' },
  { icon: '💡', title: 'Lempų poliravimas', desc: 'Pageltusių ir subraižytų žibintų atnaujinimas, skaidrumo ir apšvietimo atstatymas.' },
  { icon: '🛞', title: 'Ratų kosmetinis remontas', desc: 'Ratlankių pabraižymų tvarkymas, atnaujinimas ir estetinės išvaizdos grąžinimas.' },
  { icon: '🎨', title: 'Smulkūs dažymo darbai', desc: 'Lokalių kėbulo defektų, įbrėžimų ir smulkių pažeidimų paruošimas bei dažymas.' },
  { icon: '🏎️', title: 'Tiuning elementų montavimas', desc: 'Spoilerių, slenksčių, grotelių ir kitų išorės ar vidaus stiliaus detalių montavimas.' },
  { icon: '📱', title: 'Android sistemų montavimas', desc: 'Modernių multimedijos ekranų, galinio vaizdo kamerų ir CarPlay/Android Auto diegimas.' },
  { icon: '🔧', title: 'Smulkūs remonto darbai', desc: 'Įvairūs kasdieniai automobilio techniniai ir eksploataciniai tvarkymo darbai.' },
  { icon: '🔄', title: 'Sezoninis ratų keitimas ir saugojimas', desc: 'Paruoštų sezoninių ratų keitimas (be balansavimo) su galimybe juos saugoti pas mus.' },
];

const SHAPES = [
  '1. Klasikinė eglutė', '2. Stačiakampis su karūna', '3. Apskritimas su spidometru',
  '4. Karūna', '5. Skydas', '6. Anglies pluošto juostelė', '7. Automobilio siluetas',
  '8. Šešiakampis', '9. Lašantis siluetas', '10. Ratlankis', '11. Poliravimo mašinėlė'
];

export default function Home() {
  const [pos, setPos] = useState(50);
  const [selectedShape, setSelectedShape] = useState(SHAPES[0]);
  const [carModel, setCarModel] = useState('');
  const [color, setColor] = useState('Mėlyna');

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans">
      <nav className="border-b border-zinc-800 bg-black/90 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="MukO" className="h-9 w-auto object-contain" />
            <span className="font-black text-lg tracking-wider uppercase hidden sm:inline">Muk<span className="text-zinc-400">O</span> <span className="font-light text-sm text-zinc-400">detailing</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-zinc-400">
            <a href="#darbai" className="hover:text-white">Darbai</a>
            <a href="#paslaugos" className="hover:text-white">Paslaugos</a>
            <a href="#kvapukai" className="hover:text-white">Kvapukai</a>
          </div>
          <div className="flex gap-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-lg text-xs">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="bg-white text-black px-3 py-1.5 rounded-lg text-xs font-bold">Facebook</a>
          </div>
        </div>
      </nav>

      <header className="py-16 px-4 text-center border-b border-zinc-900">
        <div className="max-w-3xl mx-auto space-y-5">
          <img src="/logo.png" alt="MukO detailing" className="h-28 md:h-36 mx-auto object-contain" />
          <div className="inline-block px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs">📍 Lentvaris, Lietuva</div>
          <p className="text-zinc-400 max-w-xl mx-auto">Automobilio estetika, smulkūs remonto bei dažymo darbai, tiuningas ir individualūs kvapukai. Susipažinkite su mūsų atliktais darbais.</p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="bg-white text-black font-bold px-6 py-3 rounded-xl text-sm">Susisiekti per Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-zinc-900 border border-zinc-700 text-white font-semibold px-6 py-3 rounded-xl text-sm">Rašyti Instagram</a>
          </div>
        </div>
      </header>
      <section id="darbai" className="py-16 px-4 max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Atlikti darbai ir rezultatai</h2>
        <p className="text-zinc-400 text-sm mb-6">↔ Stumdykite slankiklį, kad pamatytumėte skirtumą prieš ir po</p>
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden">
          <div className="relative h-80 md:h-96 w-full select-none overflow-hidden">
            <img src="https://unsplash.com" alt="Po" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute top-4 right-4 bg-white text-black text-xs font-black px-3 py-1 rounded">PO</span>
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <img src="https://unsplash.com" alt="Prieš" className="absolute inset-0 w-full h-full object-cover grayscale" />
              <span className="absolute top-4 left-4 bg-black/80 text-white text-xs font-bold px-3 py-1 rounded border border-zinc-700">PRIEŠ</span>
            </div>
            <div className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none" style={{ left: `${pos}%` }}>
              <div className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center shadow -ml-[18px] top-1/2 -translate-y-1/2 relative font-bold text-xs">↔</div>
            </div>
            <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(Number(e.target.value))} className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" />
          </div>
          <div className="p-5 flex justify-between items-center border-t border-zinc-900">
            <div>
              <h3 className="font-bold">Kėbulo atnaujinimas ir detalių paruošimas</h3>
              <p className="text-xs text-zinc-400">Daugiau darbų nuotraukų rasite mūsų Instagram ir Facebook paskyrose.</p>
            </div>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-xs bg-zinc-900 border border-zinc-700 px-3 py-2 rounded-lg shrink-0">@mukodetailing →</a>
          </div>
        </div>
      </section>

      <section id="paslaugos" className="py-16 px-4 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Atliekami darbai</h2>
          <p className="text-zinc-400 text-sm mb-10">Dėl konkretaus darbo apimties ir laiko susisiekite žinute.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((item, idx) => (
              <div key={idx} className="bg-black border border-zinc-800 p-6 rounded-2xl">
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kvapukai" className="py-16 px-4 max-w-6xl mx-auto">
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
          <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Firminė atributika</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-1 mb-2">Automobilių kvapukai pagal šablonus</h2>
          <p className="text-zinc-400 text-sm mb-8">Peržiūrėkite šablonus ir paspauskite ant norimos formos apačioje:</p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-black border border-zinc-800 rounded-2xl p-4 text-center">
              <img src="/sablonai1.png" alt="11 firminių formų" className="w-full h-auto rounded-xl object-contain" />
              <p className="text-xs text-zinc-300 mt-3 font-semibold">1. Firminių formų šablonai (11 variantų)</p>
            </div>
            <div className="bg-black border border-zinc-800 rounded-2xl p-4 text-center">
              <img src="/sablonai2.png" alt="Audi modeliai" className="w-full h-auto rounded-xl object-contain" />
              <p className="text-xs text-zinc-300 mt-3 font-semibold">2. Vardiniai su modeliu (pvz., Audi S / RS)</p>
            </div>
            <div className="bg-black border border-zinc-800 rounded-2xl p-4 text-center">
              <img src="/sablonai3.png" alt="VW Multivan spalvos" className="w-full h-auto rounded-xl object-contain" />
              <p className="text-xs text-zinc-300 mt-3 font-semibold">3. Individualus dizainas ir spalvos (pvz., VW)</p>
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

            <div className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-zinc-300">
                Jūsų pasirinkimas: <strong className="text-white">{selectedShape}</strong>
                {carModel && <> • Modelis: <strong className="text-white">{carModel}</strong></>}
                {' '}• Spalva: <strong className="text-white">{color}</strong>
              </div>
              <div className="flex gap-3 shrink-0">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-xs bg-white text-black font-bold px-4 py-2.5 rounded-lg">Užsakyti per Facebook</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-xs bg-zinc-950 border border-zinc-700 text-white font-semibold px-4 py-2.5 rounded-lg">Užsakyti per Instagram</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 py-12 px-4 text-center space-y-4">
        <img src="/logo.png" alt="MukO detailing" className="h-10 mx-auto object-contain opacity-80" />
        <div className="text-sm text-zinc-400">📍 Lentvaris, Trakų raj.</div>
        <div className="flex justify-center gap-4 text-sm text-zinc-400">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="underline">Facebook: mukodetailing</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="underline">Instagram: @mukodetailing</a>
        </div>
        <p className="text-xs text-zinc-600 pt-4">© 2027 MukO detailing. Visos teisės saugomos.</p>
      </footer>
    </div>
  );
}
