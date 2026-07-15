import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail, User, Phone } from "lucide-react";

// --- CUSTOM SVGS ---

const StampHeartSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm origin-center">
    <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="38" fill="transparent" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
    
    <path id="postal-top-heart" d="M 20,50 A 30,30 0 0,1 80,50" fill="transparent" />
    <path id="postal-bottom-heart" d="M 80,50 A 30,30 0 0,1 20,50" fill="transparent" />
    
    <text className="font-plex text-[11px] uppercase tracking-[0.1em] font-medium" fill="currentColor">
      <textPath href="#postal-top-heart" startOffset="50%" textAnchor="middle">
        GOOD COFFEE
      </textPath>
    </text>
    <text className="font-plex text-[11px] uppercase tracking-[0.1em] font-medium" fill="currentColor">
      <textPath href="#postal-bottom-heart" startOffset="50%" textAnchor="middle">
        GOOD VIBES
      </textPath>
    </text>
    
    <circle cx="20" cy="50" r="1.5" fill="currentColor" />
    <circle cx="80" cy="50" r="1.5" fill="currentColor" />

    {/* Heart Center */}
    <g transform="translate(50, 48) scale(1.5)">
      <path d="M 0 4 C -4 -2, -10 2, -6 7 L 0 12 L 6 7 C 10 2, 4 -2, 0 4 Z" fill="transparent" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </g>
  </svg>
);

const WelcomeStampSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm origin-center">
    <circle cx="50" cy="50" r="42" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="35" fill="transparent" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    
    <path id="postal-top-welcome" d="M 20,50 A 30,30 0 0,1 80,50" fill="transparent" />
    <path id="postal-bottom-welcome" d="M 80,50 A 30,30 0 0,1 20,50" fill="transparent" />
    
    <text className="font-plex text-[11px] uppercase tracking-[0.1em] font-bold" fill="currentColor">
      <textPath href="#postal-top-welcome" startOffset="50%" textAnchor="middle">
        WELCOME
      </textPath>
    </text>
    <text className="font-plex text-[11px] uppercase tracking-[0.2em] font-bold" fill="currentColor">
      <textPath href="#postal-bottom-welcome" startOffset="50%" textAnchor="middle">
        TO BREW
      </textPath>
    </text>
    
    <circle cx="20" cy="50" r="1.5" fill="currentColor" />
    <circle cx="80" cy="50" r="1.5" fill="currentColor" />

    {/* Small Cup Center */}
    <g transform="translate(42, 45) scale(0.6)">
      <path d="M 4 8 L 22 8 L 20 20 C 19 24, 7 24, 6 20 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 22 10 C 26 10, 26 16, 21 16" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M 11 2 Q 9 0 11 -2 M 15 2 Q 13 0 15 -2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  </svg>
);

