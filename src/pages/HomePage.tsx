import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SignatureMenu from "../components/SignatureMenu";
import AboutUs from "../components/AboutUs";
import OurLocations from "../components/OurLocations";
import ContactFooter from "../components/ContactFooter";
import "../index.css"; // Ensure this is importing our tailwind styles

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#E5DCC9] flex flex-col items-center overflow-x-hidden font-plex text-primary-text selection:bg-accent-brown selection:text-white">
      {/* Global Dynamic Navbar */}
      <div 
        className={`w-full z-[100] transition-all duration-700 ease-in-out ${
          isScrolled 
            ? "fixed top-0 left-0 right-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.08)] translate-y-0" 
            : "absolute top-0 left-0 right-0 drop-shadow-none"
        }`}
      >
        <motion.nav 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className={`flex items-center justify-between w-full max-w-[1920px] mx-auto transition-all duration-700 ease-in-out ${
            isScrolled 
              ? "px-[20px] md:px-[32px] lg:px-[48px] xl:px-[64px] pt-4 pb-6 bg-paper receipt-edge-bottom" 
              : "px-[20px] md:px-[32px] lg:px-[48px] xl:px-[64px] pt-6 lg:pt-8 pb-6 border-b border-dashed border-borders"
          }`}
        >
          {isScrolled && (
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/[0.015] to-transparent opacity-50 mix-blend-multiply z-0" />
          )}
          
          <div className="flex flex-col relative z-10">
            <span className="font-bebas text-4xl leading-none tracking-wide text-button-black">BREW.</span>
            <span className="text-[10px] uppercase tracking-widest text-secondary-text hidden sm:block">Coffee & Eatery</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-inter font-medium text-[16px] text-primary-text relative z-10">
            <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-accent-brown transition-colors">Home</a>
            <a href="#menu" onClick={(e) => scrollToSection(e, 'menu')} className="hover:text-accent-brown transition-colors">Menu</a>
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-accent-brown transition-colors">About Us</a>
            <a href="#locations" onClick={(e) => scrollToSection(e, 'locations')} className="hover:text-accent-brown transition-colors">Locations</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-accent-brown transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-6 relative z-10">
            <Link to="/login" className="hidden sm:flex items-center gap-2 font-inter font-medium text-[16px] hover:text-accent-brown transition-colors">
              <User size={18} strokeWidth={2} />
              <span>Log In</span>
            </Link>
            <button className="ticket-button ticket-edge-horizontal bg-button-black text-button-text font-inter font-medium text-[14px] px-6 py-3 flex items-center gap-2 hover:-translate-y-[2px] hover:scale-[1.03] transition-all duration-300">
              ORDER NOW
              <ArrowRight size={16} strokeWidth={2} />
            </button>
          </div>
        </motion.nav>
      </div>

      <motion.main
        id="home"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-[1920px] mx-auto min-h-screen bg-paper receipt-edge-top receipt-edge-bottom receipt-edge-right shadow-2xl flex flex-col mt-0"
        style={{}}
      >
        {/* Subtle Wrinkles/Fold marks overlay - CSS gradient for fold */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/[0.015] to-transparent bg-[length:100%_400px] opacity-50 mix-blend-multiply" />

        {/* Paper Padding Wrapper */}
        <div className="relative z-10 flex flex-col flex-grow px-[20px] pb-[20px] pt-4 md:px-[32px] md:pb-[32px] lg:px-[48px] lg:pb-[48px] xl:px-[64px] xl:pb-[64px]">
          
          {/* Permanent Placeholder for the absolute Navbar to prevent overlapping the hero content */}
          <div className="h-[76px] w-full" aria-hidden="true" />

          {/* Main Hero Content */}
          <div className="flex flex-col lg:flex-row flex-grow w-full mt-8 relative">
            
            {/* Background dashed lines for structure */}
            <div className="absolute top-0 bottom-0 left-[4%] w-px dashed-line-y opacity-40 hidden lg:block" />
            <div className="absolute top-0 bottom-0 right-[25%] w-px dashed-line-y opacity-40 hidden lg:block" />
            <div className="absolute top-[15%] left-0 right-0 h-px dashed-line-x opacity-40 hidden lg:block" />

            {/* Left Side: 45% */}
            <div className="w-full lg:w-[45%] flex flex-col justify-center pr-0 lg:pr-12 relative z-10 pt-8 lg:pt-0">
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-3 h-3 border-t border-l border-primary-text"></div>
                <span className="text-sm tracking-widest uppercase text-secondary-text">EST. 2024</span>
              </div>

              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                className="flex flex-col mb-6 md:mb-8"
              >
                <h1 className="font-bebas font-bold uppercase text-[clamp(4rem,7vw,7.5rem)] leading-[0.85] tracking-[1px] text-primary-text flex flex-col">
                  <span>BREWED</span>
                  <span>FOR YOUR</span>
                </h1>
                <span className="font-cormorant italic font-medium text-accent-brown text-[clamp(4.5rem,8vw,8.125rem)] leading-[0.7] mt-2 lg:-mt-2 lowercase">
                  moment.
                </span>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="font-plex text-[clamp(0.875rem,1vw,0.9375rem)] font-normal text-secondary-text leading-relaxed tracking-[0.3px] max-w-md mb-8 md:mb-10"
              >
                Specialty coffee, fresh bites, <br className="hidden sm:block"/>
                and a cozy space to fuel your day.
              </motion.p>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap items-center gap-4"
              >
                {/* Primary Button */}
                <button className="ticket-button ticket-edge-horizontal bg-button-black text-button-text font-inter font-medium text-[14px] uppercase tracking-wider px-8 py-4 flex items-center gap-3 hover:-translate-y-[2px] hover:scale-[1.03] transition-all duration-300">
                  ORDER NOW
                  <ArrowRight size={16} strokeWidth={2} />
                </button>

                {/* Secondary Button */}
                <button className="receipt-button ticket-edge-horizontal text-primary-text font-inter font-medium text-[14px] uppercase tracking-wider px-8 py-4 hover:shadow-[0_4px_14px_var(--color-paper-shadow)] hover:-translate-y-[2px] hover:scale-[1.03] transition-all duration-300 bg-paper">
                  VIEW MENU
                </button>
              </motion.div>
            </div>

            {/* Right Side: 55% */}
            <div className="w-full lg:w-[55%] flex flex-col items-center justify-center relative mt-16 lg:mt-0 min-h-[400px]">
              
              {/* Receipt Info Top Right */}
              <div className="absolute top-0 right-0 flex flex-col items-end text-[clamp(0.6rem,0.8vw,0.75rem)] font-plex text-secondary-text text-right gap-1 hidden md:flex border-l border-dashed border-borders pl-4 md:pl-6 pb-4 md:pb-6">
                <div className="flex gap-4 w-full justify-between">
                  <span className="uppercase tracking-widest">Table NO.</span>
                  <span className="uppercase tracking-widest">Dine IN</span>
                </div>
                <div className="flex gap-4 w-full justify-between items-end mt-1">
                  <span className="text-[clamp(1.5rem,3vw,2.25rem)] font-bebas text-primary-text leading-none">07</span>
                  <div className="flex flex-col text-[clamp(0.5rem,0.6vw,0.625rem)] leading-tight">
                    <span>TAKE YOUR TIME.</span>
                    <span>YOU'RE HOME.</span>
                  </div>
                </div>
                <div className="w-full h-px dashed-line-x mt-4 opacity-50"></div>
              </div>

              {/* Hand-drawn Flower Vase */}
              <img 
                src="/vase.png" 
                alt="Flower vase" 
                loading="lazy"
                className="absolute top-[5%] xl:top-10 right-[15%] xl:right-[20%] w-[25vw] max-w-[120px] md:max-w-[150px] lg:max-w-[180px] opacity-80 mix-blend-multiply drop-shadow-sm pointer-events-none"
              />

              {/* Main Coffee Illustration */}
              <motion.img 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                whileHover={{ rotate: 0.5 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                src="/coffee.png" 
                alt="Coffee cup" 
                loading="lazy"
                className="w-[80vw] md:w-[60vw] lg:w-[45vw] xl:w-[500px] object-contain mix-blend-multiply drop-shadow-md z-10 relative mt-20 lg:mt-0"
              />

              {/* Cafe Stamp */}
              <motion.img 
                whileHover={{ y: -5, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                src="/stamp.png" 
                alt="Cafe Stamp" 
                loading="lazy"
                className="absolute bottom-10 right-4 lg:right-10 w-[20vw] max-w-[100px] md:max-w-[130px] lg:max-w-[150px] opacity-70 mix-blend-multiply cursor-pointer"
              />

            </div>
          </div>

          {/* Footer Strip */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-full mt-auto pt-6 border-t border-dashed border-borders flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-0 font-plex text-[13px] text-secondary-text uppercase tracking-widest"
          >
            <div className="flex flex-col gap-1">
              <span>THANK YOU!</span>
              <span>SEE YOU SOON.</span>
            </div>

            <div className="flex flex-col gap-1 md:items-center border-l-0 md:border-l border-dashed border-borders md:pl-12">
              <span>BREW COFFEE & EATERY</span>
              <span>WHERE EVERY CUP TELLS A STORY.</span>
            </div>

            <div className="flex items-center gap-8 border-l-0 md:border-l border-dashed border-borders md:pl-12">
              <span className="font-bold text-primary-text">TOTAL</span>
              <span className="font-plex text-2xl text-primary-text font-medium">00.00</span>
            </div>

            <div className="hidden md:flex h-12 w-24 border-l border-dashed border-borders pl-8 flex-col justify-center">
              {/* Fake barcode */}
              <div className="w-full h-8 flex items-end gap-[2px]">
                <div className="w-[3px] h-full bg-primary-text"></div>
                <div className="w-[1px] h-[80%] bg-primary-text"></div>
                <div className="w-[4px] h-full bg-primary-text"></div>
                <div className="w-[2px] h-[90%] bg-primary-text"></div>
                <div className="w-[1px] h-full bg-primary-text"></div>
                <div className="w-[3px] h-[70%] bg-primary-text"></div>
                <div className="w-[5px] h-full bg-primary-text"></div>
                <div className="w-[1px] h-[100%] bg-primary-text"></div>
                <div className="w-[2px] h-full bg-primary-text"></div>
                <div className="w-[3px] h-[80%] bg-primary-text"></div>
                <div className="w-[1px] h-full bg-primary-text"></div>
                <div className="w-[4px] h-[90%] bg-primary-text"></div>
                <div className="w-[2px] h-full bg-primary-text"></div>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.main>
      
      {/* Signature Menu Section */}
      <SignatureMenu />

      {/* About Us Section */}
      <AboutUs />

      {/* Our Locations Section */}
      <OurLocations />

      {/* Contact and Footer Section */}
      <ContactFooter />
    </div>
  );
}
