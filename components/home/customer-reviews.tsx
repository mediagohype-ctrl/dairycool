import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CustomerReviews() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="reviews" className="py-20 bg-sky-50 border-b border-sky-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-primary font-extrabold text-[11px] uppercase tracking-widest block">Customer Reviews</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-slate-900 leading-tight">
            What Our Community Says
          </h2>
          <div className="flex items-center justify-center gap-1.5 bg-white border border-sky-100/40 px-4 py-2 rounded-full w-fit mx-auto mt-2 text-xs font-bold text-[#0078BE]">
            <span>Google Rating: 4.9 ★★★★★</span>
            <span className="border-l border-slate-300 pl-2">320+ Verified Buyers</span>
          </div>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative px-2">
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-1 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 border border-sky-200 flex items-center justify-center text-[#0078BE] shadow-md active:scale-95 transition md:hidden cursor-pointer"
            aria-label="Previous Testimonials"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Cards */}
          <div
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 scrollbar-none pb-6 md:grid md:grid-cols-3 md:overflow-visible md:pb-0"
          >
            <div className="p-6 rounded-2xl bg-white border border-sky-100/60 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 w-[280px] shrink-0 snap-center md:w-auto md:shrink">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                    <img src="https://ui-avatars.com/api/?name=Rohan+Gupta&background=random" alt="Rohan Gupta" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Rohan Gupta</h4>
                    <p className="text-[10px] text-slate-500">Local Guide · 14 reviews</p>
                  </div>
                  <div className="ml-auto w-5 h-5 opacity-70">
                    <img src="/images/google-icon.png" alt="Google Review" onError={(e) => (e.currentTarget.style.display = 'none')} />
                  </div>
                </div>
                <div className="flex items-center text-amber-500 text-[10px] gap-0.5">
                  ★ ★ ★ ★ ★ <span className="text-slate-400 ml-1">2 weeks ago</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Genuine Bilona Ghee. The smell is exactly like what my grandmother used to make. Used it for making ladoos and the taste was incredible. The packaging in a heavy glass jar with proper bubble wrap shows they care about quality.
                </p>
                <div className="flex gap-2 pt-2">
                  <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden relative">
                    <img src="/images/buffalo_ghee_single.png" alt="Customer Photo" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-sky-100/60 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 w-[280px] shrink-0 snap-center md:w-auto md:shrink">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                    <img src="https://ui-avatars.com/api/?name=Priya+Sharma&background=random" alt="Priya Sharma" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Priya Sharma</h4>
                    <p className="text-[10px] text-slate-500">6 reviews</p>
                  </div>
                  <div className="ml-auto w-5 h-5 opacity-70">
                    <img src="/images/google-icon.png" alt="Google Review" onError={(e) => (e.currentTarget.style.display = 'none')} />
                  </div>
                </div>
                <div className="flex items-center text-amber-500 text-[10px] gap-0.5">
                  ★ ★ ★ ★ ★ <span className="text-slate-400 ml-1">1 month ago</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Best ghee in the market. The granules (danedar texture) prove that it is traditional bilona. We add a spoon daily to dal and rotis. Also bought the combo with honey and it's totally worth the price!
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-sky-100/60 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 w-[280px] shrink-0 snap-center md:w-auto md:shrink">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                    <img src="https://ui-avatars.com/api/?name=Ankur+Deshmukh&background=random" alt="Ankur Deshmukh" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Ankur Deshmukh</h4>
                    <p className="text-[10px] text-slate-500">Local Guide · 42 reviews</p>
                  </div>
                  <div className="ml-auto w-5 h-5 opacity-70">
                    <img src="/images/google-icon.png" alt="Google Review" onError={(e) => (e.currentTarget.style.display = 'none')} />
                  </div>
                </div>
                <div className="flex items-center text-amber-500 text-[10px] gap-0.5">
                  ★ ★ ★ ★ ★ <span className="text-slate-400 ml-1">3 weeks ago</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Authentic flavor. I have tried many brands claiming bilona, but Dairy Cool Farm's quality is top notch. Dadi's recipe truly stands out. Safe delivery and great customer support on WhatsApp.
                </p>
                <div className="flex gap-2 pt-2">
                  <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden relative">
                    <img src="/images/buffalo_ghee_combo.png" alt="Video Review" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-white/80 flex items-center justify-center">
                        <div className="w-0 h-0 border-t-4 border-t-transparent border-l-6 border-l-slate-800 border-b-4 border-b-transparent ml-0.5"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll("right")}
            className="absolute -right-1 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 border border-sky-200 flex items-center justify-center text-[#0078BE] shadow-md active:scale-95 transition md:hidden cursor-pointer"
            aria-label="Next Testimonials"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
