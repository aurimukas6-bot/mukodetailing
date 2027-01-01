"use client";

import React, { useState } from 'react';
import { 
  Sparkles, MapPin, Instagram, Facebook, SlidersHorizontal, 
  Wrench, Car, ShieldCheck, Lightbulb, Disc, Paintbrush, Cpu, Droplets
} from 'lucide-react';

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

const SCENT_SHAPES = [
  'Klasikinė eglutė', 'Stačiakampis su karūna', 'Apskritimas su spidometru', 
  'Karūna', 'Skydas', 'Anglies pluošto juostelė', 'Automobilio siluetas', 
  'Šešiakampis', 'Lašantis siluetas', 'Ratlankis', 'Poliravimo mašinėlė'
];

export default function MukoDetailing() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-zinc-300 selection:text-black">
      {/* Navigacija */}
      <nav className="border-b border-zinc-800/80 bg-black/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-black text-xl tracking-wider uppercase">
            <span className="text-white">Muk<span className="text-zinc-400">O</span></span>
            <span className="text-zinc-400 font-light text-base tracking-widest">detailing</span>
          </div>

          <div className="hidden md:flex gap-8 text-sm text-zinc-400">
            <a href="#darbai" className="hover:text-white transition">Darbai ir rezultatai</a>
            <a href="#paslaugos" className="hover:text-white transition">Paslaugos</a>
            <a href="#kvapukai" className="hover:text-white transition">Kvapukai</a>
          </div>

          <div className="flex items-center gap-2">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-3 py-1.5 rounded-lg text-xs font-medium transition"
            >
              <Instagram className="w-4 h-4 text-zinc-300" />
              <span className="hidden sm:inline">Instagram</span>
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1.5 bg-white hover:bg-zinc-200 text-black px-3 py-1.5 rounded-lg text-xs font-bold transition"
            >
              <Facebook className="w-4 h-4" />
              <span className="hidden sm:inline">Facebook</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero sekcija */}
      <header className="py-20 px-4 text-center border-b border-zinc-900 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs">
            <MapPin className="w-3.5 h-3.5 text-white" /> Lentvaris, Lietuva
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white">
            MUK<span className="text-zinc-400">O</span> DETAILING
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Automobilio estetika, smulkūs remonto bei dažymo darbai, tiuningas ir individualūs kvapukai. Susipažinkite su mūsų atliktais darbais.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer"
              className="bg-white hover:bg-zinc-200 text-black font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2 transition"
            >
              <Facebook className="w-4 h-4" /> Susisiekti per Facebook
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold px-6 py-3 rounded-xl text-sm flex items-center gap-2 transition"
            >
              <Instagram className="w-4 h-4" /> Rašyti Instagram
            </a>
          </div>
        </div>
      </header>

      {/* Darbai ir rezultatai (Prieš / Po) */}
      <section id="darbai" className="py-16 px-4 max-w-5xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Atlikti darbai ir rezultatai</h2>
          <p className="text-zinc-400 text-sm mt-1 flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-zinc-300" /> Stumdykite slankiklį, kad pamatytumėte skirtumą prieš ir po
          </p>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="relative h-80 md:h-96 w-full select-none overflow-hidden">
            {/* PO nuotrauka */}
            <img 
              src="https://unsplash.com" 
              alt="Po darbų" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute top-4 right-4 bg-white text-black text-xs font-black px-3 py-1 rounded">
              PO
            </span>

            {/* PRIEŠ nuotrauka */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img 
                src="https://unsplash.com" 
                alt="Prieš darbus" 
                className="absolute inset-0 w-full h-full object-cover grayscale"
              />
              <span className="absolute top-4 left-4 bg-black/80 text-white text-xs font-bold px-3 py-1 rounded border border-zinc-700">
                PRIEŠ
              </span>
            </div>

            {/* Slankiklio linija */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center shadow-lg -ml-[18px] top-1/2 -translate-y-1/2 relative font-bold text-xs">
                ↔
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>
          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-900">
            <div>
              <h3 className="font-bold text-white">Kėbulo atnaujinimas ir detalių paruošimas</h3>
              <p className="text-xs text-zinc-400">Daugiau kasdienių darbų nuotraukų ir vaizdo įrašų rasite mūsų Instagram ir Facebook paskyrose.</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-xs bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-3 py-2 rounded-lg text-white">
                @mukodetailing →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Paslaugų sąrašas */}
      <section id="paslaugos" className="py-16 px-4 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Atliekami darbai</h2>
          <p className="text-zinc-400 text-sm mb-10">Dėl konkretaus darbo apimties ir laiko susisiekite žinute.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-black border border-zinc-800/90 p-6 rounded-2xl hover:border-zinc-600 transition">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4 text-zinc-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

