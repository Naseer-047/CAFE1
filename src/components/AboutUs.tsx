import { motion } from "framer-motion";

// --- CUSTOM VINTAGE SVGS ---

const BeansSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-80 drop-shadow-sm">
    <ellipse cx="40" cy="45" rx="20" ry="25" transform="rotate(-30 40 45)" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <path d="M 25 35 Q 40 50 45 65" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    <ellipse cx="65" cy="65" rx="18" ry="22" transform="rotate(20 65 65)" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <path d="M 58 52 Q 65 65 68 80" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Hatching for vintage feel */}
    <path d="M 25 45 Q 30 50 32 55 M 30 40 Q 35 45 37 50" stroke="currentColor" strokeWidth="1" opacity="0.4" fill="none" />
    <path d="M 75 60 Q 70 65 68 70 M 70 55 Q 65 60 63 65" stroke="currentColor" strokeWidth="1" opacity="0.4" fill="none" />
  </svg>
);

const SteamingCupSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-80 drop-shadow-sm">
    {/* Saucer */}
    <ellipse cx="45" cy="65" rx="35" ry="10" fill="transparent" stroke="currentColor" strokeWidth="2" />
    {/* Cup */}
    <path d="M 20 50 Q 20 65 45 65 Q 70 65 70 50 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <ellipse cx="45" cy="50" rx="25" ry="5" fill="transparent" stroke="currentColor" strokeWidth="2" />
    {/* Handle */}
    <path d="M 70 55 C 82 55, 82 62, 70 62" fill="transparent" stroke="currentColor" strokeWidth="2" />
    {/* Steam */}
    <path d="M 35 40 Q 38 30 45 25 M 45 40 Q 48 30 55 25 M 55 40 Q 58 30 65 25" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
    {/* Vintage shading */}
    <path d="M 25 55 Q 35 62 45 62" stroke="currentColor" strokeWidth="1" opacity="0.4" fill="none" />
  </svg>
);

const ChairSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-80 drop-shadow-sm">
    {/* Backrest */}
    <path d="M 30 50 C 30 20, 70 20, 70 50" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M 35 50 C 35 25, 65 25, 65 50" fill="transparent" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    {/* Seat */}
    <rect x="25" y="50" width="50" height="15" rx="5" fill="transparent" stroke="currentColor" strokeWidth="2" />
    {/* Legs */}
    <line x1="30" y1="65" x2="25" y2="85" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="70" y1="65" x2="75" y2="85" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="40" y1="65" x2="40" y2="80" stroke="currentColor" strokeWidth="1.5" opacity="0.7" strokeLinecap="round" />
    <line x1="60" y1="65" x2="60" y2="80" stroke="currentColor" strokeWidth="1.5" opacity="0.7" strokeLinecap="round" />
    {/* Buttons */}
    <circle cx="50" cy="35" r="1.5" fill="currentColor" />
    <circle cx="40" cy="40" r="1.5" fill="currentColor" />
    <circle cx="60" cy="40" r="1.5" fill="currentColor" />
  </svg>
);

const PeopleSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-80 drop-shadow-sm">
    {/* Person 1 (Center) */}
    <circle cx="50" cy="30" r="8" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <path d="M 40 55 C 40 45, 60 45, 60 55 L 60 80 L 40 80 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    {/* Person 2 (Left) */}
    <circle cx="25" cy="40" r="7" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <path d="M 15 65 C 15 55, 35 55, 35 65 L 35 80 L 15 80 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    {/* Person 3 (Right) */}
    <circle cx="75" cy="40" r="7" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <path d="M 65 65 C 65 55, 85 55, 85 65 L 85 80 L 65 80 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const CoffeePlantSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-70 drop-shadow-sm">
    <path d="M 50 90 Q 50 50 60 20" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M 50 70 C 35 70, 25 60, 30 50 C 40 50, 45 60, 48 65" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 48 45 C 30 45, 20 35, 25 25 C 35 25, 40 35, 45 40" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 52 75 C 65 80, 80 75, 80 65 C 75 55, 60 65, 54 70" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M 55 50 C 70 55, 85 45, 80 35 C 70 25, 60 40, 57 45" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Coffee Cherries */}
    <circle cx="45" cy="55" r="3" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="42" cy="48" r="3" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="58" cy="60" r="3" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const PaperCupSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-80 drop-shadow-sm">
    <path d="M 30 30 L 35 80 L 65 80 L 70 30 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <ellipse cx="50" cy="30" rx="22" ry="5" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <ellipse cx="50" cy="27" rx="20" ry="4" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <path d="M 32 45 L 68 45" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
    <path d="M 33 60 L 67 60" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
    <rect x="42" y="47" width="16" height="10" fill="currentColor" rx="2" opacity="0.8" />
  </svg>
);

const StorefrontSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-80 drop-shadow-sm">
    <rect x="20" y="45" width="60" height="40" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <rect x="40" y="55" width="20" height="30" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <rect x="25" y="55" width="10" height="15" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <rect x="65" y="55" width="10" height="15" fill="transparent" stroke="currentColor" strokeWidth="2" />
    {/* Awning */}
    <path d="M 15 45 L 20 25 L 80 25 L 85 45 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M 32 25 L 30 45 M 44 25 L 42 45 M 56 25 L 58 45 M 68 25 L 70 45" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const HeartIconSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-80 drop-shadow-sm">
    <path d="M 50 85 C 50 85, 20 60, 20 35 C 20 20, 35 15, 45 25 C 50 30, 50 30, 50 30 C 50 30, 50 30, 55 25 C 65 15, 80 20, 80 35 C 80 60, 50 85, 50 85 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    {/* Shine lines */}
    <path d="M 28 35 C 28 28, 35 25, 38 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    {/* Radiating lines */}
    <line x1="15" y1="35" x2="5" y2="35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="85" y1="35" x2="95" y2="35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="25" y1="15" x2="18" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="75" y1="15" x2="82" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const RoundPassionStampSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm origin-center" style={{ transform: 'rotate(8deg)' }}>
    <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
    <path id="passion-stamp-top" d="M 18,50 A 32,32 0 0,1 82,50" fill="transparent" />
    <path id="passion-stamp-bottom" d="M 82,50 A 32,32 0 0,1 18,50" fill="transparent" />
    <text className="font-plex text-[11px] uppercase tracking-[0.25em] font-medium" fill="currentColor">
      <textPath href="#passion-stamp-top" startOffset="50%" textAnchor="middle">
        MADE WITH
      </textPath>
    </text>
    <text className="font-plex text-[11px] uppercase tracking-[0.25em] font-medium" fill="currentColor">
      <textPath href="#passion-stamp-bottom" startOffset="50%" textAnchor="middle">
        PASSION ✦
      </textPath>
    </text>
    <g transform="translate(35, 40) scale(0.3)">
      <path d="M 50 85 C 50 85, 20 60, 20 35 C 20 20, 35 15, 45 25 C 50 30, 50 30, 50 30 C 50 30, 50 30, 55 25 C 65 15, 80 20, 80 35 C 80 60, 50 85, 50 85 Z" fill="transparent" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
    </g>
  </svg>
);

const TopRightStampSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm origin-center" style={{ transform: 'rotate(15deg)' }}>
    <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="32" fill="transparent" stroke="currentColor" strokeWidth="1" />
    <path id="vibes-stamp-top" d="M 12,50 A 38,38 0 0,1 88,50" fill="transparent" />
    <path id="vibes-stamp-bottom" d="M 88,50 A 38,38 0 0,1 12,50" fill="transparent" />
    <text className="font-plex text-[9px] uppercase tracking-[0.2em]" fill="currentColor">
      <textPath href="#vibes-stamp-top" startOffset="50%" textAnchor="middle">
        GOOD COFFEE
      </textPath>
    </text>
    <text className="font-plex text-[9px] uppercase tracking-[0.2em]" fill="currentColor">
      <textPath href="#vibes-stamp-bottom" startOffset="50%" textAnchor="middle">
        GOOD VIBES
      </textPath>
    </text>
    <g transform="translate(42, 38) scale(0.8)">
      <ellipse cx="10" cy="15" rx="8" ry="12" fill="transparent" stroke="currentColor" strokeWidth="1.5" transform="rotate(45 10 15)" />
      <path d="M 2 11 C 15 15, 5 20, 18 19" fill="transparent" stroke="currentColor" strokeWidth="1.5" transform="rotate(45 10 15)" />
    </g>
  </svg>
);

// --- MAIN COMPONENT ---

