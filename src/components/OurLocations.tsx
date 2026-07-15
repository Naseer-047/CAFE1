import { motion } from "framer-motion";

// --- CUSTOM SVG ICONS ---

const PinSvg = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const PhoneSvg = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const ClockSvg = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const MailSvg = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const GlobeSvg = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);

const WifiSvg = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
    <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
    <line x1="12" y1="20" x2="12.01" y2="20"></line>
  </svg>
);

const CarSvg = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H9.3a2 2 0 0 0-1.6.8L5 11l-5.16.86a1 1 0 0 0-.84.99V16h3m10 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm-10 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"></path>
  </svg>
);

const PawSvg = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full" fill="currentColor">
    <path d="M12 21c-5 0-9-3-9-7s2.5-7 5-7c1 0 2 1 2 2 0-1 1-2 2-2s4 3 4 7-4 7-9 7zm-5.5-12c-1.4 0-2.5-1.6-2.5-3.5S5.1 2 6.5 2 9 3.6 9 5.5 7.9 9 6.5 9zm11 0c-1.4 0-2.5-1.6-2.5-3.5S16.1 2 17.5 2 20 3.6 20 5.5 18.9 9 17.5 9zm-2.8-5c-1.1 0-2-1.3-2-3s.9-3 2-3 2 1.3 2 3-.9 3-2 3zm-8.4 0c-1.1 0-2-1.3-2-3s.9-3 2-3 2 1.3 2 3-.9 3-2 3z"/>
  </svg>
);

const SocialSvg = ({ type }: { type: 'ig' | 'fb' | 'tw' | 'cup' }) => {
  if (type === 'ig') return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
  );
  if (type === 'fb') return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
  );
  if (type === 'tw') return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
  );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
  );
};

// --- HAND DRAWN ILLUSTRATIONS ---

const Store1Svg = () => (
  <svg viewBox="0 0 100 80" className="w-full h-full opacity-90 drop-shadow-sm text-primary-text">
    {/* Base Building */}
    <rect x="20" y="30" width="60" height="40" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 15 30 L 20 20 L 80 20 L 85 30 Z" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <rect x="35" y="10" width="30" height="10" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <text x="50" y="18" fill="currentColor" fontSize="6" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">BREW.</text>
    {/* Windows & Doors */}
    <rect x="25" y="40" width="15" height="20" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <rect x="45" y="40" width="15" height="30" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <rect x="65" y="40" width="10" height="20" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    {/* Awning stripes */}
    <path d="M 25 20 L 22 30 M 35 20 L 32 30 M 45 20 L 45 30 M 55 20 L 55 30 M 65 20 L 68 30 M 75 20 L 78 30" stroke="currentColor" strokeWidth="1" />
    {/* Hatching */}
    <path d="M 27 45 L 37 45 M 27 50 L 37 50 M 27 55 L 37 55" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
    <path d="M 67 45 L 73 45 M 67 50 L 73 50 M 67 55 L 73 55" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
  </svg>
);

