import React from "react";
import Image from "next/image";
import { Star, ShieldCheck, Truck, ArrowRight, CheckCircle2 } from "lucide-react";

export default function AvailableOn() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-50 to-transparent pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-2 mb-10 max-w-2xl mx-auto">
          <span className="font-cursive text-xl text-amber-600 font-bold block">
            Nationwide Delivery
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-black text-slate-900 leading-tight">
            Now Available on <span className="text-[#FF9900]">Amazon</span>
          </h2>
        </div>

        {/* Premium Banner */}
        <div className="group bg-primary rounded-[2.5rem] overflow-hidden shadow-2xl relative transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(0,120,190,0.5)] hover:-translate-y-1">
          
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
            <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[140%] bg-white/10 rounded-full blur-3xl transform rotate-12"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent/20 rounded-full blur-[100px]"></div>
            <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-6 sm:p-8 lg:p-10 relative z-10">
            
            {/* Left: Content */}
            <div className="space-y-6 order-2 lg:order-1 text-center lg:text-left">
              
              {/* Amazon Logo Container JUST ABOVE IMAGE */}
              <div className="flex justify-center lg:justify-start">
                <div className="relative h-12 w-40 sm:w-48 bg-white rounded-2xl shadow-xl flex items-center justify-center p-2.5 transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src="/images/amazon.jpg"
                    alt="Amazon India Official Partner"
                    fill
                    className="object-contain p-2.5"
                    priority
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-serif font-bold text-white text-3xl sm:text-4xl leading-tight drop-shadow-sm">
                  Get Pure Bilona Ghee Delivered Faster
                </h3>
                <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                  Enjoy the convenience of Amazon's reliable delivery network. Get authentic Dairy Cool Buffalo Bilona Ghee shipped anywhere in India with secure packaging.
                </p>
                
                {/* Feature List */}
                <div className="flex flex-col gap-3 pt-1">
                  {[
                    "Free & Fast Shipping with Prime",
                    "100% Authentic Product Guarantee",
                    "Secure & Damage-Free Packaging"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center justify-center lg:justify-start gap-2 text-white">
                      <div className="flex items-center justify-center w-5 h-5 rounded-full bg-white/20 text-accent flex-shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="https://www.amazon.in/dp/B0GN2WVHZK?th=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center justify-center gap-2 bg-accent hover:bg-[#ffaa33] text-slate-900 font-bold text-sm px-6 py-3 rounded-xl transition-all duration-300 shadow-xl hover:shadow-accent/40 hover:-translate-y-1 w-full sm:w-auto"
                >
                  <span>Buy on Amazon.in</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </a>
                <div className="flex items-center gap-2 text-white text-xs font-semibold bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Purchase Protection</span>
                </div>
              </div>
            </div>

            {/* Right: Product Visual */}
            <div className="relative order-1 lg:order-2 flex justify-center items-center">
              
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-3 group-hover:rotate-2">
                <Image
                  src="/images/buffalo_ghee_single.png"
                  alt="Dairy Cool Buffalo Bilona Ghee"
                  fill
                  className="object-cover rounded-[10px]"
                  priority
                />
                
                {/* Floating elements */}
                <div className="absolute top-4 right-0 sm:-right-4 bg-white text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl shadow-xl transform rotate-6 flex items-center gap-1.5 transition-all duration-500 group-hover:rotate-12 group-hover:-translate-y-4 group-hover:scale-110 z-10">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  4.9 Rated
                </div>
                
                <div className="absolute bottom-10 left-0 sm:-left-4 bg-white text-slate-900 text-xs sm:text-sm font-bold px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl shadow-xl transform -rotate-3 flex items-center gap-1.5 transition-all duration-500 group-hover:-rotate-6 group-hover:translate-y-2 group-hover:-translate-x-4 group-hover:scale-110 z-10">
                  <Truck className="w-4 h-4 text-primary" />
                  Prime Delivery
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
