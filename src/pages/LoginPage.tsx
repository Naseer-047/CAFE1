import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";

// --- CUSTOM SVGS ---

const StampSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm origin-center">
    <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="38" fill="transparent" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
    
    <path id="postal-top3" d="M 20,50 A 30,30 0 0,1 80,50" fill="transparent" />
    <path id="postal-bottom3" d="M 80,50 A 30,30 0 0,1 20,50" fill="transparent" />
    
    <text className="font-plex text-[10px] uppercase tracking-[0.1em] font-medium" fill="currentColor">
      <textPath href="#postal-top3" startOffset="50%" textAnchor="middle">
        GOOD COFFEE
      </textPath>
    </text>
    <text className="font-plex text-[10px] uppercase tracking-[0.1em] font-medium" fill="currentColor">
      <textPath href="#postal-bottom3" startOffset="50%" textAnchor="middle">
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
  </svg>
);

const BrewedForYouStampSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm origin-center">
    <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="38" fill="transparent" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    
    <path id="postal-top4" d="M 20,50 A 30,30 0 0,1 80,50" fill="transparent" />
    <path id="postal-bottom4" d="M 80,50 A 30,30 0 0,1 20,50" fill="transparent" />
    
    <text className="font-plex text-[12px] uppercase tracking-[0.2em] font-bold" fill="currentColor">
      <textPath href="#postal-top4" startOffset="50%" textAnchor="middle">
        BREWED
      </textPath>
    </text>
    <text className="font-plex text-[10px] uppercase tracking-[0.3em] font-medium" fill="currentColor">
      <textPath href="#postal-bottom4" startOffset="50%" textAnchor="middle">
        YOU
      </textPath>
    </text>
    
    <circle cx="20" cy="50" r="1.5" fill="currentColor" />
    <circle cx="80" cy="50" r="1.5" fill="currentColor" />

    <text x="50" y="55" className="font-sans text-[20px]" fill="currentColor" textAnchor="middle">♡</text>
  </svg>
);

const LatteCupSvg = () => (
  <svg viewBox="0 0 200 160" className="w-full h-full text-primary-text drop-shadow-sm">
    {/* Saucer */}
    <ellipse cx="100" cy="140" rx="80" ry="15" fill="transparent" stroke="currentColor" strokeWidth="2" />
    <ellipse cx="100" cy="142" rx="65" ry="12" fill="transparent" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M 30 140 C 40 155, 160 155, 170 140" fill="none" stroke="currentColor" strokeWidth="2" />
    
    {/* Hatching under cup */}
    <path d="M 70 145 Q 100 155 130 145" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M 80 148 Q 100 156 120 148" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    
    {/* Cup Handle */}
    <path d="M 145 80 C 180 80, 180 120, 140 120" fill="transparent" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M 148 85 C 170 85, 170 115, 142 115" fill="none" stroke="currentColor" strokeWidth="1" />
    
    {/* Cup Body */}
    <path d="M 45 60 L 155 60 L 140 130 C 130 145, 70 145, 60 130 Z" fill="#f8f2e7" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="100" cy="60" rx="55" ry="15" fill="#f8f2e7" stroke="currentColor" strokeWidth="2.5" />
    
    {/* Coffee Inside (Latte Art) */}
    <ellipse cx="100" cy="60" rx="48" ry="12" fill="#d9bba0" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 85 62 C 85 55, 100 50, 115 62 C 100 70, 85 70, 85 62 Z" fill="#f8f2e7" stroke="currentColor" strokeWidth="1" />
    <path d="M 92 62 C 92 58, 100 55, 108 62 C 100 66, 92 66, 92 62 Z" fill="#d9bba0" stroke="currentColor" strokeWidth="0.5" />
    <path d="M 100 68 Q 105 75 100 80 Q 95 75 100 68 Z" fill="#f8f2e7" opacity="0.8" />
    <circle cx="100" cy="60" r="1.5" fill="#f8f2e7" />
    
    {/* Hatching for shadows */}
    <path d="M 50 70 Q 60 100 65 125" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    <path d="M 55 70 Q 65 100 70 125" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    <path d="M 60 70 Q 70 100 75 125" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    <path d="M 65 70 Q 75 100 80 125" stroke="currentColor" strokeWidth="1" opacity="0.2" />

    {/* Scattered Beans */}
    <g transform="translate(145, 140) rotate(15) scale(0.8)">
      <circle cx="0" cy="0" r="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
      <path d="M -4 4 C -2 1 2 1 4 -4" stroke="currentColor" strokeWidth="1.5" />
    </g>
    <g transform="translate(165, 145) rotate(-35) scale(0.8)">
      <circle cx="0" cy="0" r="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
      <path d="M -4 4 C -2 1 2 1 4 -4" stroke="currentColor" strokeWidth="1.5" />
    </g>
    <g transform="translate(130, 150) rotate(60) scale(0.8)">
      <circle cx="0" cy="0" r="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
      <path d="M -4 4 C -2 1 2 1 4 -4" stroke="currentColor" strokeWidth="1.5" />
    </g>
  </svg>
);