export default function AboutUs() {
  return (
    <section id="about" className="relative w-full bg-paper py-24 px-[20px] md:px-[32px] lg:px-[48px] xl:px-[64px] overflow-hidden receipt-edge-top receipt-edge-bottom shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex justify-center -mt-4 mb-4 z-10">
      
      {/* Subtle Noise / Paper Background Override (if needed to enhance) */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/[0.015] to-transparent opacity-50 mix-blend-multiply" />
      
      {/* Huge Coffee Stain Overlay (Top Right) */}
      <div className="absolute top-[-50px] right-[5%] w-[350px] h-[350px] pointer-events-none z-0 overflow-hidden">
        <svg viewBox="0 0 200 200" className="w-full h-full text-[#8c6239] opacity-[0.2] mix-blend-multiply">
          <path d="M 100 20 C 150 15, 180 50, 175 100 C 180 140, 140 185, 100 180 C 50 185, 20 150, 25 100 C 20 50, 60 15, 100 20 Z" fill="transparent" stroke="currentColor" strokeWidth="4" />
          <path d="M 100 25 C 140 22, 170 50, 168 100 C 172 135, 135 175, 100 172 C 60 175, 30 140, 32 100 C 28 60, 65 22, 100 25 Z" fill="transparent" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        </svg>
      </div>

      <div className="w-full max-w-[1920px] flex flex-col relative z-10">
        
        {/* Main 3-Column Layout */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-10 xl:gap-16 w-full mb-20 relative">
          
          {/* Top Right Stamp */}
          <div className="absolute top-0 right-10 w-28 h-28 hidden xl:block opacity-70 z-20 mix-blend-multiply pointer-events-none">
             <TopRightStampSvg />
          </div>

          {/* LEFT COLUMN: BRAND STORY */}
          <div className="w-full lg:w-[35%] flex flex-col pt-4">
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-4 h-[1px] bg-primary-text opacity-40"></div>
              <span className="font-plex text-[12px] tracking-[4px] uppercase text-primary-text">OUR STORY</span>
              <div className="w-8 h-[1px] bg-primary-text opacity-40"></div>
            </div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-bebas font-bold text-[clamp(4.5rem,8vw,7.5rem)] leading-[0.8] tracking-[1px] text-primary-text mb-6"
            >
              ABOUT US
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="font-cormorant italic font-medium text-[clamp(2.5rem,4vw,3.5rem)] leading-[1.1] text-accent-brown mb-8 flex flex-col"
            >
              <span>Brewed with purpose.</span>
              <span>Built on passion.</span>
            </motion.div>
            
            <div className="w-full border-t border-dashed border-borders mb-8 opacity-60" />

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="font-plex text-[15px] font-normal text-primary-text leading-relaxed tracking-[0.3px] mb-12 max-w-[420px]"
            >
              Brew. was born from a simple love for great coffee and good conversations. 
              We believe in quality ingredients, warm spaces, and moments that matter. 
              Every cup we serve is a step towards creating a community that feels like home.
            </motion.p>

            <div className="flex flex-wrap md:flex-nowrap items-end justify-between mt-auto gap-8">
              <div className="w-24 h-32 opacity-70 mix-blend-multiply">
                <CoffeePlantSvg />
              </div>
              
              {/* Since 2024 Ticket */}
              <div className="border border-dashed border-borders p-5 bg-paper shadow-sm flex items-center gap-6 ticket-edge-horizontal">
                <div className="flex flex-col">
                  <span className="font-plex text-[10px] uppercase text-secondary-text tracking-widest mb-1">SINCE</span>
                  <span className="font-plex text-2xl font-bold text-primary-text leading-none">2024</span>
                </div>
                <div className="w-px h-10 bg-borders opacity-50 dashed-line-y border-l border-dashed border-borders"></div>
                <div className="flex flex-col">
                  <span className="font-plex text-[10px] uppercase text-secondary-text tracking-widest mb-1">BANGALORE,</span>
                  <span className="font-plex text-[10px] uppercase text-secondary-text tracking-widest">INDIA</span>
                </div>
              </div>
            </div>
            
          </div>

          {/* CENTER COLUMN: PHOTOGRAPH */}
          <div className="w-full lg:w-[35%] flex flex-col items-center justify-center relative mt-10 lg:mt-0">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative bg-white p-4 pb-14 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transform rotate-[-2deg] max-w-[420px] w-full"
            >
              {/* Masking tape */}
              <div className="absolute top-[-15px] left-1/2 -translate-x-1/2 w-32 h-10 bg-[#e3cba6] opacity-90 shadow-[0_2px_5px_rgba(0,0,0,0.1)] rotate-[3deg] z-10 ticket-edge-horizontal mix-blend-multiply"></div>
              
              <div className="w-full aspect-[4/4.5] bg-borders overflow-hidden">
                <img src="/vintage_cafe.png" alt="Brew Cafe Interior" className="w-full h-full object-cover filter contrast-[1.05]" />
              </div>

              {/* Made With Passion Stamp */}
              <div className="absolute bottom-2 left-[-20px] lg:left-[-40px] w-36 h-36 mix-blend-multiply z-20 opacity-90">
                <RoundPassionStampSvg />
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: CORE VALUES */}
          <div className="w-full lg:w-[30%] flex flex-col justify-center mt-12 lg:mt-0">
            
            <div className="flex flex-col w-full border-t border-dashed border-borders">
              
              {[
                { title: "QUALITY FIRST", desc: "We source the finest beans from trusted farms around the world.", Icon: BeansSvg },
                { title: "MADE WITH CARE", desc: "Every cup is crafted with attention, consistency and love.", Icon: SteamingCupSvg },
                { title: "WARM & WELCOMING", desc: "A cozy space where you can relax, work or catch up with your people.", Icon: ChairSvg },
                { title: "COMMUNITY DRIVEN", desc: "More than a cafe, we're a community that celebrates connection.", Icon: PeopleSvg }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-6 py-8 border-b border-dashed border-borders group"
                >
                  <div className="w-16 h-16 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
                    <item.Icon />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-inter font-bold text-[15px] uppercase tracking-widest text-primary-text mb-2">
                      {item.title}
                    </h3>
                    <p className="font-plex text-[12px] leading-[1.6] text-secondary-text">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}

            </div>
          </div>

        </div>

        {/* BOTTOM STATISTICS STRIP */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full pt-10 border-t border-dashed border-borders flex flex-wrap lg:flex-nowrap justify-between items-center gap-8 font-plex text-[11px] text-secondary-text uppercase tracking-widest relative"
        >
          
          <div className="flex items-center gap-4 min-w-max">
            <div className="w-12 h-12 opacity-80">
              <PaperCupSvg />
            </div>
            <div className="flex flex-col">
              <span className="font-inter font-bold text-2xl text-primary-text mb-1">10K+</span>
              <span className="text-[10px]">HAPPY CUSTOMERS</span>
            </div>
          </div>

          <div className="w-px h-14 bg-borders opacity-50 hidden lg:block border-l border-dashed border-borders"></div>

          <div className="flex items-center gap-4 min-w-max">
            <div className="w-12 h-14 opacity-80">
              <CoffeePlantSvg />
            </div>
            <div className="flex flex-col">
              <span className="font-inter font-bold text-2xl text-primary-text mb-1">100%</span>
              <span className="text-[10px]">PREMIUM ARABICA</span>
            </div>
          </div>

          <div className="w-px h-14 bg-borders opacity-50 hidden lg:block border-l border-dashed border-borders"></div>

          <div className="flex items-center gap-4 min-w-max">
            <div className="w-14 h-12 opacity-80">
              <StorefrontSvg />
            </div>
            <div className="flex flex-col">
              <span className="font-inter font-bold text-2xl text-primary-text mb-1">2</span>
              <span className="text-[10px]">CAFÉ LOCATIONS</span>
            </div>
          </div>

          <div className="w-px h-14 bg-borders opacity-50 hidden lg:block border-l border-dashed border-borders"></div>

          <div className="flex items-center gap-4 min-w-max">
            <div className="w-12 h-12 opacity-80">
              <HeartIconSvg />
            </div>
            <div className="flex flex-col">
              <span className="font-inter font-bold text-2xl text-primary-text mb-1">1</span>
              <span className="text-[10px]">BIG PURPOSE</span>
            </div>
          </div>

          <div className="w-px h-14 bg-borders opacity-50 hidden lg:block border-l border-dashed border-borders"></div>

          {/* Thank You Note */}
          <div className="flex flex-col items-center justify-center min-w-max px-4">
            <span className="font-cormorant italic font-medium text-[28px] text-primary-text lowercase mb-1">Thank you ♡</span>
            <span className="font-inter font-bold text-[9px] tracking-widest text-secondary-text text-center">FOR BEING A PART<br/>OF OUR STORY.</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
