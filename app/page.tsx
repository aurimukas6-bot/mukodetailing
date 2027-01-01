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

const SHAPES = ['Klasikinė eglutė', 'Stačiakampis su karūna', 'Apskritimas su spidometru', 'Karūna', 'Skydas', 'Anglies pluošto juostelė', 'Automobilio siluetas', 'Šešiakampis', 'Lašantis siluetas', 'Ratlankis', 'Poliravimo mašinėlė'];
const COLORS = [
  { name: 'Mėlyna', hex: '#2563eb' }, { name: 'Raudona', hex: '#dc2626' }, { name: 'Balta', hex: '#e4e4e7' },
  { name: 'Violetinė', hex: '#7c3aed' }, { name: 'Žalia', hex: '#16a34a' }, { name: 'Oranžinė', hex: '#ea580c' }
];

export default function Home() {
  const [pos, setPos] = useState(50);
  const [scentColor, setScentColor] = useState(COLORS[0]);
  const [carInput, setCarInput] = useState('VW MULTIVAN');

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 font-sans">
      <nav className="border-b border-zinc-800/80 bg-black/85 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="MukO logo" className="h-9 w-auto object-contain" />
            <span className="font-black text-lg tracking-wider uppercase hidden sm:inline">Muk<span className="text-zinc-400">O</span> <span className="font-light text-sm text-zinc-400">detailing</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-zinc-400">
            <a href="#darbai" className="hover:text-white transition">Darbai ir rezultatai</a>
            <a href="#paslaugos" className="hover:text-white transition">Paslaugos</a>
            <a href="#kvapukai" className="hover:text-white transition">Kvapukai</a>
          </div>
          <div className="flex gap-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-3.5 py-1.5 rounded-lg text-xs transition">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="bg-gradient-to-r from-zinc-200 to-white text-black px-3.5 py-1.5 rounded-lg text-xs font-bold transition">Facebook</a>
          </div>
        </div>
      </nav>

      <header className="py-20 px-4 text-center border-b border-zinc-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800/30 via-black to-black">
        <div className="max-w-3xl mx-auto space-y-6">
          <img src="/logo.png" alt="MukO detailing" className="h-28 md:h-36 mx-auto object-contain drop-shadow-[0_0_25px_rgba(255,255,255,0.15)]" />
          <div className="inline-block px-4 py-1 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-xs text-zinc-300">📍 Lentvaris, Lietuva</div>
          <p className="text-zinc-400 max-w-xl mx-auto text-base md:text-lg leading-relaxed">Automobilio estetika, smulkūs remonto bei dažymo darbai, tiuningas ir individualūs kvapukai. Susipažinkite su mūsų atliktais darbais.</p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="bg-gradient-to-r from-zinc-200 to-white text-black font-bold px-7 py-3.5 rounded-xl text-sm shadow-lg shadow-white/10">Susisiekti per Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold px-7 py-3.5 rounded-xl text-sm">Rašyti Instagram</a>
          </div>
        </div>
      </header>

      <section id="darbai" className="py-16 px-4 max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">Atlikti darbai ir rezultatai</h2>
        <p className="text-zinc-400 text-sm mb-6">↔ Stumdykite slankiklį, kad pamatytumėte skirtumą prieš ir po</p>
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="relative h-80 md:h-[420px] w-full select-none overflow-hidden">
            <img src="https://unsplash.com" alt="Po" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute top-4 right-4 bg-white text-black text-xs font-black px-3 py-1 rounded">PO</span>
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <img src="https://unsplash.com" alt="Prieš" className="absolute inset-0 w-full h-full object-cover grayscale" />
              <span className="absolute top-4 left-4 bg-black/85 text-white text-xs font-bold px-3 py-1 rounded border border-zinc-700">PRIEŠ</span>
            </div>
            <div className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none" style={{ left: `${pos}%` }}>
              <div className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center shadow-lg -ml-[18px] top-1/2 -translate-y-1/2 relative font-bold text-xs">↔</div>
            </div>
            <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(Number(e.target.value))} className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" />
          </div>
          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-900">
            <div>
              <h3 className="font-bold">Kėbulo atnaujinimas ir detalių paruošimas</h3>
              <p className="text-xs text-zinc-400">Daugiau darbų nuotraukų rasite mūsų Instagram ir Facebook paskyrose.</p>
            </div>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-xs bg-zinc-900 border border-zinc-700 px-4 py-2 rounded-lg shrink-0">@mukodetailing →</a>
          </div>
        </div>
      </section>

      <section id="paslaugos" className="py-16 px-4 bg-zinc-950/80 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">Atliekami darbai</h2>
          <p className="text-zinc-400 text-sm mb-10">Dėl konkretaus darbo apimties ir laiko susisiekite žinute.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((item, idx) => (
              <div key={idx} className="bg-gradient-to-b from-zinc-900/60 to-black border border-zinc-800/90 hover:border-zinc-600 p-6 rounded-2xl transition">
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

            <section id="kvapukai" className="py-16 px-4 max-w-6xl mx-auto">
        <div className="bg-gradient-to-br from-zinc-900/70 via-zinc-950 to-black border border-zinc-800 rounded-3xl p-8">
          <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Firminė atributika</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-1 mb-2">Automobilių kvapukai pagal šablonus</h2>
          <p className="text-zinc-400 text-sm mb-8">Išsirinkite patinkančią formą arba užsisakykite individualų kvapuką su savo automobilio marke, modeliu ir pasirinkta spalva:</p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-black border border-zinc-800 rounded-2xl p-4 text-center flex flex-col justify-between">
              <img src="/sablonai1.png" alt="11 firminių formų" className="w-full h-auto rounded-xl object-contain" />
              <p className="text-xs text-zinc-300 mt-3 font-semibold">1. Firminių formų šablonai (11 variantų)</p>
            </div>
            <div className="bg-black border border-zinc-800 rounded-2xl p-4 text-center flex flex-col justify-between">
              <img src="/sablonai2.png" alt="Audi modelių šablonai" className="w-full h-auto rounded-xl object-contain" />
              <p className="text-xs text-zinc-300 mt-3 font-semibold">2. Vardiniai su modeliu (pvz., Audi S / RS)</p>
            </div>
            <div className="bg-black border border-zinc-800 rounded-2xl p-4 text-center flex flex-col justify-between">
              <img src="/sablonai3.png" alt="VW Multivan spalvų pasirinkimas" className="w-full h-auto rounded-xl object-contain" />
              <p className="text-xs text-zinc-300 mt-3 font-semibold">3. Individualus dizainas ir spalvos (pvz., VW)</p>
            </div>
          </div>

          <div className="bg-black/80 border border-zinc-800 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-white">Norite užsisakyti patikusį šabloną?</h3>
              <p className="text-xs text-zinc-400 mt-1">Parašykite mums pasirinkto šablono formą arba savo automobilio markę, modelį ir norimą spalvą.</p>
            </div>
            <div className="flex gap-3 shrink-0">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-xs bg-white text-black font-bold px-5 py-3 rounded-xl hover:bg-zinc-200 transition">Užsakyti per Facebook</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-xs bg-zinc-900 border border-zinc-700 text-white font-semibold px-5 py-3 rounded-xl hover:bg-zinc-800 transition">Užsakyti per Instagram</a>
            </div>
          </div>
        </div>
      </section>

        <div className="bg-gradient-to-br from-zinc-900/70 via-zinc-950 to-black border border-zinc-800 rounded-3xl p-8">
          <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Firminė atributika</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-1 mb-2">Automobilių kvapukai pagal šablonus</h2>
          <p className="text-zinc-400 text-sm mb-8">Išbandykite, kaip atrodys vardinis kvapukas su jūsų automobilio modeliu ir pasirinkta fono spalva:</p>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-5">
              <div className="bg-black/80 border border-zinc-800 p-5 rounded-2xl">
                <h3 className="font-bold mb-2 text-sm">1. 11 firminių formų šablonų</h3>
                <div className="flex flex-wrap gap-1.5">
                  {SHAPES.map((s, i) => (<span key={i} className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md">{s}</span>))}
                </div>
              </div>
              <div className="bg-black/80 border border-zinc-800 p-5 rounded-2xl space-y-3">
                <h3 className="font-bold text-sm">2. Pasimatuokite savo automobilio kvapuką:</h3>
                <input type="text" value={carInput} onChange={(e) => setCarInput(e.target.value.toUpperCase())} placeholder="Įrašykite modelį (pvz. BMW E60)" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-xs text-white" />
                <div className="flex gap-2">
                                    {COLORS.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setScentColor(c)}
                      className="w-7 h-7 rounded-full border-2 transition"
                      style={{
                        backgroundColor: c.hex,
                        borderColor: scentColor.name === c.name ? '#fff' : 'transparent',
                      }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div
                className="w-48 h-64 rounded-2xl border-2 border-zinc-700 flex flex-col items-center justify-between p-5 shadow-2xl transition-all"
                style={{
                  background: `radial-gradient(circle, ${scentColor.hex}66 0%, #09090b 85%)`,
                }}
              >
                <img src="/logo.png" alt="MukO" className="h-14 object-contain mt-2" />
                <div className="text-center">
                  <div className="text-xs text-zinc-400 uppercase tracking-widest">Modelis</div>
                  <div className="font-black text-white text-sm mt-0.5">{carInput || 'JŪSŲ MODELIS'}</div>
                </div>
                <div className="flex gap-2 w-full">
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex-1 text-center text-[11px] bg-white text-black font-bold py-1.5 rounded-lg">FB</a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex-1 text-center text-[11px] bg-zinc-900 border border-zinc-700 text-white font-semibold py-1.5 rounded-lg">IG</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 py-12 px-4 text-center space-y-4">
        <div className="font-black text-lg tracking-wider uppercase">
          <span className="text-white">Muk<span className="text-zinc-400">O</span></span>{' '}
          <span className="text-zinc-500 font-light text-sm">detailing</span>
        </div>
        <div className="text-sm text-zinc-400">📍 Lentvaris, Trakų raj.</div>
        <div className="flex justify-center gap-4 pt-2">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white text-sm underline">Facebook: mukodetailing</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white text-sm underline">Instagram: @mukodetailing</a>
        </div>
        <p className="text-xs text-zinc-600 pt-4">© 2027 MukO detailing. Visos teisės saugomos.</p>
      </footer>
    </div>
  );
}