const CoffeeBranchSvg = () => (
  <svg viewBox="0 0 150 250" className="w-full h-full text-primary-text drop-shadow-sm">
    {/* Main Stem */}
    <path d="M 50 240 C 60 150, 40 80, 90 10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    
    {/* Leaf 1 (Left Bottom) */}
    <path d="M 52 190 C 20 200, 5 160, 10 130 C 25 120, 50 150, 60 170" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 52 190 C 35 170, 20 150, 10 130" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    
    {/* Leaf 2 (Right Mid) */}
    <path d="M 55 150 C 90 170, 140 150, 145 110 C 120 90, 80 110, 60 130" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 55 150 C 80 135, 110 120, 145 110" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    <path d="M 80 142 L 75 120 M 100 132 L 95 115" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />

    {/* Leaf 3 (Left Top) */}
    <path d="M 60 90 C 20 90, -5 50, 10 20 C 30 15, 55 45, 68 70" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 60 90 C 40 70, 20 45, 10 20" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />

    {/* Leaf 4 (Right Top) */}
    <path d="M 75 60 C 115 55, 130 15, 110 -10 C 90 -15, 70 20, 72 45" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 75 60 C 90 40, 100 15, 110 -10" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />

    {/* Cherries */}
    <circle cx="65" cy="180" r="7" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="78" cy="175" r="6" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="70" cy="190" r="6" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />

    <circle cx="50" cy="100" r="7" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="62" cy="110" r="6" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
    
    <circle cx="85" cy="40" r="7" fill="#f8f2e7" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const LittleCupSvg = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full text-primary-text">
    <path d="M 12 24 L 52 24 L 46 48 C 44 56, 20 56, 18 48 Z" fill="#f8f2e7" />
    <path d="M 52 28 C 60 28, 60 40, 50 40" />
    <ellipse cx="32" cy="24" rx="20" ry="4" fill="#f8f2e7" />
    <path d="M 28 12 Q 24 6 30 0 T 28 -8" strokeWidth="1.5" />
    <path d="M 36 14 Q 40 6 34 0 T 36 -8" strokeWidth="1.5" />
  </svg>
);

const LeafBadgeSvg = () => (
  <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-primary-text">
    <path d="M 20 38 L 20 20 M 20 20 C 10 20, 5 10, 20 2 C 35 10, 30 20, 20 20 Z" />
    <path d="M 20 30 C 14 30, 10 24, 20 18 C 30 24, 26 30, 20 30 Z" />
  </svg>
);

const CupBadgeSvg = () => (
  <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-primary-text">
    <path d="M 10 28 L 30 28 M 12 16 L 28 16 L 26 26 C 25 30, 15 30, 14 26 Z" />
    <path d="M 28 18 C 32 18, 32 24, 27 24" />
    <path d="M 17 8 Q 15 4 18 0" strokeWidth="1" />
    <path d="M 23 9 Q 25 5 22 1" strokeWidth="1" />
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


// --- SCHEMA ---

const loginSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }).email({
    message: "Must be a valid email",
  }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
});

type LoginSchema = z.infer<typeof loginSchema>;


