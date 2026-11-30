import React from "react";
import Image from "next/image";
import { Star, ShieldCheck, Truck, ArrowRight, CheckCircle2 } from "lucide-react";

export default function AvailableOn() {
  return (
    <section className="py-20 bg-[#FAF9F6] border-y border-slate-200/60 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-gradient-to-r from-amber-100/40 via-sky-100/40 to-amber-100/40 blur-3xl rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-[2rem] border border-slate-200/70 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col lg:flex-row items-stretch">
          
          {/* Left Side: Product Showcase (Visual Focus) */}
          <div className="lg:w-5/12 bg-slate-50/50 p-10 flex items-center justify-center relative overflow-hidden group">
            {/* Soft backdrop circle */}
            <div className="absolute w-64 h-64 bg-white rounded-full shadow-2xl shadow-slate-200/50 transform group-hover:scale-105 transition-transform duration-700"></div>
            
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 drop-shadow-2xl z-10 transform group-hover:-translate-y-2 transition-transform duration-500">
              <Image
                src="/images/buffalo_ghee_single.png"
                alt="Dairy Cool Farm Buffalo Bilona Ghee on Amazon"
                fill
                className="object-cover rounded-xl"
                priority
              />
              
              {/* Trust Badge Floating */}
              <div className="absolute -bottom-4 -right-4 bg-white text-slate-900 text-xs font-bold px-4 py-2 rounded-xl shadow-lg border border-slate-100 flex items-center gap-1.5 animate-bounce-slow">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>4.9 Rated</span>
              </div>
            </div>
          </div>

          {/* Right Side: Content & CTA */}
          <div className="lg:w-7/12 p-8 sm:p-12 lg:p-16 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-100">
            
            {/* Amazon Official Logo Box */}
            <div className="mb-6 inline-flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm w-fit">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest border-r border-slate-200 pr-3">Partner</span>
              <div className="relative h-6 w-20 sm:w-24">
                <Image
                  src="/images/amazon.jpg"
                  alt="Amazon India"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-slate-900 leading-[1.15] tracking-tight mb-4">
              Now Available <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-400">On Amazon.in</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
              Enjoy the convenience of Amazon's reliable delivery network. Get authentic Dairy Cool Farm Buffalo Bilona Ghee shipped anywhere in India with secure, damage-free packaging.
            </p>

            {/* Value Propositions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: <Truck className="w-4 h-4 text-slate-700" />, text: "Free Prime Shipping" },
                { icon: <ShieldCheck className="w-4 h-4 text-slate-700" />, text: "100% Purchase Protection" },
                { icon: <CheckCircle2 className="w-4 h-4 text-slate-700" />, text: "Authentic Product Guarantee" },
                { icon: <Star className="w-4 h-4 text-slate-700" />, text: "Genuine Customer Reviews" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 bg-slate-50 px-3 py-2.5 rounded-lg border border-slate-100">
                  <div className="bg-white p-1 rounded-md shadow-sm border border-slate-100 shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold text-slate-700">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="https://www.amazon.in/dp/B0GN2WVHZK?th=1"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FF9900] hover:bg-[#ffaa33] text-slate-900 font-extrabold text-sm px-8 py-4 rounded-xl transition-all duration-300 shadow-[0_8px_20px_-6px_rgba(255,153,0,0.5)] hover:-translate-y-1 hover:shadow-[0_12px_25px_-6px_rgba(255,153,0,0.6)]"
              >
                <span>Buy Now on Amazon</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <span className="text-xs text-slate-400 font-medium">In Stock & Ready to Ship</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
