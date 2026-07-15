import { motion } from "framer-motion";

// --- CUSTOM SVGS ---

const GoodCoffeeStampSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm origin-center" style={{ transform: 'rotate(12deg)' }}>
    <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="38" fill="transparent" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
    
    <path id="postal-top2" d="M 20,50 A 30,30 0 0,1 80,50" fill="transparent" />
    <path id="postal-bottom2" d="M 80,50 A 30,30 0 0,1 20,50" fill="transparent" />
    
    <text className="font-plex text-[10px] uppercase tracking-[0.1em] font-medium" fill="currentColor">
      <textPath href="#postal-top2" startOffset="50%" textAnchor="middle">
        GOOD COFFEE
      </textPath>
    </text>
    <text className="font-plex text-[10px] uppercase tracking-[0.1em] font-medium" fill="currentColor">
      <textPath href="#postal-bottom2" startOffset="50%" textAnchor="middle">
        GOOD VIBES
      </textPath>
    </text>
    
    <circle cx="20" cy="50" r="1.5" fill="currentColor" />
    <circle cx="80" cy="50" r="1.5" fill="currentColor" />

    {/* Coffee Bean Center */}
    <g transform="translate(50, 50) scale(1.5)">
      <path d="M-4.5-4.5 C-7.5-1.5 -7.5 3.5 -4.5 6.5 C-1.5 9.5 3.5 9.5 6.5 6.5 C9.5 3.5 9.5-1.5 6.5-4.5 C3.5-7.5 -1.5-7.5 -4.5-4.5 Z" fill="transparent" stroke="currentColor" strokeWidth="1" />
      <path d="M-3.5 5.5 C-1.5 3.5 0.5 3.5 2.5 1.5 C4.5-0.5 4.5-2.5 5.5-3.5" fill="none" stroke="currentColor" strokeWidth="1" />
    </g>

    {/* Wavy Cancellation Lines */}
    <path d="M 85 30 Q 95 20 105 30 T 125 30 T 145 30" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M 90 40 Q 100 30 110 40 T 130 40 T 150 40" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M 95 50 Q 105 40 115 50 T 135 50 T 155 50" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M 90 60 Q 100 50 110 60 T 130 60 T 150 60" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M 85 70 Q 95 60 105 70 T 125 70 T 145 70" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>
);

const CoffeeCupNoteSvg = () => (
  <svg viewBox="0 0 100 120" className="w-full h-full text-primary-text drop-shadow-sm">
    {/* Takeaway Cup */}
    <path d="M 30 110 L 25 50 L 75 50 L 70 110 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M 22 50 L 78 50 L 76 40 L 24 40 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M 35 40 L 40 30 L 60 30 L 65 40" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M 45 30 L 45 25 M 55 30 L 55 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Sleeve */}
    <path d="M 28 80 L 72 80 L 74 60 L 26 60 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <text x="50" y="73" fill="currentColor" fontSize="8" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">BREW.</text>
    {/* Hatching for shadow */}
    <path d="M 30 100 L 40 100 M 28 90 L 35 90 M 27 70 L 33 70" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M 60 100 L 70 100 M 65 90 L 72 90 M 67 70 L 73 70" stroke="currentColor" strokeWidth="1" opacity="0.6" />
  </svg>
);

