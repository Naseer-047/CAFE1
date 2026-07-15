import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

// --- SVG COMPONENTS ---
// Using clean, minimal, elegant line art.

const EspressoSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-90 drop-shadow-sm">
    <ellipse cx="50" cy="75" rx="30" ry="8" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 25 75 Q 50 82 75 75" fill="transparent" stroke="currentColor" strokeWidth="1" />
    <path d="M 33 55 Q 33 72 50 72 Q 67 72 67 55 Z" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="50" cy="55" rx="17" ry="4" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="50" cy="56" rx="15" ry="3" fill="transparent" stroke="currentColor" strokeWidth="1" />
    <path d="M 67 58 C 75 58, 75 66, 65 68" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 45 45 Q 48 35 55 30 M 55 45 Q 52 35 45 30" fill="transparent" stroke="currentColor" strokeWidth="1" opacity="0.5" />
  </svg>
);

const LatteSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-90 drop-shadow-sm">
    <ellipse cx="50" cy="75" rx="35" ry="10" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 20 75 Q 50 85 80 75" fill="transparent" stroke="currentColor" strokeWidth="1" />
    <path d="M 25 50 Q 28 72 50 72 Q 72 72 75 50 Z" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="50" cy="50" rx="25" ry="6" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    {/* Latte Art */}
    <path d="M 50 51 C 45 47, 40 50, 50 54 C 60 50, 55 47, 50 51 Z" fill="transparent" stroke="currentColor" strokeWidth="1" />
    <path d="M 75 55 C 85 55, 85 68, 72 70" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const CroissantSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-90 drop-shadow-sm">
    <path d="M 20 60 C 15 45, 30 35, 50 35 C 70 35, 85 45, 80 60 C 75 75, 55 65, 50 65 C 45 65, 25 75, 20 60 Z" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 32 38 Q 28 50 35 62 M 42 35 Q 40 50 45 64 M 58 35 Q 60 50 55 64 M 68 38 Q 72 50 65 62" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const CheesecakeSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-90 drop-shadow-sm">
    <path d="M 25 55 L 85 45 L 85 65 L 25 75 Z" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 25 55 L 55 25 L 85 45" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 55 25 L 55 45 L 25 55" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 25 70 L 85 60" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="65" cy="38" rx="4" ry="2" transform="rotate(-20 65 38)" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="72" cy="42" rx="4" ry="2" transform="rotate(10 72 42)" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const CookieSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-90 drop-shadow-sm">
    <path d="M 50 25 C 65 23, 78 35, 75 50 C 78 65, 65 78, 50 75 C 35 78, 22 65, 25 50 C 22 35, 35 23, 50 25 Z" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="40" cy="40" r="2" fill="currentColor" />
    <circle cx="60" cy="45" r="2.5" fill="currentColor" />
    <circle cx="45" cy="60" r="2" fill="currentColor" />
    <circle cx="55" cy="55" r="1.5" fill="currentColor" />
    <circle cx="35" cy="50" r="2" fill="currentColor" />
    <circle cx="65" cy="35" r="1.5" fill="currentColor" />
    <circle cx="50" cy="35" r="2" fill="currentColor" />
  </svg>
);

const CoffeePlantSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-80 drop-shadow-sm">
    <path d="M 50 90 Q 50 50 60 20" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M 50 70 C 35 70, 25 60, 30 50 C 40 50, 45 60, 48 65" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 48 45 C 30 45, 20 35, 25 25 C 35 25, 40 35, 45 40" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 52 75 C 65 80, 80 75, 80 65 C 75 55, 60 65, 54 70" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 55 50 C 70 55, 85 45, 80 35 C 70 25, 60 40, 57 45" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="45" cy="55" r="3" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="42" cy="48" r="3" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="58" cy="60" r="3" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const HeartSvg = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 text-primary-text drop-shadow-sm" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const RoundStampSvg = ({ text, innerIcon }: { text: string, innerIcon: "bean" | "heart" }) => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm origin-center" style={{ transform: 'rotate(-5deg)' }}>
    <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
    <circle cx="50" cy="50" r="32" fill="transparent" stroke="currentColor" strokeWidth="1" />
    <path id={`stamp-text-${innerIcon}`} d="M 50, 15 A 35,35 0 1,1 49.9,15" fill="transparent" />
    <text className="font-plex text-[10px] uppercase tracking-[0.2em]" fill="currentColor">
      <textPath href={`#stamp-text-${innerIcon}`} startOffset="50%" textAnchor="middle">
        {text} • {text} •
      </textPath>
    </text>
    {innerIcon === "bean" ? (
      <g transform="translate(42, 40) scale(0.8)">
        <ellipse cx="10" cy="12" rx="8" ry="12" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
        <path d="M 6 6 C 15 12, 5 17, 14 22" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
      </g>
    ) : (
      <g transform="translate(40, 42) scale(0.9)">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )}
  </svg>
);

const BarcodeSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text" preserveAspectRatio="none">
    <rect x="0" y="0" width="4" height="100" fill="currentColor" />
    <rect x="8" y="0" width="2" height="100" fill="currentColor" />
    <rect x="14" y="0" width="6" height="100" fill="currentColor" />
    <rect x="24" y="0" width="3" height="100" fill="currentColor" />
    <rect x="30" y="0" width="1" height="100" fill="currentColor" />
    <rect x="35" y="0" width="8" height="100" fill="currentColor" />
    <rect x="47" y="0" width="2" height="100" fill="currentColor" />
    <rect x="53" y="0" width="5" height="100" fill="currentColor" />
    <rect x="62" y="0" width="1" height="100" fill="currentColor" />
    <rect x="67" y="0" width="4" height="100" fill="currentColor" />
    <rect x="75" y="0" width="7" height="100" fill="currentColor" />
    <rect x="86" y="0" width="2" height="100" fill="currentColor" />
    <rect x="92" y="0" width="4" height="100" fill="currentColor" />
    <rect x="98" y="0" width="2" height="100" fill="currentColor" />
  </svg>
);

const CoffeeStain = () => (
  <svg viewBox="0 0 200 200" className="absolute top-[-50px] right-[-50px] w-64 h-64 text-[#8c6239] opacity-[0.15] mix-blend-multiply pointer-events-none z-0">
    <path d="M 100 20 C 150 15, 180 50, 175 100 C 180 140, 140 185, 100 180 C 50 185, 20 150, 25 100 C 20 50, 60 15, 100 20 Z" fill="transparent" stroke="currentColor" strokeWidth="4" />
    <path d="M 100 25 C 140 22, 170 50, 168 100 C 172 135, 135 175, 100 172 C 60 175, 30 140, 32 100 C 28 60, 65 22, 100 25 Z" fill="transparent" stroke="currentColor" strokeWidth="2" opacity="0.5" />
  </svg>
);


// --- MAIN COMPONENT ---

