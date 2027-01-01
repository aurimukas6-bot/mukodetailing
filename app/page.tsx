"use client";
import React, { useState } from 'react';
import { Sparkles, MapPin, Instagram, Facebook, SlidersHorizontal, Wrench, Car, ShieldCheck, Lightbulb, Disc, Paintbrush, Cpu, Droplets } from 'lucide-react';

const SERVICES = [
  { icon: Droplets, title: 'Sausas salono valymas', desc: 'Kruopštus salono dulkių, kilimėlių, panelės ir sunkiai pasiekiamų vietų išvalymas.' },
  { icon: Lightbulb, title: 'Lempų poliravimas', desc: 'Pageltusių ir subraižytų žibintų atnaujinimas, skaidrumo ir apšvietimo atstatymas.' },
  { icon: Disc, title: 'Ratų kosmetinis remontas', desc: 'Ratlankių pabraižymų tvarkymas, atnaujinimas ir estetinės išvaizdos grąžinimas.' },
  { icon: Paintbrush, title: 'Smulkūs dažymo darbai', desc: 'Lokalių kėbulo defektų, įbrėžimų ir smulkių pažeidimų paruošimas bei dažymas.' },
  { icon: Car, title: 'Tiuning elementų montavimas', desc: 'Spoilerių, slenksčių, grotelių ir kitų išorės ar vidaus stiliaus detalių montavimas.' },
  { icon: Cpu, title: 'Android sistemų montavimas', desc: 'Modernių multimedijos ekranų, galinio vaizdo kamerų ir CarPlay/Android Auto diegimas.' },
  { icon: Wrench, title: 'Smulkūs remonto darbai', desc: 'Įvairūs kasdieniai automobilio techniniai ir eksploataciniai tvarkymo darbai.' },
  { icon: ShieldCheck, title: 'Sezoninis ratų keitimas ir saugojimas', desc: 'Paruoštų sezoninių ratų keitimas (be balansavimo) su galimybe juos saugoti pas mus.' },
];

const SHAPES = ['Klasikinė eglutė', 'Stačiakampis su karūna', 'Apskritimas su spidometru', 'Karūna', 'Skydas', 'Anglies pluošto juostelė', 'Automobilio siluetas', 'Šešiakampis', 'Lašantis siluetas', 'Ratlankis', 'Poliravimo mašinėlė'];

export default function Home() {
  const [pos, setPos] = useState(50);

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans">
      <nav className="border-b border-zinc-800 bg-black/90 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-black text-xl tracking-wider uppercase">
            <span className="text-white">Muk<span className="text-zinc-400">O</span></span> <span className="text-zinc-400 font-light text-base">detailing</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-zinc-400">
            <a href="#darbai" className="hover:text-white">Darbai</a>
            <a href="#paslaugos" className="hover:text-white">Paslaugos</a>
            <a href="#kvapukai" className="hover:text-white">Kvapukai</a>
          </div>
          <div className="flex gap-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-lg text-xs">
              <Instagram className="w-4 h-4" /> Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 bg-white text-black px-3 py-1.5 rounded-lg text-xs font-bold">
              <Facebook className="w-4 h-4" /> Facebook
            </a>
          </div>
        </div>
      </nav>

      <header className="py-20 px-4 text-center border-b border-zinc-900">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs">
            <MapPin className="w-3.5 h-3.5" /> Lentvaris, Lietuva
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white">MUK<span className="text-zinc-400">O</span> DETAILING</h1>
          <p className="text-zinc-400 max-w-xl mx-auto">Automobilio estetika, smulkūs remonto bei dažymo darbai, tiuningas ir individualūs kvapukai. Susipažinkite su mūsų atliktais darbais.</p>
          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="bg-white text-black font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2">
              <Facebook className="w-4 h-4" /> Susisiekti per Facebook
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bg-zinc-900 border border-zinc-700 text-white font-semibold px-6 py-3 rounded-xl text-sm flex items-center gap-2">
              <Instagram className="w-4 h-4" /> Rašyti Instagram
            </a>
          </div>
        </div>
      </header>

      <section id="darbai" className="py-16 px-4 max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Atlikti darbai ir rezultatai</h2>
        <p className="text-zinc-400 text-sm mb-6 flex items-center gap-1.5"><SlidersHorizontal className="w-4 h-4" /> Stumdykite slankiklį, kad pamatytumėte skirtumą prieš ir po</p>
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
          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-900">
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
            {SERVICES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-black border border-zinc-800 p-6 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4"><Icon className="w-5 h-5" /></div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="kvapukai" className="py-16 px-4 max-w-6xl mx-auto">
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
          <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Firminė atributika</span>
          <h2 className="text-2xl md:text-3xl font-bold mt-1 mb-2">Automobilių kvapukai pagal šablonus</h2>
          <p className="text-zinc-400 text-sm mb-8">Gaminame išskirtinius pakabinamus automobilių kvapukus su MukO detailing stilistika arba pritaikytus jūsų automobilio modeliui.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-black border border-zinc-800 p-6 rounded-2xl">
              <h3 className="font-bold mb-3 flex items-center gap-2"><Sparkles className="w-4 h-4" /> 11 firminių formų šablonų</h3>
              <p className="text-xs text-zinc-400 mb-4">Juodos, baltos ir raudonos spalvų dizaino formos:</p>
              <div className="flex flex-wrap gap-2">
                {SHAPES.map((s, i) => (<span key={i} className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md">{s}</span>))}
              </div>
            </div>
            <div className="bg-black border border-zinc-800 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="font-bold mb-3 flex items-center gap-2"><Car className="w-4 h-4" /> Individualus dizainas su jūsų automobiliu</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-4">Kvapukas su jūsų automobilio marke, modeliu (pvz., VW Multivan, BMW ir kt.) bei pasirinkta fono spalva (mėlyna, raudona, balta, violetine, žalia, geltona, žydra, oranžine ar rožine).</p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-xs bg-white text-black font-bold px-4 py-2.5 rounded-lg">Užsakyti per Facebook</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-xs bg-zinc-900 border border-zinc-700 text-white font-semibold px-4 py-2.5 rounded-lg">Užsakyti per Instagram</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 py-12 px-4 text-center space-y-4">
        <div className="font-black text-lg tracking-wider uppercase">
          <span className="text-white">Muk<span className="text-zinc-400">O</span></span> <span className="text-zinc-500 font-light text-sm">detailing</span>
        </div>
        <div className="flex justify-center items-center gap-2 text-sm text-zinc-400">
          <MapPin className="w-4 h-4 text-white" />
          <span>Lentvaris, Trakų raj.</span>
        </div>
        <div className="flex justify-center gap-4 pt-2">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white text-sm underline">Facebook: mukodetailing</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white text-sm underline">Instagram: @mukodetailing</a>
        </div>
        <p className="text-xs text-zinc-600 pt-4">© {new Date().getFullYear()} MukO detailing. Visos teisės saugomos.</p>
      </footer>
    </div>
  );
}