const PourOverSvg = () => (
  <svg viewBox="0 0 350 450" className="w-full h-full text-primary-text drop-shadow-sm">
    {/* Kettle */}
    <g transform="translate(140, 50)">
      {/* Kettle Body */}
      <path d="M 40 80 C 10 80, 0 130, 0 150 C 0 160, 10 170, 40 170 L 100 170 C 130 170, 140 160, 140 150 C 140 130, 130 80, 100 80 Z" fill="#f8f2e7" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M 50 80 L 90 80 L 85 70 L 55 70 Z" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M 70 60 C 80 60, 80 70, 70 70 C 60 70, 60 60, 70 60 Z" fill="transparent" stroke="currentColor" strokeWidth="2" />
      
      {/* Kettle Lid Details */}
      <path d="M 45 85 L 95 85" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      
      {/* Kettle Handle */}
      <path d="M 130 90 C 180 90, 180 160, 140 160" fill="transparent" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      
      {/* Gooseneck Spout */}
      <path d="M 15 140 C -40 140, -40 70, -80 70" fill="transparent" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      
      {/* Hatching for Kettle Shadows - Denser for better look */}
      <path d="M 10 130 C 10 160, 30 165, 40 165" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path d="M 15 120 C 15 160, 40 160, 50 160" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <path d="M 20 110 C 20 155, 50 155, 60 155" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <path d="M 25 100 C 25 150, 60 150, 70 150" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      
      <path d="M 120 90 C 130 120, 130 150, 120 165" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path d="M 110 90 C 120 120, 120 150, 110 165" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <path d="M 100 90 C 110 120, 110 150, 100 160" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </g>

    {/* Water Stream */}
    <path d="M 60 125 L 60 190" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 5" opacity="0.7" />
    <path d="M 58 135 L 58 180" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 6" opacity="0.5" />
    
    {/* Steam */}
    <path d="M 65 170 Q 75 140 65 120 Q 55 100 65 70" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    <path d="M 45 170 Q 35 140 45 120 Q 55 100 45 70" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    <path d="M 55 160 Q 65 130 55 110 Q 45 90 55 60" fill="transparent" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />

    {/* V60 Dripper */}
    <g transform="translate(10, 180)">
      <path d="M 0 0 L 100 0 L 65 70 L 35 70 Z" fill="#f8f2e7" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      {/* V60 Grooves */}
      <path d="M 15 5 L 40 65" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <path d="M 30 5 L 48 65" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <path d="M 45 5 L 55 65" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <path d="M 60 5 L 62 65" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <path d="M 75 5 L 70 65" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <path d="M 90 5 L 78 65" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      
      {/* Dripper Base */}
      <ellipse cx="50" cy="72" rx="25" ry="4" fill="#f8f2e7" stroke="currentColor" strokeWidth="3" />
    </g>

    {/* Glass Carafe */}
    <g transform="translate(10, 255)">
      {/* Carafe Neck */}
      <path d="M 38 0 L 62 0 L 60 30 L 40 30 Z" fill="transparent" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Carafe Body */}
      <path d="M 40 30 C 0 50, -10 110, 15 130 C 35 145, 65 145, 85 130 C 110 110, 100 50, 60 30 Z" fill="#f8f2e7" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      {/* Carafe Handle */}
      <path d="M 88 50 C 115 50, 125 70, 100 100" fill="transparent" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      
      {/* Coffee Inside Carafe */}
      <path d="M 10 100 C 5 110, 15 130, 30 135 C 50 142, 80 130, 90 100 C 50 105, 30 95, 10 100 Z" fill="currentColor" opacity="0.85" />
      <ellipse cx="50" cy="100" rx="40" ry="10" fill="currentColor" opacity="0.9" />
      
      {/* Reflections/Hatching on Glass */}
      <path d="M 10 60 C 0 90, 10 110, 20 120" stroke="currentColor" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
      <path d="M 15 60 C 5 90, 15 110, 25 120" stroke="currentColor" strokeWidth="1.5" opacity="0.4" strokeLinecap="round" />
      <path d="M 85 60 C 95 80, 95 100, 85 110" stroke="currentColor" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
      
      {/* Measuring Marks */}
      <line x1="80" y1="60" x2="85" y2="60" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <line x1="82" y1="70" x2="85" y2="70" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <line x1="80" y1="80" x2="85" y2="80" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
    </g>

    {/* Mug */}
    <g transform="translate(140, 310)">
      <path d="M 0 0 L 80 0 C 80 40, 70 60, 40 60 C 10 60, 0 40, 0 0 Z" fill="#f8f2e7" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="40" cy="0" rx="40" ry="12" fill="#f8f2e7" stroke="currentColor" strokeWidth="3" />
      <ellipse cx="40" cy="0" rx="35" ry="9" fill="#d9bba0" stroke="currentColor" strokeWidth="2" />
      
      {/* Mug Handle */}
      <path d="M 80 10 C 105 10, 105 45, 75 45" fill="transparent" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      
      <text x="40" y="42" className="font-bebas tracking-[0.1em]" fontSize="24" fill="currentColor" textAnchor="middle">BREW.</text>
      <text x="40" y="52" className="font-plex uppercase tracking-widest" fontSize="6" fill="currentColor" textAnchor="middle">Coffee & Eatery</text>
      
      {/* Steam from Mug */}
      <path d="M 30 -15 Q 20 -30, 30 -45" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <path d="M 50 -10 Q 60 -25, 50 -40" fill="transparent" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </g>

    {/* Coffee Plant Branch */}
    <g transform="translate(190, 200) scale(1)">
      <path d="M 20 120 C 30 70, 50 30, 90 -20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      
      {/* Leaves with more detail */}
      <g>
        <path d="M 25 90 C -5 90, -10 60, 0 40 C 15 35, 35 60, 40 75" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
        <path d="M 25 90 C 10 70, 5 50, 0 40" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        <path d="M 12 65 L 20 70 M 10 55 L 18 60 M 20 80 L 25 82" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      </g>
      
      <g>
        <path d="M 35 60 C 60 75, 90 60, 100 30 C 80 15, 50 30, 45 45" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
        <path d="M 35 60 C 55 50, 80 40, 100 30" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        <path d="M 60 45 L 65 35 M 75 35 L 80 28" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      </g>
      
      <g>
        <path d="M 45 30 C 20 15, 20 -10, 30 -25 C 45 -20, 60 5, 60 15" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
        <path d="M 45 30 C 35 10, 35 -10, 30 -25" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      </g>
      
      {/* Cherries */}
      <circle cx="30" cy="80" r="7" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
      <circle cx="42" cy="75" r="6" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
      <circle cx="50" cy="50" r="7" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
      <circle cx="58" cy="42" r="6" fill="#f8f2e7" stroke="currentColor" strokeWidth="2" />
    </g>

    {/* Scattered Beans */}
    <g transform="translate(100, 385) rotate(15) scale(0.8)">
      <circle cx="0" cy="0" r="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="2.5" />
      <path d="M -4 4 C -2 1 2 1 4 -4" stroke="currentColor" strokeWidth="1.5" />
    </g>
    <g transform="translate(125, 395) rotate(-45) scale(0.8)">
      <circle cx="0" cy="0" r="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="2.5" />
      <path d="M -4 4 C -2 1 2 1 4 -4" stroke="currentColor" strokeWidth="1.5" />
    </g>
    <g transform="translate(80, 400) rotate(80) scale(0.8)">
      <circle cx="0" cy="0" r="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="2.5" />
      <path d="M -4 4 C -2 1 2 1 4 -4" stroke="currentColor" strokeWidth="1.5" />
    </g>
    <g transform="translate(160, 395) rotate(120) scale(0.8)">
      <circle cx="0" cy="0" r="8" fill="#f8f2e7" stroke="currentColor" strokeWidth="2.5" />
      <path d="M -4 4 C -2 1 2 1 4 -4" stroke="currentColor" strokeWidth="1.5" />
    </g>
  </svg>
);