export default function SignatureMenu() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, opacity: 1, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section id="menu" className="relative w-full bg-paper py-20 px-[20px] md:px-[32px] lg:px-[48px] xl:px-[64px] overflow-hidden border-t border-dashed border-borders shadow-sm flex justify-center">
      
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/[0.015] to-transparent opacity-50 mix-blend-multiply" />
      
      {/* Decorative Coffee Stain */}
      <CoffeeStain />

      <div className="w-full max-w-[1920px] flex flex-col relative z-10">
        
        {/* TOP LAYOUT: 70/30 Split */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 xl:gap-16 w-full">
          
          {/* LEFT SIDE (70%) */}
          <div className="w-full lg:w-[68%] xl:w-[72%] flex flex-col">
            
            {/* Header */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center mb-16 text-center"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-6 h-[1px] bg-primary-text opacity-40"></div>
                <span className="font-plex text-[12px] tracking-[4px] uppercase text-secondary-text">OUR</span>
                <div className="w-6 h-[1px] bg-primary-text opacity-40"></div>
              </div>
              <h2 className="font-bebas font-bold text-[clamp(3.5rem,6vw,6.25rem)] leading-[0.8] tracking-[1px] text-primary-text mb-4">
                SIGNATURE PICKS
              </h2>
              <p className="font-plex text-[clamp(0.875rem,1vw,1rem)] text-secondary-text tracking-[0.5px]">
                Handcrafted favorites. Made with passion.
              </p>
            </motion.div>

            {/* Cards Grid */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6 w-full"
            >
              {[
                {
                  id: 1,
                  name: "ESPRESSO",
                  price: "120",
                  desc: "Strong, bold\nand pure.",
                  Icon: EspressoSvg,
                  tag: "SELLER"
                },
                {
                  id: 2,
                  name: "LATTE",
                  price: "180",
                  desc: "Smooth espresso\nwith steamed milk.",
                  Icon: LatteSvg
                },
                {
                  id: 3,
                  name: "BUTTER CROISSANT",
                  price: "150",
                  desc: "Flaky, buttery and\nperfect with coffee.",
                  Icon: CroissantSvg
                },
                {
                  id: 4,
                  name: "CHEESECAKE",
                  price: "290",
                  desc: "Creamy, rich and\nirresistible.",
                  Icon: CheesecakeSvg
                }
              ].map((item) => (
                <motion.div 
                  key={item.id}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="flex flex-col items-center bg-transparent border border-borders rounded-xl p-6 relative group transition-transform duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
                >
                  {/* Tag */}
                  {item.tag && (
                    <div className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center rounded-full border border-dashed border-borders bg-paper shadow-sm z-10 transform -rotate-12">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-3 h-px bg-borders mb-0.5" />
                        <span className="font-bebas text-[8px] leading-none tracking-widest text-accent-brown">{item.tag}</span>
                        <div className="w-3 h-px bg-borders mt-0.5" />
                      </div>
                    </div>
                  )}

                  {/* SVG Image */}
                  <div className="w-24 h-24 mb-6 opacity-80 group-hover:opacity-100 transition-opacity">
                    <item.Icon />
                  </div>

                  {/* Info */}
                  <h3 className="font-inter font-semibold text-[15px] text-primary-text tracking-widest uppercase mb-4 text-center">
                    {item.name}
                  </h3>
                  
                  <div className="w-full border-t border-dashed border-borders mb-4 opacity-60" />

                  <span className="font-plex text-[18px] font-medium text-primary-text mb-2">₹{item.price}</span>
                  
                  <p className="font-plex text-[12px] text-secondary-text text-center leading-[1.6] whitespace-pre-line">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex justify-center mt-12"
            >
              <button onClick={() => window.location.href = '/menu'} className="ticket-button ticket-edge-horizontal bg-button-black text-button-text font-inter font-medium text-[13px] uppercase tracking-wider px-10 py-4 flex items-center gap-3 hover:-translate-y-[2px] hover:scale-[1.03] transition-all duration-300">
                VIEW FULL MENU
                <ArrowRight size={16} strokeWidth={2} />
              </button>
            </motion.div>
          </div>

          {/* RIGHT SIDE (30%) */}
          <div className="w-full lg:w-[32%] xl:w-[28%] flex flex-col relative mt-16 lg:mt-0 xl:max-w-[400px]">
            
            {/* Absolute decorative items (hidden on mobile, visible on lg) */}
            <div className="hidden lg:flex flex-col items-end w-full mb-8">
              <div className="w-20 h-20 opacity-80 mix-blend-multiply mb-6 mr-4 xl:mr-8">
                <RoundStampSvg text="BREWED WITH CARE" innerIcon="bean" />
              </div>

              <div className="flex flex-col items-center gap-1 font-plex text-[10px] text-secondary-text uppercase tracking-widest border border-dashed border-borders p-4 bg-paper shadow-sm mr-4 xl:mr-8 w-[100px]">
                <span className="border-b border-borders pb-1 w-full text-center">Table NO.</span>
                <span className="font-bebas text-[32px] text-primary-text leading-none my-1">07</span>
                <span className="border-t border-borders pt-1 w-full text-center">DINE IN</span>
              </div>
            </div>

            {/* Today's Special Ticket */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="w-full relative mt-4 xl:mt-8 filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
            >
              <div className="w-full bg-paper p-10 flex flex-col items-center text-center ticket-zigzag relative z-10">
                {/* Inner thin dashed border */}
                <div className="absolute inset-[6px] border border-dashed border-borders pointer-events-none opacity-80" />
                
                {/* Small coffee cup icon */}
                <div className="w-8 h-8 mb-4 text-primary-text opacity-80">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                    {/* Steam lines */}
                    <path d="M7 4 Q8 2 9 4 M11 3 Q12 1 13 3" strokeWidth="1" opacity="0.6" />
                  </svg>
                </div>

                <div className="flex items-center gap-4 mb-1 w-full justify-center opacity-70 px-4">
                  <div className="flex-1 h-px bg-primary-text"></div>
                  <span className="font-inter font-medium text-[11px] tracking-[0.3em] uppercase text-primary-text whitespace-nowrap">TODAY'S</span>
                  <div className="flex-1 h-px bg-primary-text"></div>
                </div>

                <h3 className="font-cormorant italic font-medium text-[clamp(3.5rem,5vw,4rem)] text-accent-brown leading-none mb-8 tracking-wide">
                  Special
                </h3>

                <div className="flex flex-col gap-2 font-inter font-semibold text-[clamp(0.875rem,1.2vw,1rem)] uppercase tracking-[0.15em] text-primary-text mb-8">
                  <span>BUY 2 LATTE</span>
                  <span>GET <span className="text-accent-brown">1 COOKIE</span></span>
                </div>

                {/* Cookie Illustration */}
                <div className="w-[clamp(4rem,6vw,5rem)] h-[clamp(4rem,6vw,5rem)] mb-8 opacity-90">
                  <CookieSvg />
                </div>

                <div className="flex items-center justify-center gap-2 mt-4 opacity-80">
                  <span className="font-cormorant italic text-[clamp(1.125rem,1.5vw,1.375rem)] text-primary-text font-medium">Happiness is homemade!</span>
                  <HeartSvg />
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* BOTTOM RECEIPT STRIP */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full mt-16 pt-8 border-t border-dashed border-borders flex flex-wrap lg:flex-nowrap justify-between items-center gap-8 font-plex text-[10px] xl:text-[11px] text-secondary-text uppercase tracking-widest relative"
        >
          {/* Made Fresh */}
          <div className="flex flex-col gap-1 text-left min-w-[120px]">
            <span>MADE FRESH</span>
            <span>EVERYDAY.</span>
            <div className="w-8 h-px bg-borders mt-1"></div>
          </div>

          <div className="w-12 h-12 opacity-70 hidden sm:block">
            <CoffeePlantSvg />
          </div>

          <div className="flex flex-col gap-1 items-center border-l-0 lg:border-l border-dashed border-borders lg:pl-6 xl:pl-8">
            <span>GOOD COFFEE</span>
            <span>GOOD FOOD</span>
            <div className="flex items-center gap-2">
              <span>GOOD VIBES</span>
              <HeartSvg />
            </div>
          </div>

          {/* Ticket */}
          <div className="flex items-center gap-4 border border-dashed border-borders px-4 py-3 bg-paper shadow-sm">
            <div className="flex flex-col">
              <span>WE USE 100%</span>
              <span className="font-bold text-primary-text">PREMIUM ARABICA BEANS</span>
            </div>
            <div className="w-8 h-8 opacity-80">
              <CoffeePlantSvg />
            </div>
          </div>

          <div className="flex flex-col gap-1 items-center border-l-0 lg:border-l border-dashed border-borders lg:pl-6 xl:pl-8 text-center">
            <div className="flex gap-1 text-primary-text mb-1 text-[12px]">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <span className="font-bold text-primary-text">CUSTOMER FAVORITE</span>
            <span className="text-[9px]">98% RECOMMENDED</span>
          </div>

          <div className="w-16 h-16 opacity-80 hidden md:block">
            <RoundStampSvg text="MADE WITH PASSION" innerIcon="heart" />
          </div>

          {/* Vertical Barcode */}
          <div className="hidden lg:flex items-center gap-4 origin-bottom-right rotate-[270deg] absolute right-[-40px] bottom-[-20px]">
            <span className="font-plex text-[9px] tracking-widest uppercase text-secondary-text whitespace-nowrap">THANK YOU. SEE YOU SOON.</span>
            <div className="w-24 h-8">
              <BarcodeSvg />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