const Store2Svg = () => (
  <svg viewBox="0 0 100 80" className="w-full h-full opacity-90 drop-shadow-sm text-primary-text">
    <rect x="15" y="40" width="70" height="30" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 10 40 L 15 30 L 85 30 L 90 40 Z" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <rect x="40" y="20" width="20" height="10" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <text x="50" y="28" fill="currentColor" fontSize="6" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">BREW.</text>
    {/* Windows & Doors */}
    <rect x="20" y="45" width="20" height="25" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <rect x="45" y="45" width="10" height="25" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <rect x="60" y="45" width="20" height="25" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    {/* Awning Scallops */}
    <path d="M 10 40 C 13 45 17 45 20 40 C 23 45 27 45 30 40 C 33 45 37 45 40 40 C 43 45 47 45 50 40 C 53 45 57 45 60 40 C 63 45 67 45 70 40 C 73 45 77 45 80 40 C 83 45 87 45 90 40" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    {/* Details */}
    <line x1="20" y1="30" x2="20" y2="40" stroke="currentColor" strokeWidth="1" />
    <line x1="30" y1="30" x2="30" y2="40" stroke="currentColor" strokeWidth="1" />
    <line x1="40" y1="30" x2="40" y2="40" stroke="currentColor" strokeWidth="1" />
    <line x1="50" y1="30" x2="50" y2="40" stroke="currentColor" strokeWidth="1" />
    <line x1="60" y1="30" x2="60" y2="40" stroke="currentColor" strokeWidth="1" />
    <line x1="70" y1="30" x2="70" y2="40" stroke="currentColor" strokeWidth="1" />
    <line x1="80" y1="30" x2="80" y2="40" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const Store3Svg = () => (
  <svg viewBox="0 0 100 80" className="w-full h-full opacity-90 drop-shadow-sm text-primary-text">
    <rect x="25" y="35" width="50" height="35" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    {/* Roof */}
    <path d="M 20 35 L 50 15 L 80 35 Z" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <rect x="42" y="22" width="16" height="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <text x="50" y="28" fill="currentColor" fontSize="5" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">BREW.</text>
    {/* Windows */}
    <rect x="30" y="45" width="12" height="15" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <rect x="58" y="45" width="12" height="15" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    {/* Door */}
    <rect x="45" y="45" width="10" height="25" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    {/* Bushes */}
    <path d="M 20 70 C 20 65 25 60 30 65 C 35 60 40 65 40 70" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 60 70 C 60 65 65 60 70 65 C 75 60 80 65 80 70" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const VintageMapSvg = () => (
  <svg viewBox="0 0 400 300" className="w-full h-full text-primary-text opacity-70">
    <rect width="400" height="300" fill="#E8DEC6" opacity="0.3" />
    
    {/* Subtle Grid */}
    <g stroke="currentColor" strokeWidth="0.5" opacity="0.3">
      <line x1="50" y1="0" x2="50" y2="300" />
      <line x1="150" y1="0" x2="150" y2="300" />
      <line x1="250" y1="0" x2="250" y2="300" />
      <line x1="350" y1="0" x2="350" y2="300" />
      <line x1="0" y1="50" x2="400" y2="50" />
      <line x1="0" y1="150" x2="400" y2="150" />
      <line x1="0" y1="250" x2="400" y2="250" />
    </g>

    {/* Small Roads */}
    <g stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.5">
      <path d="M 0 30 Q 150 50 400 80" />
      <path d="M 0 120 Q 200 150 400 130" />
      <path d="M 0 220 Q 150 180 400 250" />
      <path d="M 80 0 Q 60 150 120 300" />
      <path d="M 220 0 Q 250 150 200 300" />
      <path d="M 320 0 Q 300 150 350 300" />
      <path d="M 120 50 L 220 120 L 320 80" />
      <path d="M 80 180 L 150 220 L 250 180" />
    </g>

    {/* Main Arterials */}
    <g stroke="currentColor" strokeWidth="2.5" fill="none" opacity="0.8">
      <path d="M -10 100 Q 150 200 410 40" />
      <path d="M 150 -10 Q 150 150 280 310" />
    </g>
    
    {/* Location Pins */}
    
    {/* Jayanagar - Bottom Left */}
    <g transform="translate(100, 220)">
      <path d="M0 -15 C-6 -15 -10 -11 -10 -5 C-10 2 0 15 0 15 C0 15 10 2 10 -5 C10 -11 6 -15 0 -15 Z" fill="currentColor" />
      <circle cx="0" cy="-6" r="3" fill="#f8f2e7" />
      <rect x="12" y="-12" width="70" height="14" fill="currentColor" rx="2" />
      <text x="17" y="-3" fill="#f8f2e7" fontSize="8" fontWeight="bold" fontFamily="sans-serif">JAYANAGAR</text>
    </g>

    {/* Koramangala - Middle Right */}
    <g transform="translate(260, 160)">
      <path d="M0 -15 C-6 -15 -10 -11 -10 -5 C-10 2 0 15 0 15 C0 15 10 2 10 -5 C10 -11 6 -15 0 -15 Z" fill="currentColor" />
      <circle cx="0" cy="-6" r="3" fill="#f8f2e7" />
      <rect x="12" y="-12" width="80" height="14" fill="currentColor" rx="2" />
      <text x="17" y="-3" fill="#f8f2e7" fontSize="8" fontWeight="bold" fontFamily="sans-serif">KORAMANGALA</text>
    </g>

    {/* Indiranagar - Top Right */}
    <g transform="translate(320, 70)">
      <path d="M0 -15 C-6 -15 -10 -11 -10 -5 C-10 2 0 15 0 15 C0 15 10 2 10 -5 C10 -11 6 -15 0 -15 Z" fill="currentColor" />
      <circle cx="0" cy="-6" r="3" fill="#f8f2e7" />
      <rect x="12" y="-12" width="75" height="14" fill="currentColor" rx="2" />
      <text x="17" y="-3" fill="#f8f2e7" fontSize="8" fontWeight="bold" fontFamily="sans-serif">INDIRANAGAR</text>
    </g>
  </svg>
);

const RoundPostalStampSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm origin-center" style={{ transform: 'rotate(-10deg)' }}>
    <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="38" fill="transparent" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
    <path id="postal-top" d="M 20,50 A 30,30 0 0,1 80,50" fill="transparent" />
    <path id="postal-bottom" d="M 80,50 A 30,30 0 0,1 20,50" fill="transparent" />
    <text className="font-plex text-[10px] uppercase tracking-[0.2em] font-medium" fill="currentColor">
      <textPath href="#postal-top" startOffset="50%" textAnchor="middle">
        GOOD COFFEE
      </textPath>
    </text>
    <text className="font-plex text-[10px] uppercase tracking-[0.2em] font-medium" fill="currentColor">
      <textPath href="#postal-bottom" startOffset="50%" textAnchor="middle">
        EVERYWHERE
      </textPath>
    </text>
    <g transform="translate(42, 35) scale(0.7)">
      <path d="M12 2C6.48 2 2 6.48 2 12s10 12 10 12 10-6.48 10-12S17.52 2 12 2zm0 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" fill="currentColor" />
    </g>
    {/* Cancellation lines cutting through */}
    <path d="M 70 30 Q 80 20 90 30 T 110 30 T 130 30" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M 75 40 Q 85 30 95 40 T 115 40 T 135 40" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M 80 50 Q 90 40 100 50 T 120 50 T 140 50" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M 85 60 Q 95 50 105 60 T 125 60 T 145 60" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>
);

const RoundCareStampSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-accent-brown drop-shadow-sm origin-center" style={{ transform: 'rotate(15deg)' }}>
    <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="1" />
    <circle cx="50" cy="50" r="42" fill="transparent" stroke="currentColor" strokeWidth="1" />
    <path id="care-top" d="M 15,50 A 35,35 0 0,1 85,50" fill="transparent" />
    <path id="care-bottom" d="M 85,50 A 35,35 0 0,1 15,50" fill="transparent" />
    <text className="font-plex text-[12px] uppercase tracking-[0.2em] font-bold" fill="currentColor">
      <textPath href="#care-top" startOffset="50%" textAnchor="middle">
        BREWED
      </textPath>
    </text>
    <text className="font-plex text-[12px] uppercase tracking-[0.2em] font-bold" fill="currentColor">
      <textPath href="#care-bottom" startOffset="50%" textAnchor="middle">
        WITH CARE
      </textPath>
    </text>
    <text x="50" y="48" fill="currentColor" fontSize="6" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">EST.</text>
    <text x="50" y="58" fill="currentColor" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">2024</text>
    <circle cx="20" cy="50" r="1.5" fill="currentColor" />
    <circle cx="80" cy="50" r="1.5" fill="currentColor" />
  </svg>
);

const CoffeeBranchSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text opacity-90 drop-shadow-sm">
    <path d="M 20 80 Q 50 50 80 20" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M 30 70 C 20 60, 10 50, 15 40 C 25 35, 40 45, 45 55" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 50 50 C 40 40, 30 30, 35 20 C 45 15, 60 25, 65 35" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 40 80 C 50 90, 60 100, 70 95 C 80 85, 70 70, 60 60" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 60 60 C 70 70, 80 80, 90 75 C 100 65, 90 50, 80 40" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="48" cy="62" r="3" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="55" cy="55" r="3" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="38" cy="52" r="3" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 25 55 L 40 45 M 45 35 L 60 25 M 50 75 L 65 65 M 70 55 L 85 45" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
  </svg>
);


// --- MAIN COMPONENT ---