const CookieSvg = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-primary-text drop-shadow-sm">
    <path d="M 50 10 C 25 10, 10 25, 10 50 C 10 75, 25 90, 50 90 C 75 90, 90 75, 90 50 C 90 25, 75 10, 50 10 Z" fill="#f8f2e7" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    {/* Uneven edges */}
    <path d="M 12 40 C 15 45, 10 55, 12 60" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    <path d="M 85 45 C 80 50, 88 60, 86 65" fill="transparent" stroke="currentColor" strokeWidth="1.5" />
    
    {/* Choc Chips */}
    <circle cx="35" cy="35" r="4.5" fill="currentColor" opacity="0.9" />
    <circle cx="65" cy="40" r="3.5" fill="currentColor" opacity="0.9" />
    <circle cx="45" cy="65" r="5" fill="currentColor" opacity="0.9" />
    <circle cx="70" cy="65" r="4" fill="currentColor" opacity="0.9" />
    <circle cx="50" cy="45" r="3" fill="currentColor" opacity="0.9" />
    <circle cx="25" cy="60" r="3.5" fill="currentColor" opacity="0.9" />
    
    {/* Texture hatching */}
    <path d="M 20 50 C 30 70, 50 80, 70 70" fill="transparent" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    <path d="M 30 40 C 40 60, 60 65, 75 55" fill="transparent" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    <path d="M 40 30 C 50 45, 65 50, 75 40" fill="transparent" stroke="currentColor" strokeWidth="1" opacity="0.3" />
  </svg>
);

const TapeSvg = () => (
  <svg viewBox="0 0 100 30" style={{ width: '100%', height: '100%', fill: 'rgba(255, 255, 255, 0.45)' }} className="drop-shadow-sm backdrop-blur-sm">
    <path d="M 5 5 L 95 2 C 98 10, 93 20, 96 28 L 4 25 C 1 18, 6 10, 2 5 Z" />
  </svg>
);