export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginSchema) => {
    setIsLoading(true);
    // Simulate login API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Logged in:", data);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#E5DCC9] flex flex-col items-center overflow-x-hidden font-plex text-primary-text selection:bg-accent-brown selection:text-white py-12">
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-[1920px] mx-auto min-h-[90vh] bg-paper receipt-edge-top receipt-edge-bottom receipt-edge-right shadow-2xl flex flex-col mt-0"
        style={{}}
      >
        {/* Subtle Wrinkles/Fold marks overlay - CSS gradient for fold */}
        <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.04%22/%3E%3C/svg%3E')] opacity-50 mix-blend-multiply z-0" />
        
        {/* Coffee Stain Top Center */}
        <div className="absolute top-[5%] left-[40%] w-[400px] h-[400px] pointer-events-none z-0 overflow-hidden hidden lg:block">
          <svg viewBox="0 0 200 200" className="w-full h-full text-[#8c6239] opacity-[0.25] mix-blend-multiply drop-shadow-sm rotate-[-15deg]">
            <path d="M 100 20 C 130 15, 170 30, 180 80 C 190 130, 140 185, 100 180 C 50 185, 20 140, 25 90 C 30 40, 70 15, 100 20 Z" fill="transparent" stroke="currentColor" strokeWidth="8" />
            <path d="M 100 25 C 125 20, 160 35, 170 80 C 180 120, 135 175, 100 170 C 55 175, 30 135, 35 90 C 40 45, 75 20, 100 25 Z" fill="transparent" stroke="currentColor" strokeWidth="3" opacity="0.6" />
            <circle cx="160" cy="150" r="4" fill="currentColor" opacity="0.8" />
            <circle cx="40" cy="40" r="3" fill="currentColor" opacity="0.5" />
            <circle cx="140" cy="25" r="5" fill="currentColor" opacity="0.7" />
          </svg>
        </div>

        {/* Paper Padding Wrapper */}
        <div className="relative z-10 flex flex-col flex-grow px-[20px] pb-[20px] pt-12 md:px-[32px] md:pb-[32px] lg:px-[48px] lg:pb-[48px] xl:px-[64px] xl:pb-[64px]">
          
          {/* Back Button */}
          <div className="absolute top-6 left-6 md:top-8 md:left-8 z-50">
             <Link to="/" className="flex items-center gap-2 font-plex text-[12px] font-bold tracking-widest uppercase text-primary-text hover:text-accent-brown transition-colors">
                <ArrowLeft size={16} strokeWidth={2} /> BACK
             </Link>
          </div>

          <div className="flex flex-col relative z-10 mb-12">
            <Link to="/" className="font-bebas text-4xl leading-none tracking-wide text-button-black hover:text-accent-brown transition-colors w-max">BREW.</Link>
            <span className="text-[10px] uppercase tracking-widest text-secondary-text">Coffee & Eatery</span>
          </div>

          {/* Main Content Split */}
          <div className="flex flex-col lg:flex-row flex-grow w-full relative h-full">
            
            {/* Background dashed lines for structure */}
            <div className="absolute top-0 bottom-0 left-[55%] w-px dashed-line-y opacity-40 hidden lg:block" />
            <div className="absolute top-0 bottom-0 right-[4%] w-[6px] opacity-40 hidden lg:block" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, var(--color-borders) 2px, var(--color-borders) 4px)' }}></div>

            {/* LEFT SIDE (55%) */}
            <div className="w-full lg:w-[55%] flex flex-col justify-start pr-0 lg:pr-16 relative z-10 pb-16 lg:pb-0">
              
              <div className="w-4 h-4 border-t border-l border-primary-text mb-8 hidden lg:block opacity-60"></div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col mb-8 relative z-20"
              >
                <h1 className="font-bebas font-bold uppercase text-[clamp(4.5rem,8vw,8.5rem)] leading-[0.85] tracking-[1px] text-primary-text flex flex-col">
                  <span>WELCOME</span>
                  <span className="text-accent-brown">BACK</span>
                </h1>
                
                <div className="w-32 h-px dashed-line-x opacity-40 my-6"></div>

                <div className="relative inline-block mb-6">
                  <span className="font-cormorant italic font-medium text-[clamp(2.5rem,4vw,3rem)] text-accent-brown leading-none">Glad to see you again!</span>
                </div>
                
                <p className="font-plex text-[14px] leading-relaxed tracking-[0.3px] text-primary-text max-w-[280px]">
                  Log in to your account and<br/>continue your coffee journey with us.
                </p>
              </motion.div>

              {/* Hand drawn Coffee Cup and Branch */}
              <div className="relative flex-grow flex items-end justify-start mt-8 lg:mt-16 w-full max-w-[500px]">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] mix-blend-multiply opacity-90 z-20 absolute bottom-[-40px] left-[-20px]"
                >
                  <LatteCupSvg />
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="w-[220px] h-[340px] mix-blend-multiply opacity-70 z-10 absolute bottom-0 right-[10%]"
                >
                  <CoffeeBranchSvg />
                </motion.div>
              </div>

              {/* Stamp */}
              <motion.div 
                initial={{ opacity: 0, rotate: -20 }}
                animate={{ opacity: 1, rotate: -12 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute top-[20%] right-[10%] w-24 h-24 mix-blend-multiply opacity-80 hidden md:block pointer-events-none"
              >
                <StampSvg />
              </motion.div>

            </div>

            {/* RIGHT SIDE (45%) */}
            <div className="w-full lg:w-[45%] flex flex-col justify-center items-center lg:items-start pl-0 lg:pl-16 relative z-20">
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full max-w-md bg-[#F4E9D8] p-8 sm:p-10 shadow-[0_15px_40px_rgba(0,0,0,0.08)] relative isolate"
                style={{
                  maskImage: 'radial-gradient(circle at 0 50%, transparent 4px, black 4.5px), radial-gradient(circle at 100% 50%, transparent 4px, black 4.5px), radial-gradient(circle at 50% 0, transparent 4px, black 4.5px), radial-gradient(circle at 50% 100%, transparent 4px, black 4.5px)',
                  maskSize: '100% 16px, 100% 16px, 16px 100%, 16px 100%',
                  maskPosition: 'left, right, top, bottom',
                  maskRepeat: 'repeat-y, repeat-y, repeat-x, repeat-x'
                }}
              >
                
                <div className="flex flex-col items-center justify-center w-full mb-8">
                  <div className="w-12 h-10 mix-blend-multiply opacity-80 mb-4">
                    <LittleCupSvg />
                  </div>
                  <div className="flex items-center gap-4 w-full">
                    <div className="flex-1 h-px dashed-line-x opacity-40"></div>
                    <span className="font-plex text-[14px] font-bold tracking-[0.15em] uppercase text-primary-text">LOGIN TO YOUR ACCOUNT</span>
                    <div className="flex-1 h-px dashed-line-x opacity-40"></div>
                  </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 w-full">
                  
                  {/* Email */}
                  <div className="flex flex-col">
                    <label className="font-inter text-[11px] font-semibold tracking-widest uppercase text-primary-text mb-2">EMAIL ADDRESS</label>
                    <div className="relative flex items-center group">
                      <div className="absolute left-4 text-primary-text opacity-50 group-focus-within:opacity-100 transition-opacity">
                        <Mail size={16} strokeWidth={2} />
                      </div>
                      <input 
                        type="email" 
                        placeholder="Enter your email"
                        {...register("email")}
                        className="w-full bg-transparent border border-primary-text/40 rounded-sm py-3 pl-12 pr-4 outline-none font-plex text-[14px] text-primary-text focus:border-primary-text transition-colors placeholder:text-primary-text/30"
                      />
                    </div>
                    {errors.email && <span className="font-plex text-[11px] text-red-700 mt-2">{errors.email.message}</span>}
                  </div>

                  {/* Password */}
                  <div className="flex flex-col">
                    <label className="font-inter text-[11px] font-semibold tracking-widest uppercase text-primary-text mb-2">PASSWORD</label>
                    <div className="relative flex items-center group">
                      <div className="absolute left-4 text-primary-text opacity-50 group-focus-within:opacity-100 transition-opacity">
                        <Lock size={16} strokeWidth={2} />
                      </div>
                      <input 
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        {...register("password")}
                        className="w-full bg-transparent border border-primary-text/40 rounded-sm py-3 pl-12 pr-12 outline-none font-plex text-[14px] text-primary-text focus:border-primary-text transition-colors placeholder:text-primary-text/30"
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 text-primary-text opacity-50 hover:opacity-100 transition-opacity"
                      >
                        {showPassword ? <EyeOff size={16} strokeWidth={2} /> : <Eye size={16} strokeWidth={2} />}
                      </button>
                    </div>
                    {errors.password && <span className="font-plex text-[11px] text-red-700 mt-2">{errors.password.message}</span>}
                  </div>

                  {/* Options */}
                  <div className="flex items-center justify-between w-full mt-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-4 h-4 border border-primary-text/60 rounded-sm flex items-center justify-center group-hover:border-primary-text transition-colors relative">
                        <input type="checkbox" className="opacity-0 absolute inset-0 cursor-pointer peer" />
                        <div className="w-2 h-2 bg-primary-text rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                      </div>
                      <span className="font-plex text-[12px] text-primary-text font-medium">Remember me</span>
                    </label>
                    <a href="#" className="font-plex text-[11px] text-primary-text hover:text-accent-brown transition-colors">Forgot Password?</a>
                  </div>

                  {/* Submit */}
                  <button 
                    disabled={isLoading}
                    type="submit"
                    className="mt-4 px-6 py-4 bg-button-black text-button-text font-plex text-[14px] font-bold tracking-[0.2em] uppercase ticket-edge-horizontal hover:scale-[1.02] hover:-translate-y-[2px] transition-all duration-300 w-full flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:scale-100 disabled:hover:translate-y-0"
                  >
                    {isLoading ? "AUTHENTICATING..." : "LOGIN"} {!isLoading && <ArrowRight size={18} strokeWidth={2} />}
                  </button>

                </form>

                <div className="flex items-center gap-4 w-full my-8">
                  <div className="flex-1 h-px dashed-line-x opacity-40"></div>
                  <span className="font-plex text-[10px] font-bold tracking-widest uppercase text-primary-text">OR</span>
                  <div className="flex-1 h-px dashed-line-x opacity-40"></div>
                </div>

                <div className="flex flex-col gap-3">
                  <button className="w-full bg-paper border border-primary-text/30 py-3 flex items-center justify-center gap-3 hover:bg-[#F3EADD] hover:border-primary-text/60 transition-colors rounded-sm">
                    <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                      <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                        <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"/>
                        <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"/>
                        <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"/>
                        <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z"/>
                      </g>
                    </svg>
                    <span className="font-plex text-[12px] font-bold tracking-widest uppercase text-primary-text">CONTINUE WITH GOOGLE</span>
                  </button>
                  <button className="w-full bg-paper border border-primary-text/30 py-3 flex items-center justify-center gap-3 hover:bg-[#F3EADD] hover:border-primary-text/60 transition-colors rounded-sm">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z" style={{display:'none'}}/>
                      <path d="M16.365 15.3c0-3.324 2.711-4.912 2.833-4.985-1.544-2.257-3.94-2.56-4.793-2.61-2.023-.205-3.957 1.196-4.986 1.196-1.042 0-2.628-1.173-4.296-1.141-2.155.031-4.144 1.253-5.253 3.176-2.247 3.895-.575 9.673 1.611 12.832 1.066 1.542 2.327 3.266 4.004 3.203 1.62-.065 2.245-1.048 4.204-1.048 1.944 0 2.518 1.048 4.221 1.016 1.734-.032 2.825-1.572 3.876-3.11 1.217-1.776 1.716-3.498 1.74-3.585-.038-.016-3.161-1.213-3.161-4.944zM13.628 5.75c.895-1.082 1.5-2.585 1.336-4.08-1.282.052-2.834.855-3.762 1.93-.831.956-1.554 2.493-1.358 3.95 1.436.111 2.887-.718 3.784-1.8z" />
                    </svg>
                    <span className="font-plex text-[12px] font-bold tracking-widest uppercase text-primary-text">CONTINUE WITH APPLE</span>
                  </button>
                </div>

                <div className="w-full text-center mt-6">
                  <span className="font-plex text-[12px] text-secondary-text">Don't have an account? </span>
                  <Link to="/signup" className="font-plex text-[12px] font-bold text-accent-brown hover:underline">Sign Up</Link>
                </div>

              </motion.div>
            </div>

            {/* RIGHT SIDE DECORATIONS (Hidden on smaller screens) */}
            <div className="hidden xl:flex absolute top-10 right-2 w-16 h-full flex-col items-center gap-12 pointer-events-none z-10 opacity-70">
              
              {/* Freshly Brewed Tag */}
              <div className="w-20 p-2 border border-dashed border-primary-text flex flex-col items-center justify-center relative bg-paper shadow-sm">
                <div className="absolute top-1 left-1 w-1 h-1 rounded-full bg-primary-text"></div>
                <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-primary-text"></div>
                <div className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-primary-text"></div>
                <div className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-primary-text"></div>
                <span className="font-plex text-[8px] uppercase tracking-widest text-center leading-tight">FRESHLY<br/>BREWED<br/>FOR YOU</span>
              </div>

              {/* Vertical Barcode */}
              <div className="flex flex-col items-center gap-2">
                <svg viewBox="0 0 100 400" className="w-8 h-48 text-primary-text" preserveAspectRatio="none">
                  <rect x="0" y="0" width="100" height="6" fill="currentColor" />
                  <rect x="0" y="10" width="100" height="2" fill="currentColor" />
                  <rect x="0" y="16" width="100" height="12" fill="currentColor" />
                  <rect x="0" y="32" width="100" height="4" fill="currentColor" />
                  <rect x="0" y="40" width="100" height="8" fill="currentColor" />
                  <rect x="0" y="52" width="100" height="18" fill="currentColor" />
                  <rect x="0" y="74" width="100" height="2" fill="currentColor" />
                  <rect x="0" y="80" width="100" height="10" fill="currentColor" />
                  <rect x="0" y="94" width="100" height="4" fill="currentColor" />
                  <rect x="0" y="102" width="100" height="14" fill="currentColor" />
                  
                  <rect x="0" y="150" width="100" height="40" fill="currentColor" />
                  
                  <rect x="0" y="200" width="100" height="6" fill="currentColor" />
                  <rect x="0" y="210" width="100" height="12" fill="currentColor" />
                  <rect x="0" y="226" width="100" height="4" fill="currentColor" />
                  <rect x="0" y="234" width="100" height="8" fill="currentColor" />
                  <rect x="0" y="246" width="100" height="16" fill="currentColor" />
                  
                  <rect x="0" y="280" width="100" height="30" fill="currentColor" />
                  
                  <rect x="0" y="320" width="100" height="6" fill="currentColor" />
                  <rect x="0" y="330" width="100" height="12" fill="currentColor" />
                  <rect x="0" y="346" width="100" height="8" fill="currentColor" />
                  <rect x="0" y="358" width="100" height="42" fill="currentColor" />
                </svg>
                <span className="font-plex text-[8px] tracking-[0.3em] uppercase text-primary-text whitespace-nowrap transform -rotate-90 mt-16">
                  SIP. SAVOR. REPEAT.
                </span>
              </div>

              {/* Round Stamp Bottom Right */}
              <div className="w-16 h-16 mt-auto mb-10 mix-blend-multiply opacity-80">
                <BrewedForYouStampSvg />
              </div>

            </div>
          </div>

          {/* BOTTOM FOOTER STRIP */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-full mt-16 pt-8 border-t border-dashed border-borders flex flex-wrap lg:flex-nowrap justify-between items-center gap-8 lg:gap-4 font-plex text-[11px] text-secondary-text uppercase tracking-widest relative z-20"
          >
            <div className="flex items-center gap-4 w-full sm:w-auto border-none lg:border-r border-dashed border-borders pr-8">
              <div className="w-8 h-8 opacity-80 mix-blend-multiply"><LeafBadgeSvg /></div>
              <div className="flex flex-col">
                <span className="font-bold text-primary-text">QUALITY BEANS</span>
                <span>SOURCED GLOBALLY</span>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto border-none lg:border-r border-dashed border-borders px-0 lg:px-8">
              <div className="w-8 h-8 opacity-80 mix-blend-multiply"><LittleCupSvg /></div>
              <div className="flex flex-col">
                <span className="font-bold text-primary-text">MADE WITH CARE</span>
                <span>SERVED WITH LOVE</span>
              </div>
            </div>

            <div className="flex items-center justify-center w-full sm:w-auto px-0 lg:px-8">
              <div className="border border-dashed border-primary-text/40 px-6 py-2 flex flex-col items-center justify-center gap-1 rounded-sm shadow-sm">
                <span className="font-bold text-primary-text text-[12px]">BREW COFFEE & EATERY</span>
                <span className="flex items-center gap-2"><span className="text-[8px]">★</span> EST. 2024 <span className="text-[8px]">★</span></span>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto border-none lg:border-l border-dashed border-borders px-0 lg:px-8">
              <div className="w-8 h-8 opacity-80 mix-blend-multiply"><LeafBadgeSvg /></div>
              <div className="flex flex-col">
                <span className="font-bold text-primary-text">SUSTAINABLE</span>
                <span>ECO FRIENDLY</span>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto pl-0 lg:pl-8 border-none lg:border-l border-dashed border-borders">
              <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer text-primary-text"><SocialSvg type="ig" /></div>
              <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer text-primary-text"><SocialSvg type="fb" /></div>
              <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer text-primary-text"><SocialSvg type="tw" /></div>
              <div className="w-8 h-8 rounded-full border border-primary-text flex items-center justify-center p-2 hover:bg-primary-text hover:text-white transition-colors cursor-pointer text-primary-text"><SocialSvg type="cup" /></div>
            </div>
          </motion.div>

        </div>
      </motion.main>
    </div>
  );
}