export default function OurLocations() {
  const locations = [
    {
      name: "KORAMANGALA",
      address: "#12, 5th Block,\nKoramangala,\nBangalore - 560095",
      phone: "+91 98765 43210",
      hours: "8:00 AM - 11:00 PM",
      StoreSvg: Store1Svg
    },
    {
      name: "INDIRANAGAR",
      address: "#45, 12th Main,\nIndiranagar,\nBangalore - 560038",
      phone: "+91 91234 56789",
      hours: "8:00 AM - 11:00 PM",
      StoreSvg: Store2Svg
    },
    {
      name: "JAYANAGAR",
      address: "#78, 4th T Block,\nJayanagar,\nBangalore - 560041",
      phone: "+91 99876 54321",
      hours: "8:00 AM - 11:00 PM",
      StoreSvg: Store3Svg
    }
  ];

  return (
    <section id="locations" className="relative w-full bg-paper py-24 px-[20px] md:px-[32px] lg:px-[48px] xl:px-[64px] overflow-hidden receipt-edge-top receipt-edge-bottom shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex justify-center -mt-4 mb-4 z-10">
      
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/[0.015] to-transparent opacity-50 mix-blend-multiply" />
      
      {/* Huge Coffee Stain (Left) */}
      <div className="absolute top-[20%] left-[-150px] w-[300px] h-[300px] pointer-events-none z-0 overflow-hidden hidden lg:block">
        <svg viewBox="0 0 200 200" className="w-full h-full text-[#8c6239] opacity-[0.2] mix-blend-multiply">
          <path d="M 100 20 C 150 15, 180 50, 175 100 C 180 140, 140 185, 100 180 C 50 185, 20 150, 25 100 C 20 50, 60 15, 100 20 Z" fill="transparent" stroke="currentColor" strokeWidth="4" />
        </svg>
      </div>

      {/* Small Coffee Stain (Top Right) */}
      <div className="absolute top-[-20px] right-[-50px] w-[200px] h-[200px] pointer-events-none z-0 overflow-hidden">
        <svg viewBox="0 0 200 200" className="w-full h-full text-[#8c6239] opacity-[0.25] mix-blend-multiply">
          <circle cx="100" cy="100" r="70" fill="transparent" stroke="currentColor" strokeWidth="3" />
          <circle cx="95" cy="105" r="65" fill="transparent" stroke="currentColor" strokeWidth="1" opacity="0.6" />
        </svg>
      </div>

      <div className="w-full max-w-[1920px] flex flex-col relative z-10">
        
        {/* HEADER */}
        <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6 border-b border-dashed border-borders pb-6">
          <div className="flex flex-col">
            <span className="font-bebas text-5xl leading-none tracking-wide text-button-black">BREW.</span>
            <span className="text-[10px] uppercase tracking-widest text-secondary-text">Coffee & Eatery</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-4 md:w-8 h-[1px] bg-primary-text opacity-40"></div>
            <span className="font-plex text-[10px] md:text-[12px] tracking-[4px] uppercase text-primary-text">FIND YOUR NEAREST BREW</span>
            <div className="w-4 md:w-8 h-[1px] bg-primary-text opacity-40"></div>
          </div>

          <div className="border border-dashed border-borders p-4 bg-paper shadow-sm ticket-edge-horizontal flex flex-col text-[10px] uppercase tracking-[0.2em] font-plex text-secondary-text">
            <span>MORE THAN COFFEE.</span>
            <span>IT'S AN EXPERIENCE.</span>
          </div>
        </div>

        {/* MAIN HEADING */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 relative">
          <div className="flex flex-col">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-bebas font-bold text-[clamp(4.5rem,8vw,7.5rem)] leading-[0.8] tracking-[1px] flex gap-4 md:gap-6"
            >
              <span className="text-primary-text">OUR</span>
              <span className="text-accent-brown">LOCATIONS</span>
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-cormorant italic font-medium text-[clamp(1.5rem,2.5vw,2.25rem)] text-secondary-text mt-4"
            >
              Great coffee is always around the corner.
            </motion.div>
          </div>
          
          <div className="absolute right-0 md:right-[10%] top-0 w-32 h-32 hidden md:block opacity-80 mix-blend-multiply pointer-events-none">
             <RoundPostalStampSvg />
          </div>
        </div>
        
        {/* MAIN SPLIT LAYOUT */}
        <div className="flex flex-col xl:flex-row gap-16 xl:gap-12 w-full mb-16">
          
          {/* LEFT COLUMN: LOCATION CARDS (65%) */}
          <div className="w-full xl:w-[65%] grid grid-cols-1 md:grid-cols-3 gap-0">
            {locations.map((loc, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -4 }}
                className={`flex flex-col items-center text-center p-6 lg:p-8 ${idx !== locations.length - 1 ? 'border-b md:border-b-0 md:border-r border-dashed border-borders' : ''} group`}
              >
                {/* Store SVG */}
                <div className="w-40 h-32 mb-8 opacity-90 group-hover:opacity-100 transition-opacity">
                  <loc.StoreSvg />
                </div>
                
                {/* Location Title */}
                <div className="flex items-center gap-2 mb-4 text-primary-text">
                  <div className="w-4 h-4"><PinSvg /></div>
                  <h3 className="font-inter font-bold text-[16px] uppercase tracking-widest">{loc.name}</h3>
                </div>

                {/* Address */}
                <div className="font-plex text-[12px] text-secondary-text leading-loose mb-6 min-h-[70px]">
                  {loc.address.split('\n').map((line, i) => <div key={i}>{line}</div>)}
                </div>

                {/* Contact Info */}
                <div className="w-full border-t border-dashed border-borders pt-4 flex flex-col gap-3 font-plex text-[11px] text-primary-text mb-8">
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-3 h-3"><PhoneSvg /></div>
                    <span>{loc.phone}</span>
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-3 h-3"><ClockSvg /></div>
                    <span>{loc.hours}</span>
                  </div>
                </div>

                {/* Button */}
                <button className="w-full py-3 border border-dashed border-borders text-[11px] font-plex uppercase tracking-widest text-primary-text hover:bg-black/5 hover:-translate-y-1 transition-all duration-300">
                  Get Directions →
                </button>
              </motion.div>
            ))}
          </div>

          {/* RIGHT COLUMN: MAP (35%) */}
          <div className="w-full xl:w-[35%] flex flex-col pt-4 xl:pt-0 border-t xl:border-t-0 border-dashed border-borders xl:pl-8">
            
            {/* Map Frame */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.6 }}
              className="relative bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transform rotate-[1deg] w-full aspect-[4/3] mb-10"
            >
              {/* Masking tape */}
              <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-24 h-8 bg-[#e3cba6] opacity-90 shadow-[0_2px_5px_rgba(0,0,0,0.1)] rotate-[-2deg] z-10 ticket-edge-horizontal mix-blend-multiply"></div>
              
              <div className="w-full h-full border border-borders/30 relative overflow-hidden bg-[#E8DEC6]/20">
                <VintageMapSvg />
              </div>

              {/* Overlays */}
              <div className="absolute bottom-[-30px] right-[-30px] w-48 h-48 opacity-90 pointer-events-none mix-blend-multiply drop-shadow-md z-20">
                <CoffeeBranchSvg />
              </div>
              
              <div className="absolute bottom-[-10px] right-[40px] w-28 h-28 opacity-90 mix-blend-multiply z-30">
                <RoundCareStampSvg />
              </div>
            </motion.div>

            {/* Below Map Info */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
              
              <div className="flex flex-col gap-6">
                <div className="flex flex-col">
                  <span className="font-plex text-[10px] uppercase tracking-widest text-secondary-text mb-2">OPEN EVERYDAY</span>
                  <span className="font-plex text-[14px] font-medium text-primary-text">8:00 AM - 11:00 PM</span>
                </div>
                
                <div className="flex flex-col">
                  <span className="font-plex text-[10px] uppercase tracking-widest text-secondary-text mb-3">FOLLOW US</span>
                  <div className="flex items-center gap-3 text-primary-text">
                    <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer"><SocialSvg type="ig" /></div>
                    <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer"><SocialSvg type="fb" /></div>
                    <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer"><SocialSvg type="tw" /></div>
                    <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer"><SocialSvg type="cup" /></div>
                  </div>
                </div>
              </div>

              <div className="border border-dashed border-borders p-5 bg-paper ticket-edge-horizontal flex flex-col">
                <span className="font-plex text-[11px] uppercase tracking-widest font-bold text-primary-text mb-4">GET IN TOUCH</span>
                <div className="flex flex-col gap-3 font-plex text-[11px] text-secondary-text">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3"><PhoneSvg /></div>
                    <span>+91 98765 43210</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3"><MailSvg /></div>
                    <span>hello@brewcoffee.in</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3"><GlobeSvg /></div>
                    <span>www.brewcoffee.in</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* BOTTOM FEATURES STRIP */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full pt-8 border-t border-dashed border-borders flex flex-wrap lg:flex-nowrap justify-between items-center gap-6 md:gap-8 font-plex text-[11px] text-primary-text font-medium uppercase tracking-widest relative"
        >
          
          <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
            <div className="w-5 h-5 opacity-80"><WifiSvg /></div>
            <span>FREE WI-FI</span>
          </div>

          <div className="w-px h-8 bg-borders opacity-50 hidden lg:block border-l border-dashed border-borders"></div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
            <div className="w-5 h-5 opacity-80"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 17h20M5 17v4M19 17v4M5 7v10M19 7v10M5 11h14M8 7c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg></div>
            <span>COMFY SEATING</span>
          </div>

          <div className="w-px h-8 bg-borders opacity-50 hidden lg:block border-l border-dashed border-borders"></div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
            <div className="w-5 h-5 opacity-80"><CarSvg /></div>
            <span>EASY PARKING</span>
          </div>

          <div className="w-px h-8 bg-borders opacity-50 hidden lg:block border-l border-dashed border-borders"></div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
            <div className="w-5 h-5 opacity-80"><PawSvg /></div>
            <span>PET FRIENDLY</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