const DetailedBotanicalSvg = () => (
  <svg viewBox="0 0 200 300" className="w-full h-full text-primary-text opacity-80 drop-shadow-md">
    {/* Main Stem */}
    <path d="M 100 280 C 110 200, 90 120, 110 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    
    {/* Leaf 1 (Left Bottom) */}
    <path d="M 102 240 C 60 250, 20 220, 30 180 C 50 160, 80 190, 105 210" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 102 240 C 80 220, 50 200, 30 180" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M 70 210 L 60 190 M 85 220 L 75 200 M 50 195 L 45 180" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
    
    {/* Leaf 2 (Right Bottom) */}
    <path d="M 103 220 C 140 230, 180 200, 170 160 C 150 140, 120 170, 98 190" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 103 220 C 120 200, 150 180, 170 160" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    
    {/* Leaf 3 (Left Mid) */}
    <path d="M 95 160 C 50 160, 10 120, 25 80 C 50 60, 80 100, 100 130" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 95 160 C 70 130, 40 100, 25 80" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M 60 125 L 45 100 M 80 140 L 70 115 M 40 105 L 35 90" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />

    {/* Leaf 4 (Right Mid) */}
    <path d="M 105 140 C 150 130, 180 90, 160 50 C 130 40, 100 80, 95 110" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 105 140 C 130 110, 150 80, 160 50" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />

    {/* Leaf 5 (Top Left) */}
    <path d="M 105 90 C 70 80, 40 40, 60 10 C 80 0, 100 40, 110 60" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 105 90 C 80 60, 65 30, 60 10" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />

    {/* Coffee Cherries / Beans */}
    {/* Cluster 1 */}
    <circle cx="115" cy="210" r="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 115 202 C 112 210, 118 210, 115 218" fill="none" stroke="currentColor" strokeWidth="1" />
    <circle cx="130" cy="205" r="7" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 130 198 C 127 205, 133 205, 130 212" fill="none" stroke="currentColor" strokeWidth="1" />
    
    {/* Cluster 2 */}
    <circle cx="85" cy="170" r="9" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 85 161 C 82 170, 88 170, 85 179" fill="none" stroke="currentColor" strokeWidth="1" />
    <circle cx="70" cy="175" r="7" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    
    {/* Cluster 3 */}
    <circle cx="115" cy="120" r="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 115 112 C 112 120, 118 120, 115 128" fill="none" stroke="currentColor" strokeWidth="1" />
    <circle cx="130" cy="115" r="7" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="125" cy="130" r="6" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const CircleIconWrap = ({ children }: { children: React.ReactNode }) => (
  <div className="w-10 h-10 rounded-full border border-primary-text flex items-center justify-center p-[8px] text-primary-text flex-shrink-0">
    {children}
  </div>
);

const PhoneSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const MailSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const LocationSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const PlaneSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const BarcodeSvg = () => (
  <svg viewBox="0 0 100 40" className="w-full h-12 text-primary-text" preserveAspectRatio="none">
    <rect x="0" y="0" width="4" height="40" fill="currentColor" />
    <rect x="6" y="0" width="2" height="40" fill="currentColor" />
    <rect x="10" y="0" width="8" height="40" fill="currentColor" />
    <rect x="20" y="0" width="2" height="40" fill="currentColor" />
    <rect x="24" y="0" width="6" height="40" fill="currentColor" />
    <rect x="34" y="0" width="4" height="40" fill="currentColor" />
    <rect x="40" y="0" width="2" height="40" fill="currentColor" />
    <rect x="44" y="0" width="8" height="40" fill="currentColor" />
    <rect x="54" y="0" width="4" height="40" fill="currentColor" />
    <rect x="62" y="0" width="2" height="40" fill="currentColor" />
    <rect x="66" y="0" width="6" height="40" fill="currentColor" />
    <rect x="76" y="0" width="4" height="40" fill="currentColor" />
    <rect x="82" y="0" width="8" height="40" fill="currentColor" />
    <rect x="94" y="0" width="2" height="40" fill="currentColor" />
    <rect x="98" y="0" width="2" height="40" fill="currentColor" />
  </svg>
);

const DetailedCupSaucerSvg = () => (
  <svg viewBox="0 0 120 100" className="w-full h-full text-primary-text drop-shadow-sm">
    {/* Saucer */}
    <ellipse cx="60" cy="85" rx="45" ry="10" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="60" cy="87" rx="38" ry="8" fill="transparent" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M 20 85 C 30 95, 90 95, 100 85" fill="none" stroke="currentColor" strokeWidth="1.5" />
    {/* Cup Handle */}
    <path d="M 90 55 C 110 55, 110 75, 85 75" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M 90 60 C 100 60, 100 70, 86 70" fill="none" stroke="currentColor" strokeWidth="1" />
    {/* Cup */}
    <path d="M 30 40 L 90 40 L 85 80 C 80 90, 40 90, 35 80 Z" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <ellipse cx="60" cy="40" rx="30" ry="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
    <ellipse cx="60" cy="40" rx="25" ry="5" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="60" cy="41" rx="22" ry="3" fill="#e8dec6" stroke="currentColor" strokeWidth="0.5" />
    
    {/* Steam */}
    <path d="M 45 25 Q 40 15 50 5 T 45 -5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M 60 28 Q 65 18 55 8 T 60 -2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M 75 25 Q 70 15 80 5 T 75 -5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    
    {/* Heart on Cup */}
    <path d="M 60 68 C 65 60, 70 65, 60 75 C 50 65, 55 60, 60 68 Z" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    
    {/* Hatching for shadows */}
    <path d="M 32 50 Q 38 60 35 75" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    <path d="M 35 50 Q 41 60 38 75" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    <path d="M 38 50 Q 44 60 41 75" stroke="currentColor" strokeWidth="1" opacity="0.2" />

    {/* Scattered Beans */}
    <g transform="translate(90, 85) rotate(20) scale(0.6)">
      <circle cx="0" cy="0" r="5" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M -3 3 C -1 1 1 1 3 -3" stroke="currentColor" strokeWidth="1" />
    </g>
    <g transform="translate(100, 90) rotate(-40) scale(0.6)">
      <circle cx="0" cy="0" r="5" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M -3 3 C -1 1 1 1 3 -3" stroke="currentColor" strokeWidth="1" />
    </g>
    <g transform="translate(85, 95) rotate(70) scale(0.6)">
      <circle cx="0" cy="0" r="5" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M -3 3 C -1 1 1 1 3 -3" stroke="currentColor" strokeWidth="1" />
    </g>
  </svg>
);

const SocialSvg = ({ type }: { type: 'ig' | 'fb' | 'tw' | 'cup' }) => {
  if (type === 'ig') return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
  );
  if (type === 'fb') return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
  );
  if (type === 'tw') return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
  );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
  );
};