const LeafBadgeSvg = () => (
  <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-primary-text">
    <path d="M 20 38 L 20 20 M 20 20 C 10 20, 5 10, 20 2 C 35 10, 30 20, 20 20 Z" />
    <path d="M 20 30 C 14 30, 10 24, 20 18 C 30 24, 26 30, 20 30 Z" />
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

const CoffeeCupSvg = () => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full text-primary-text">
    <path d="M 30 80 Q 50 90 70 80 Q 75 75 75 70 Q 75 65 70 60 Q 50 50 30 60 Q 25 65 25 70 Q 25 75 30 80 Z" fill="#EBE5DB" />
    <path d="M 35 72 Q 50 80 65 72" strokeWidth="1" />
    <path d="M 28 35 Q 28 65 40 70 Q 50 72 60 70 Q 72 65 72 35" fill="#f8f2e7" />
    <path d="M 28 35 L 72 35" />
    <path d="M 28 35 Q 50 45 72 35 Q 50 25 28 35 Z" fill="#2d1b10" />
    <path d="M 72 40 Q 82 40 82 50 Q 82 55 72 55" />
    <path d="M 45 50 Q 42 45 50 45 Q 58 45 55 50 L 50 55 Z" strokeWidth="1" />
    <path d="M 40 25 Q 45 15 40 5" strokeWidth="1" opacity="0.6" />
    <path d="M 50 25 Q 55 15 50 5" strokeWidth="1" opacity="0.6" />
    <path d="M 60 25 Q 65 15 60 5" strokeWidth="1" opacity="0.6" />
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

const signupSchema = z.object({
  fullName: z.string().min(3, { message: "Name must be at least 3 characters" }),
  email: z.string().min(1, { message: "Email is required" }).email({
    message: "Must be a valid email",
  }),
  phone: z.string().min(1, { message: "Phone is required" }).regex(/^\+?[1-9]\d{6,14}$/, {
    message: "Enter a valid phone number (e.g., +1234567890)",
  }),
  password: z.string()
    .min(8, { message: "Password must be at least 8 characters" })
    .regex(/[A-Z]/, { message: "Must contain at least 1 uppercase letter" })
    .regex(/[a-z]/, { message: "Must contain at least 1 lowercase letter" })
    .regex(/[0-9]/, { message: "Must contain at least 1 number" })
    .regex(/[^A-Za-z0-9]/, { message: "Must contain at least 1 special character" }),
  confirmPassword: z.string().min(1, { message: "Please confirm your password" }),
  terms: z.boolean().refine(val => val === true, {
    message: "You must accept the terms and conditions",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type SignupSchema = z.infer<typeof signupSchema>;


export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupSchema) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Account created:", data);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#E5DCC9] flex flex-col items-center overflow-x-hidden font-plex text-primary-text selection:bg-accent-brown selection:text-white py-12">
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-[1920px] mx-auto min-h-[90vh] bg-paper receipt-edge-top receipt-edge-bottom receipt-edge-right receipt-edge-left shadow-2xl flex flex-col mt-0"
      >
        {/* Subtle Wrinkles/Fold marks overlay - CSS gradient for fold */}
        <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.04%22/%3E%3C/svg%3E')] opacity-50 mix-blend-multiply z-0" />
        
        {/* Coffee Stain Top Center */}
        <div className="absolute top-[2%] left-[30%] w-[450px] h-[450px] pointer-events-none z-0 overflow-hidden hidden lg:block">
          <svg viewBox="0 0 200 200" className="w-full h-full text-[#8c6239] opacity-[0.25] mix-blend-multiply drop-shadow-sm rotate-[45deg]">
            <path d="M 100 20 C 130 15, 170 30, 180 80 C 190 130, 140 185, 100 180 C 50 185, 20 140, 25 90 C 30 40, 70 15, 100 20 Z" fill="transparent" stroke="currentColor" strokeWidth="8" />
            <path d="M 100 25 C 125 20, 160 35, 170 80 C 180 120, 135 175, 100 170 C 55 175, 30 135, 35 90 C 40 45, 75 20, 100 25 Z" fill="transparent" stroke="currentColor" strokeWidth="3" opacity="0.6" />
            <circle cx="160" cy="150" r="4" fill="currentColor" opacity="0.8" />
            <circle cx="40" cy="40" r="3" fill="currentColor" opacity="0.5" />
            <circle cx="140" cy="25" r="5" fill="currentColor" opacity="0.7" />
          </svg>
        </div>

        {/* Paper Padding Wrapper */}
        <div className="relative z-10 flex flex-col flex-grow px-[24px] pb-[24px] pt-16 md:px-[40px] md:pb-[40px] lg:px-[64px] lg:pb-[64px] xl:px-[80px] xl:pb-[80px]">
          
          {/* Back Button */}
          <div className="absolute top-6 left-6 md:top-8 md:left-8 z-50">
             <Link to="/login" className="flex items-center gap-2 font-plex text-[12px] font-bold tracking-widest uppercase text-primary-text hover:text-accent-brown transition-colors">
                <ArrowLeft size={16} strokeWidth={2} /> BACK
             </Link>
          </div>

          <div className="flex flex-col relative z-10 mb-12">
            <Link to="/" className="font-bebas text-5xl md:text-7xl leading-none tracking-wide text-primary-text hover:text-accent-brown transition-colors w-max font-bold">BREW.</Link>
            <span className="text-[12px] md:text-[14px] uppercase tracking-[0.2em] text-primary-text font-bold mt-1">Coffee & Eatery</span>
          </div>

          {/* Main Content Split */}
          <div className="flex flex-col xl:flex-row flex-grow w-full relative h-full">
            
            {/* Background dashed line separator */}
            <div className="absolute top-0 bottom-0 left-[55%] w-px dashed-line-y opacity-40 hidden xl:block" />

            {/* LEFT SIDE (55%) */}
            <div className="w-full xl:w-[55%] flex flex-col justify-start pr-0 xl:pr-20 relative z-10 pb-20 xl:pb-0">
              
              <div className="w-4 h-4 border-t border-l border-primary-text mb-4 hidden lg:block opacity-60 absolute top-[-20px] left-[-20px]"></div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col mb-10 relative z-20"
              >
                <h1 
                  className="font-bebas font-bold uppercase leading-[0.8] tracking-normal text-primary-text flex flex-col -ml-1"
                  style={{ fontSize: 'clamp(6rem, 10vw, 12rem)' }}
                >
                  <span>JOIN THE</span>
                  <span className="text-accent-brown">BREW.</span>
                </h1>
                
                <div className="relative inline-block mt-8 mb-8">
                  <span 
                    className="font-cormorant italic font-semibold text-accent-brown leading-[1.05] flex flex-col"
                    style={{ fontSize: 'clamp(2rem, 3vw, 3.5rem)' }}
                  >
                    <span>Fresh beginnings.</span>
                    <span>Great coffee. Better days.</span>
                  </span>
                </div>
                
                <div className="w-40 h-px dashed-line-x opacity-40 mb-8"></div>

                <p className="font-plex text-[16px] md:text-[18px] leading-[1.6] tracking-[0.2px] text-primary-text max-w-[420px] font-medium">
                  Create your account and become a part of the Brew community. Let's start this coffee journey together.
                </p>
              </motion.div>

              {/* Hand drawn Illustrations Area */}
              <div className="relative flex-grow w-full min-h-[550px] mt-8">
                
                {/* Stamp */}
                <motion.div 
                  initial={{ opacity: 0, rotate: 20 }}
                  animate={{ opacity: 1, rotate: -5 }}
                  whileHover={{ rotate: -15, scale: 1.05 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="absolute top-[-100px] right-20 w-32 h-32 lg:w-40 lg:h-40 mix-blend-multiply opacity-85 cursor-pointer z-20"
                >
                  <StampHeartSvg />
                </motion.div>

                {/* Pour Over SVG */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-[450px] h-[550px] md:w-[600px] md:h-[750px] mix-blend-multiply opacity-90 z-10 absolute right-[-50px] md:right-[-100px] xl:right-[-50px] bottom-0 pointer-events-none"
                >
                  <PourOverSvg />
                </motion.div>

                {/* New Member Sticky Note */}
                <motion.div 
                  initial={{ opacity: 0, x: -20, rotate: -8 }}
                  animate={{ opacity: 1, x: 0, rotate: -4 }}
                  whileHover={{ rotate: 0, scale: 1.03 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="absolute bottom-20 left-0 bg-[#F4E9D8] p-6 md:p-8 shadow-[5px_10px_30px_rgba(0,0,0,0.12)] max-w-[280px] md:max-w-[320px] z-30 cursor-pointer border border-primary-text/10"
                  style={{
                    clipPath: 'polygon(1% 2%, 99% 0, 100% 98%, 0 100%)'
                  }}
                >
                  {/* Tape */}
                  <div className="absolute z-10" style={{ top: '-12px', left: '20%', width: '100px', height: '35px', transform: 'rotate(-5deg)' }}>
                    <TapeSvg />
                  </div>
                  
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[18px] opacity-70">♡</span>
                    <span className="font-bebas text-[24px] md:text-[28px] text-accent-brown tracking-[0.1em]">NEW MEMBER</span>
                  </div>
                  <p className="font-plex text-[14px] md:text-[15px] text-primary-text leading-relaxed font-medium pr-12">
                    Enjoy a free cookie on your first order!
                  </p>
                  <div className="absolute bottom-4 right-4 w-16 h-16 md:w-20 md:h-20 opacity-90 mix-blend-multiply rotate-12">
                    <CookieSvg />
                  </div>
                </motion.div>

              </div>

            </div>

            {/* RIGHT SIDE (45%) */}
            <div className="w-full xl:w-[45%] flex flex-col justify-center items-center xl:items-start pl-0 xl:pl-16 relative z-20 py-10 xl:py-0">
              
              {/* The Form Ticket Container Wrapper for Drop Shadow */}
              <div style={{ filter: 'drop-shadow(0px 10px 25px rgba(0,0,0,0.1))' }} className="w-full max-w-[420px]">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="w-full relative isolate"
                >
                  {/* Background Ticket Edge mask */}
                  <div className="absolute inset-0 bg-[#F8F2E7] -z-10 form-jagged-edge shadow-sm" style={{ padding: '40px 0' }}></div>
                  
                  <div className="px-8 py-10 md:px-12 md:py-12">
                    <div className="flex flex-col items-center justify-center w-full mb-10">
                      <div className="w-16 h-16 mix-blend-multiply opacity-90 mb-4">
                        <CoffeeCupSvg />
                      </div>
                      <div className="flex items-center justify-center gap-6 w-full">
                        <div className="flex-1 h-px bg-primary-text/60"></div>
                        <h2 className="font-plex text-[16px] font-bold tracking-[0.15em] uppercase text-primary-text text-center">CREATE YOUR ACCOUNT</h2>
                        <div className="flex-1 h-px bg-primary-text/60"></div>
                      </div>
                    </div>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 w-full">
                  
                  {/* Full Name */}
                  <div className="flex flex-col relative group">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 text-primary-text opacity-50 group-focus-within:opacity-100 transition-opacity">
                      <User size={18} strokeWidth={1.5} />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Full Name"
                      {...register("fullName")}
                      className="w-full bg-transparent border-b border-primary-text/40 py-4 pl-10 pr-4 outline-none font-plex text-[15px] text-primary-text focus:border-primary-text transition-colors placeholder:text-primary-text/60 font-medium"
                    />
                    {errors.fullName && <span className="font-plex text-[12px] text-red-700 mt-2">{errors.fullName.message}</span>}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col relative group">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 text-primary-text opacity-50 group-focus-within:opacity-100 transition-opacity">
                      <Mail size={18} strokeWidth={1.5} />
                    </div>
                    <input 
                      type="email" 
                      placeholder="Email Address"
                      {...register("email")}
                      className="w-full bg-transparent border-b border-primary-text/40 py-4 pl-10 pr-4 outline-none font-plex text-[15px] text-primary-text focus:border-primary-text transition-colors placeholder:text-primary-text/60 font-medium"
                    />
                    {errors.email && <span className="font-plex text-[12px] text-red-700 mt-2">{errors.email.message}</span>}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col relative group">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 text-primary-text opacity-50 group-focus-within:opacity-100 transition-opacity">
                      <Phone size={18} strokeWidth={1.5} />
                    </div>
                    <input 
                      type="tel" 
                      placeholder="Phone Number"
                      {...register("phone")}
                      className="w-full bg-transparent border-b border-primary-text/40 py-4 pl-10 pr-4 outline-none font-plex text-[15px] text-primary-text focus:border-primary-text transition-colors placeholder:text-primary-text/60 font-medium"
                    />
                    {errors.phone && <span className="font-plex text-[12px] text-red-700 mt-2">{errors.phone.message}</span>}
                  </div>

                  {/* Password */}
                  <div className="flex flex-col relative group">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 text-primary-text opacity-50 group-focus-within:opacity-100 transition-opacity">
                      <Lock size={18} strokeWidth={1.5} />
                    </div>
                    <input 
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      {...register("password")}
                      className="w-full bg-transparent border-b border-primary-text/40 py-4 pl-10 pr-12 outline-none font-plex text-[15px] text-primary-text focus:border-primary-text transition-colors placeholder:text-primary-text/60 font-medium"
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-primary-text opacity-50 hover:opacity-100 transition-opacity p-2"
                    >
                      {showPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
                    </button>
                    {errors.password && <span className="font-plex text-[12px] text-red-700 mt-2">{errors.password.message}</span>}
                  </div>

                  {/* Confirm Password */}
                  <div className="flex flex-col relative group">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 text-primary-text opacity-50 group-focus-within:opacity-100 transition-opacity">
                      <Lock size={18} strokeWidth={1.5} />
                    </div>
                    <input 
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      {...register("confirmPassword")}
                      className="w-full bg-transparent border-b border-primary-text/40 py-4 pl-10 pr-12 outline-none font-plex text-[15px] text-primary-text focus:border-primary-text transition-colors placeholder:text-primary-text/60 font-medium"
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-primary-text opacity-50 hover:opacity-100 transition-opacity p-2"
                    >
                      {showConfirmPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
                    </button>
                    {errors.confirmPassword && <span className="font-plex text-[12px] text-red-700 mt-2">{errors.confirmPassword.message}</span>}
                  </div>

                  {/* Terms Checkbox */}
                  <div className="flex flex-col mt-4">
                    <label className="flex items-center gap-4 cursor-pointer group">
                      <div className="w-5 h-5 border-[1.5px] border-primary-text/40 rounded-sm flex items-center justify-center group-hover:border-primary-text transition-colors relative">
                        <input type="checkbox" {...register("terms")} className="opacity-0 absolute inset-0 cursor-pointer peer" />
                        <div className="w-3 h-3 bg-primary-text rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                      </div>
                      <span className="font-plex text-[12px] text-primary-text font-bold tracking-wide">
                        I agree to the <a href="#" className="text-accent-brown hover:underline">Terms & Conditions</a>
                      </span>
                    </label>
                    {errors.terms && <span className="font-plex text-[12px] text-red-700 mt-2">{errors.terms.message}</span>}
                  </div>

                  {/* Submit */}
                  <button 
                    disabled={isLoading}
                    type="submit"
                    className="relative mt-8 px-6 py-5 text-button-text font-plex text-[15px] font-bold tracking-[0.2em] uppercase hover:scale-[1.02] hover:-translate-y-[2px] transition-all duration-300 w-full flex items-center justify-center gap-4 disabled:opacity-70 disabled:hover:scale-100 disabled:hover:translate-y-0 z-10"
                  >
                    <div className="absolute inset-0 bg-button-black -z-10 button-zigzag-x"></div>
                    {isLoading ? "CREATING..." : "CREATE ACCOUNT"} {!isLoading && <ArrowRight size={20} strokeWidth={1.5} />}
                  </button>

                  {/* OR Divider */}
                  <div className="flex items-center gap-4 w-full my-8">
                    <div className="flex-1 h-px border-t border-dashed border-primary-text/40"></div>
                    <span className="font-plex text-[11px] font-bold tracking-widest uppercase text-primary-text">OR</span>
                    <div className="flex-1 h-px border-t border-dashed border-primary-text/40"></div>
                  </div>

                </form>

                <div className="flex flex-col gap-4">
                  <button className="w-full bg-[#F3EFE9] border border-primary-text/30 py-4 flex items-center justify-center gap-4 hover:bg-[#EBE5DB] hover:border-primary-text/50 transition-colors rounded-sm">
                    <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                      <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                        <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"/>
                        <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"/>
                        <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"/>
                        <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z"/>
                      </g>
                    </svg>
                    <span className="font-plex text-[13px] font-bold tracking-[0.1em] text-primary-text">CONTINUE WITH GOOGLE</span>
                  </button>
                  <button className="w-full bg-[#F3EFE9] border border-primary-text/30 py-4 flex items-center justify-center gap-4 hover:bg-[#EBE5DB] hover:border-primary-text/50 transition-colors rounded-sm">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z" style={{display:'none'}}/>
                      <path d="M16.365 15.3c0-3.324 2.711-4.912 2.833-4.985-1.544-2.257-3.94-2.56-4.793-2.61-2.023-.205-3.957 1.196-4.986 1.196-1.042 0-2.628-1.173-4.296-1.141-2.155.031-4.144 1.253-5.253 3.176-2.247 3.895-.575 9.673 1.611 12.832 1.066 1.542 2.327 3.266 4.004 3.203 1.62-.065 2.245-1.048 4.204-1.048 1.944 0 2.518 1.048 4.221 1.016 1.734-.032 2.825-1.572 3.876-3.11 1.217-1.776 1.716-3.498 1.74-3.585-.038-.016-3.161-1.213-3.161-4.944zM13.628 5.75c.895-1.082 1.5-2.585 1.336-4.08-1.282.052-2.834.855-3.762 1.93-.831.956-1.554 2.493-1.358 3.95 1.436.111 2.887-.718 3.784-1.8z" />
                    </svg>
                    <span className="font-plex text-[13px] font-bold tracking-[0.1em] text-primary-text">CONTINUE WITH APPLE</span>
                  </button>
                </div>

                <div className="w-full text-center mt-8">
                  <span className="font-plex text-[14px] text-primary-text font-medium">Already have an account? </span>
                  <Link to="/login" className="font-plex text-[14px] font-bold text-accent-brown hover:underline">Login &rarr;</Link>
                </div>

                  </div>
                </motion.div>
              </div>
            </div>

            {/* RIGHT SIDE DECORATIONS (Hidden on smaller screens) */}
            <div className="hidden 2xl:flex absolute top-10 right-0 w-32 h-full flex-col items-center gap-12 pointer-events-none z-10 opacity-85">
              
              {/* Member Card */}
              <motion.div 
                whileHover={{ rotate: -5, scale: 1.05 }}
                className="w-28 p-4 border border-dashed border-primary-text flex flex-col items-center justify-center relative bg-[#F5ECDF] shadow-md pointer-events-auto cursor-pointer mt-4"
              >
                <span className="font-plex text-[12px] uppercase tracking-[0.2em] font-bold">MEMBER</span>
                <span className="font-bebas text-[36px] tracking-wider leading-none mt-2">0001</span>
                <span className="text-[12px] mt-2">♡</span>
                <span className="font-plex text-[9px] uppercase tracking-[0.2em] mt-1 font-bold">EST. 2024</span>
              </motion.div>

              {/* Welcome Stamp */}
              <motion.div 
                whileHover={{ rotate: 180 }}
                transition={{ duration: 1, ease: "easeInOut" }}
                className="w-28 h-28 mix-blend-multiply opacity-90 pointer-events-auto cursor-pointer"
              >
                <WelcomeStampSvg />
              </motion.div>

              {/* Fresh Start Ticket */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="w-28 p-4 border border-primary-text flex flex-col items-center justify-center relative bg-[#F8F6F0] shadow-md ticket-edge-horizontal pointer-events-auto cursor-pointer"
              >
                <span className="font-plex text-[10px] uppercase tracking-[0.15em] font-bold text-center leading-tight">FRESH START</span>
                <div className="w-12 h-12 my-3">
                  <LeafBadgeSvg />
                </div>
                <div className="flex flex-col items-center text-center">
                  <span className="font-plex text-[9px] uppercase tracking-widest font-bold">BETTER DAYS</span>
                  <span className="font-plex text-[9px] uppercase tracking-widest font-bold">GREAT COFFEE</span>
                </div>
                <span className="text-[12px] mt-3">♡</span>
              </motion.div>

              {/* Vertical Barcode */}
              <div className="flex flex-col items-center gap-2 mt-auto mb-32">
                <svg viewBox="0 0 100 300" className="w-10 h-48 text-primary-text" preserveAspectRatio="none">
                  <rect x="0" y="0" width="100" height="6" fill="currentColor" />
                  <rect x="0" y="10" width="100" height="2" fill="currentColor" />
                  <rect x="0" y="16" width="100" height="12" fill="currentColor" />
                  <rect x="0" y="32" width="100" height="4" fill="currentColor" />
                  <rect x="0" y="40" width="100" height="8" fill="currentColor" />
                  <rect x="0" y="52" width="100" height="18" fill="currentColor" />
                  <rect x="0" y="74" width="100" height="2" fill="currentColor" />
                  <rect x="0" y="80" width="100" height="10" fill="currentColor" />
                  <rect x="0" y="94" width="100" height="4" fill="currentColor" />
                  
                  <rect x="0" y="120" width="100" height="40" fill="currentColor" />
                  
                  <rect x="0" y="180" width="100" height="6" fill="currentColor" />
                  <rect x="0" y="190" width="100" height="12" fill="currentColor" />
                  <rect x="0" y="206" width="100" height="4" fill="currentColor" />
                  <rect x="0" y="214" width="100" height="8" fill="currentColor" />
                  <rect x="0" y="226" width="100" height="16" fill="currentColor" />
                  
                  <rect x="0" y="260" width="100" height="30" fill="currentColor" />
                </svg>
                <span className="font-plex text-[10px] tracking-[0.25em] uppercase text-primary-text whitespace-nowrap transform -rotate-90 mt-20 font-bold">
                  BREW WITH PASSION.
                </span>
              </div>

            </div>
          </div>

          {/* BOTTOM FOOTER STRIP */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-full mt-24 pt-10 border-t border-dashed border-borders flex flex-wrap xl:flex-nowrap justify-between items-center gap-10 xl:gap-6 font-plex text-[12px] md:text-[13px] text-secondary-text uppercase tracking-widest relative z-20"
          >
            <div className="flex items-center gap-6 w-full md:w-auto border-none xl:border-r border-dashed border-borders pr-12">
              <div className="w-10 h-10 opacity-80 mix-blend-multiply"><LeafBadgeSvg /></div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-primary-text">FRESH BEANS</span>
                <span>SOURCED GLOBALLY</span>
              </div>
            </div>

            <div className="flex items-center gap-6 w-full md:w-auto border-none xl:border-r border-dashed border-borders px-0 xl:px-12">
              <div className="w-10 h-10 opacity-80 mix-blend-multiply"><LittleCupSvg /></div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-primary-text">MADE WITH CARE</span>
                <span>SERVED WITH LOVE</span>
              </div>
            </div>

            <div className="flex items-center justify-center w-full md:w-auto px-0 xl:px-12">
              <div className="border border-dashed border-primary-text/40 px-8 py-2 flex flex-col items-center justify-center gap-1.5 rounded-sm shadow-sm bg-paper">
                <span className="font-bold text-primary-text text-[14px]">BREW COFFEE & EATERY</span>
                <span className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em]"><span className="text-[8px]">★</span> EST. 2024 <span className="text-[8px]">★</span></span>
                <span className="text-[9px] mt-1 tracking-[0.2em]">THANK YOU FOR CHOOSING BREW</span>
                <span className="text-[12px]">♡</span>
              </div>
            </div>

            <div className="flex items-center gap-6 w-full md:w-auto border-none xl:border-l border-dashed border-borders px-0 xl:px-12">
              <div className="w-10 h-10 opacity-80 mix-blend-multiply"><LeafBadgeSvg /></div>
              <div className="flex flex-col gap-1">
                <span className="font-bold text-primary-text">SUSTAINABLE</span>
                <span>ECO FRIENDLY ALWAYS</span>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto pl-0 xl:pl-12 border-none xl:border-l border-dashed border-borders">
              <div className="w-10 h-10 rounded-full border border-primary-text flex items-center justify-center hover:bg-primary-text hover:text-white transition-colors cursor-pointer text-primary-text"><div className="w-4 h-4"><SocialSvg type="ig" /></div></div>
              <div className="w-10 h-10 rounded-full border border-primary-text flex items-center justify-center hover:bg-primary-text hover:text-white transition-colors cursor-pointer text-primary-text"><div className="w-4 h-4"><SocialSvg type="fb" /></div></div>
              <div className="w-10 h-10 rounded-full border border-primary-text flex items-center justify-center hover:bg-primary-text hover:text-white transition-colors cursor-pointer text-primary-text"><div className="w-4 h-4"><SocialSvg type="tw" /></div></div>
              <div className="w-10 h-10 rounded-full border border-primary-text flex items-center justify-center hover:bg-primary-text hover:text-white transition-colors cursor-pointer text-primary-text"><div className="w-4 h-4"><SocialSvg type="cup" /></div></div>
            </div>
          </motion.div>

        </div>
      </motion.main>
    </div>
  );
}