// --- MAIN COMPONENT ---

export default function ContactFooter() {
  return (
    <section id="contact" className="relative w-full bg-paper pt-24 pb-12 px-[20px] md:px-[32px] lg:px-[48px] xl:px-[64px] overflow-hidden receipt-edge-top shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex justify-center -mt-4 z-20">
      
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/[0.015] to-transparent opacity-50 mix-blend-multiply" />
      
      {/* Huge Coffee Stain (Right) */}
      <div className="absolute top-[30%] right-[-150px] w-[400px] h-[400px] pointer-events-none z-0 overflow-hidden hidden lg:block rotate-[45deg]">
        <svg viewBox="0 0 200 200" className="w-full h-full text-[#8c6239] opacity-[0.15] mix-blend-multiply">
          <path d="M 100 20 C 150 15, 180 50, 175 100 C 180 140, 140 185, 100 180 C 50 185, 20 150, 25 100 C 20 50, 60 15, 100 20 Z" fill="transparent" stroke="currentColor" strokeWidth="4" />
        </svg>
      </div>

      <div className="w-full max-w-[1920px] flex flex-col relative z-10">
        
        {/* HEADER */}
        <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-6 border-b border-dashed border-borders pb-6 relative">
          
          <div className="flex flex-col">
            <span className="font-bebas text-5xl leading-none tracking-wide text-button-black">BREW.</span>
            <span className="text-[10px] uppercase tracking-widest text-secondary-text">Coffee & Eatery</span>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="absolute left-1/2 -translate-x-1/2 border border-dashed border-borders px-8 py-3 bg-paper shadow-sm hidden md:flex items-center"
          >
            <span className="font-caveat text-[22px] text-primary-text">♡ We'd love to hear from you! ♡</span>
          </motion.div>

          <div className="w-24 h-24 absolute right-0 top-[-20px] mix-blend-multiply opacity-80 pointer-events-none hidden md:block">
            <GoodCoffeeStampSvg />
          </div>

        </div>

        {/* MAIN 3-COLUMN LAYOUT */}
        <div className="flex flex-col xl:flex-row gap-12 xl:gap-8 w-full mb-16 relative">
          
          {/* LEFT COLUMN: BRAND INFO (35%) */}
          <div className="w-full xl:w-[35%] flex flex-col pr-0 xl:pr-8 border-b xl:border-b-0 xl:border-r border-dashed border-borders pb-12 xl:pb-0 relative">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-4 h-px bg-primary-text opacity-40"></div>
              <span className="font-plex text-[10px] uppercase tracking-widest text-secondary-text">CONTACT US</span>
              <div className="w-4 h-px bg-primary-text opacity-40"></div>
            </div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-bebas font-bold text-[clamp(4.5rem,7vw,6.5rem)] leading-[0.8] tracking-[1px] text-primary-text mb-2"
            >
              GET IN TOUCH
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative inline-block mb-8"
            >
              <span className="font-cormorant italic font-medium text-[clamp(2rem,3vw,2.5rem)] text-accent-brown">We're here for you.</span>
              <svg className="absolute w-[80%] h-3 bottom-1 left-0 text-accent-brown opacity-60" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M 0 10 Q 25 20, 50 10 T 100 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </motion.div>

            <p className="font-plex text-[13px] leading-loose text-primary-text max-w-sm mb-12">
              Have a question, feedback, or just want to say hello? Drop us a message and we'll get back to you as soon as possible.
            </p>

            {/* Pinned Note */}
            <motion.div 
              initial={{ opacity: 0, rotate: -5 }}
              whileInView={{ opacity: 1, rotate: -2 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative w-64 p-6 bg-[#f4ead5] shadow-[0_5px_15px_rgba(0,0,0,0.08)] border border-[#e8d5b5]/50 receipt-edge-right receipt-edge-bottom mt-auto z-20"
            >
              {/* Tape */}
              <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-16 h-6 bg-[#e3cba6] opacity-80 shadow-[0_2px_5px_rgba(0,0,0,0.1)] rotate-[-4deg] ticket-edge-horizontal mix-blend-multiply"></div>
              
              <div className="font-caveat text-[22px] leading-tight text-primary-text">
                <span className="text-[16px] absolute top-4 left-4">♡</span><br/>
                Great days<br/>start with<br/>great coffee.
              </div>
              
              <div className="absolute bottom-4 right-4 w-12 h-16 mix-blend-multiply opacity-90">
                <CoffeeCupNoteSvg />
              </div>
            </motion.div>

            {/* Botanical Overlay */}
            <div className="absolute bottom-[-20px] right-[-20px] w-64 h-80 pointer-events-none mix-blend-multiply opacity-70 z-10 hidden md:block">
              <DetailedBotanicalSvg />
            </div>

          </div>

          {/* CENTER COLUMN: CONTACT BLOCKS (30%) */}
          <div className="w-full xl:w-[30%] flex flex-col justify-center px-0 xl:px-8 gap-8">
            {[
              { icon: PhoneSvg, title: "CALL US", desc: "+91 98765 43210", sub: "8:00 AM - 11:00 PM" },
              { icon: MailSvg, title: "EMAIL US", desc: "hello@brewcoffee.in", sub: "We reply within 24 hours." },
              { icon: LocationSvg, title: "VISIT US", desc: "123 Coffee Lane,\nKoramangala 5th Block,\nBangalore - 560095", sub: null },
              { icon: PlaneSvg, title: "MESSAGE US", desc: "DM us on Instagram", sub: "@brew.coffee.eatery" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-start gap-5 group cursor-default"
              >
                <CircleIconWrap><item.icon /></CircleIconWrap>
                <div className="flex flex-col flex-1 pb-6 border-b border-dashed border-borders">
                  <span className="font-plex text-[12px] font-bold tracking-widest uppercase text-primary-text mb-2">{item.title}</span>
                  <div className="font-plex text-[12px] text-secondary-text leading-relaxed whitespace-pre-line">
                    {item.desc}
                  </div>
                  {item.sub && <span className="font-plex text-[10px] text-secondary-text mt-1">{item.sub}</span>}
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT COLUMN: FORM TICKET (35%) */}
          <div className="w-full xl:w-[35%] flex flex-col items-end pt-8 xl:pt-0">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full max-w-md bg-[#F3EADD] p-8 lg:p-10 shadow-[0_15px_40px_rgba(0,0,0,0.06)] relative isolate"
              style={{
                clipPath: 'polygon(0% 2%, 2% 0%, 98% 0%, 100% 2%, 100% 98%, 98% 100%, 2% 100%, 0% 98%)',
                maskImage: 'radial-gradient(circle at 0 50%, transparent 6px, black 6.5px), radial-gradient(circle at 100% 50%, transparent 6px, black 6.5px)',
                maskSize: '100% 30px, 100% 30px',
                maskPosition: 'left, right',
                maskRepeat: 'repeat-y'
              }}
            >
              {/* Vertical Flap Text */}
              <div className="absolute top-0 right-0 h-full w-12 border-l border-dashed border-borders flex items-center justify-center pointer-events-none">
                <span className="transform -rotate-90 whitespace-nowrap font-plex text-[10px] font-bold tracking-[0.2em] uppercase text-primary-text flex items-center gap-3">
                  THANK YOU! <span className="font-caveat text-[16px] font-normal lowercase tracking-normal text-secondary-text ml-2">We appreciate you!</span>
                </span>
              </div>

              <div className="pr-12">
                <h3 className="font-plex text-[14px] font-bold tracking-widest uppercase text-primary-text mb-8">SEND US A MESSAGE</h3>

                <form className="flex flex-col gap-8">
                  {["YOUR NAME", "EMAIL ADDRESS", "SUBJECT"].map((label, i) => (
                    <div key={i} className="flex flex-col">
                      <label className="font-plex text-[10px] font-medium tracking-widest uppercase text-primary-text mb-2">{label}</label>
                      <input 
                        type={label === "EMAIL ADDRESS" ? "email" : "text"} 
                        className="w-full bg-transparent border-b border-dashed border-borders pb-2 outline-none font-plex text-[13px] text-primary-text focus:border-accent-brown transition-colors"
                      />
                    </div>
                  ))}
                  
                  <div className="flex flex-col">
                    <label className="font-plex text-[10px] font-medium tracking-widest uppercase text-primary-text mb-2">YOUR MESSAGE</label>
                    <textarea 
                      rows={3}
                      className="w-full bg-transparent border-b border-dashed border-borders pb-2 outline-none font-plex text-[13px] text-primary-text focus:border-accent-brown transition-colors resize-none"
                      style={{
                        backgroundImage: 'linear-gradient(transparent calc(100% - 1px), var(--color-borders) 0px)',
                        backgroundSize: '100% 28px',
                        lineHeight: '28px'
                      }}
                    ></textarea>
                  </div>

                  <button 
                    type="button"
                    className="mt-4 px-6 py-3 bg-button-black text-button-text font-plex text-[11px] font-bold tracking-widest uppercase ticket-edge-horizontal hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 w-max"
                  >
                    SEND MESSAGE →
                  </button>
                </form>
              </div>
            </motion.div>
          </div>

        </div>

        {/* BOTTOM FOOTER RECEIPT ROW */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full pt-10 border-t border-dashed border-borders flex flex-wrap lg:flex-nowrap justify-between items-start gap-8 lg:gap-4 relative"
        >
          {/* 1. Order Info */}
          <div className="flex flex-col gap-4 w-full sm:w-auto pr-8 border-none lg:border-r border-dashed border-borders">
            <div className="flex flex-col">
              <span className="font-plex text-[10px] uppercase tracking-widest text-secondary-text mb-1">ORDER NO.</span>
              <span className="font-plex text-[12px] font-bold text-primary-text">#Brew-2024-00182</span>
            </div>
            <div className="w-40 opacity-80 mix-blend-multiply">
              <BarcodeSvg />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="font-plex text-[9px] uppercase tracking-[0.1em] font-medium text-primary-text">THANK YOU FOR BEING<br/>A PART OF OUR STORY.</span>
              <span className="text-[14px]">♡</span>
            </div>
          </div>

          {/* 2. Follow Us */}
          <div className="flex flex-col gap-4 w-full sm:w-auto px-0 lg:px-8 border-none lg:border-r border-dashed border-borders">
            <span className="font-plex text-[10px] uppercase tracking-widest text-primary-text font-bold">FOLLOW US</span>
            <div className="flex items-center gap-3 text-primary-text">
              <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer"><SocialSvg type="ig" /></div>
              <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer"><SocialSvg type="fb" /></div>
              <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer"><SocialSvg type="tw" /></div>
              <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer"><SocialSvg type="cup" /></div>
            </div>
            <span className="font-caveat text-[20px] text-secondary-text mt-2 leading-tight">Stay connected for<br/>updates, offers & more!</span>
          </div>

          {/* 3. Vintage Brand Plate */}
          <div className="flex flex-col items-center justify-center w-full sm:w-auto px-0 lg:px-8 border-none lg:border-r border-dashed border-borders">
            <div className="border-[1.5px] border-primary-text p-4 flex flex-col items-center justify-center gap-2 relative">
              {/* Corner dots */}
              <div className="absolute top-1 left-1 w-1 h-1 rounded-full bg-primary-text"></div>
              <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-primary-text"></div>
              <div className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-primary-text"></div>
              <div className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-primary-text"></div>
              
              <div className="font-plex text-[12px] uppercase tracking-[0.2em] font-bold text-primary-text flex items-center gap-2">
                <span className="text-[8px]">■</span> BREWED <span className="text-[8px]">■</span>
              </div>
              <div className="font-plex text-[10px] uppercase tracking-[0.1em] text-primary-text flex items-center gap-2">
                <span className="text-[6px]">◆</span> WITH PASSION <span className="text-[6px]">◆</span>
              </div>
              <span className="text-[12px]">♡</span>
              <div className="font-plex text-[10px] uppercase tracking-[0.1em] font-medium text-primary-text">
                SERVED WITH LOVE
              </div>
            </div>
          </div>

          {/* 4. Detailed Coffee Cup SVG */}
          <div className="flex justify-center items-center w-full sm:w-auto px-0 lg:px-8 border-none lg:border-r border-dashed border-borders">
            <div className="w-32 h-28 mix-blend-multiply opacity-90">
              <DetailedCupSaucerSvg />
            </div>
          </div>

          {/* 5. Open Everyday */}
          <div className="flex flex-col gap-4 w-full sm:w-auto pl-0 lg:pl-8">
            <div className="flex flex-col">
              <span className="font-plex text-[10px] uppercase tracking-widest text-secondary-text mb-2">OPEN EVERYDAY</span>
              <span className="font-plex text-[14px] font-bold text-primary-text">8:00 AM - 11:00 PM</span>
            </div>
            <span className="font-caveat text-[26px] text-primary-text mt-4 flex items-center gap-2">
              See you soon! <span className="text-[18px]">♡</span>
            </span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
