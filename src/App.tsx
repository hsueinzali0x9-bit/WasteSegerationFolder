/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, ReactNode, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUIZ_QUESTIONS, type QuizQuestion } from './data/quizQuestions';
import { 
  Sparkles, 
  Trash2, 
  Recycle, 
  Leaf, 
  FileText, 
  GlassWater, 
  ChevronRight, 
  Camera, 
  RefreshCw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Menu,
  X,
  Upload,
  Zap,
  Smartphone,
  Shirt,
  Hammer,
  Lightbulb
} from 'lucide-react';

// --- Types ---
type ScanResult = {
  name: string;
  bin: string;
  emoji: string;
  advice: string;
  confidence: string;
};

type BinInfo = {
  id: string;
  name: string;
  colorClass: string;
  borderClass: string;
  emoji: string;
  whatGoesIn: string[];
  vibe: string;
};

type WasteType = {
  id: string;
  name: string;
  icon: ReactNode;
  color: string;
  emoji: string;
  description: string;
  tips: string[];
  funFact?: string;
};

// Types are imported from quizQuestions.ts

// --- Data ---

const BIN_INFO: (BinInfo & { matchTerm: string })[] = [
  {
    id: 'blue',
    name: 'The Blue Bin',
    matchTerm: 'blue',
    colorClass: 'bg-blue-500',
    borderClass: 'border-blue-200',
    emoji: '♻️',
    whatGoesIn: ['Plastic Bottles', 'Soda Cans', 'Paper & Boxes', 'Glass Jars'],
    vibe: 'The Recycling Rockstar! 🎸'
  },
  {
    id: 'green',
    name: 'The Green Bin',
    matchTerm: 'green',
    colorClass: 'bg-green-500',
    borderClass: 'border-green-200',
    emoji: '🌿',
    whatGoesIn: ['Apple Cores', 'Banana Peels', 'Leftover Pizza', 'Garden Leaves'],
    vibe: 'The Earth-Loving Expert! 🌱'
  },
  {
    id: 'black',
    name: 'The Black Bin',
    matchTerm: 'black',
    colorClass: 'bg-gray-800',
    borderClass: 'border-gray-500',
    emoji: '🗑️',
    whatGoesIn: ['Used Tissues', 'Chip Bags', 'Broken Toys', 'Empty Masks'],
    vibe: 'The Last Resort Friend! 🖤'
  },
  {
    id: 'red',
    name: 'The Red Bin',
    matchTerm: 'red',
    colorClass: 'bg-red-600',
    borderClass: 'border-red-300',
    emoji: '🛑',
    whatGoesIn: ['Used Batteries', 'Old Bulbs', 'Paint Tins', 'Spray Cans'],
    vibe: 'The Safe & Shield Pro! 🛡️'
  },
  {
    id: 'yellow',
    name: 'The Yellow Bin',
    matchTerm: 'yellow',
    colorClass: 'bg-yellow-400',
    borderClass: 'border-yellow-200',
    emoji: '✨',
    whatGoesIn: ['Glass Jars', 'Glass Bottles', 'Jam Pots', 'Perfume Vials'],
    vibe: 'The Crystal Clear Genius! 💎'
  },
  {
    id: 'grey',
    name: 'The Grey Bin',
    matchTerm: 'grey',
    colorClass: 'bg-slate-500',
    borderClass: 'border-slate-300',
    emoji: '🦾',
    whatGoesIn: ['Tin Foil', 'Metal Lids', 'Steel Cans', 'Metal Scrap'],
    vibe: 'The Mighty Metal Boss! ⚙️'
  }
];

const WASTE_DATA: WasteType[] = [
  {
    id: 'organic',
    name: 'Organic Waste',
    icon: <Leaf className="w-8 h-8" />,
    color: 'bg-green-500',
    emoji: '🍎',
    description: 'Things that come from nature! This clever waste can be turned into rich compost, also known as "Black Gold," helping new plants and gardens grow strong and healthy.',
    tips: ['Food Scraps & Peels', 'Yard & Grass Trimmings', 'Coffee Grounds & Tea Bags', 'Eggshells', 'Plant-based Waste'],
    funFact: 'Did you know? Compost can hold up to 20 times its weight in water, helping gardens stay hydrated! 🪴'
  },
  {
    id: 'recyclable',
    name: 'Recyclable Waste',
    icon: <Recycle className="w-8 h-8" />,
    color: 'bg-blue-500',
    emoji: '♻️',
    description: 'Materials that can have a second life! By sorting paper, plastic, glass, and metal, we save huge amounts of energy and keep our beautiful oceans and forests safe.',
    tips: ['Paper & Cardboard', 'Plastic Bottles & Jugs', 'Aluminum & Steel Cans', 'Glass Bottles & Jars', 'Rinse items first!'],
    funFact: 'Recycling one aluminum can saves enough energy to run a TV for 3 whole hours! 📺'
  },
  {
    id: 'hazardous',
    name: 'Hazardous Waste',
    icon: <Zap className="w-8 h-8" />,
    color: 'bg-red-500',
    emoji: '🛑',
    description: 'Items that need extra special care! These contain chemicals that could be grumpy if put in the regular trash. They need a safe trip to a specialized processing home.',
    tips: ['Batteries & E-Waste', 'Paints & Light Bulbs', 'Pesticides & Sprays', 'Gloves & Masks', 'Handle with love!'],
    funFact: 'Almost 99% of a heavy-duty battery can be recycled if brought to the right place! 🛡️'
  },
  {
    id: 'non-recyclable',
    name: 'Residual Waste',
    icon: <Trash2 className="w-8 h-8" />,
    color: 'bg-slate-500',
    emoji: '🗑️',
    description: 'The "Last Resort" items. These are things that can\'t be recycled or composted yet. We should try to use less of these to keep the planet clean and sparkling!',
    tips: ['Plastic Bags & Wraps', 'Used Tissues & Hygiene', 'Styrofoam Packaging', 'Broken Ceramics', 'Disposable Diapers'],
    funFact: 'A plastic bag can take up to 1,000 years to decompose... that’s why we love reusable bags! 🛍️'
  }
];

// QUIZ_QUESTIONS are imported from quizQuestions.ts

// --- Components ---

const SparkleIcon = ({ className = "" }: { className?: string }) => (
  <motion.span
    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
    transition={{ duration: 2, repeat: Infinity }}
    className={`inline-block text-hot-pink ${className}`}
  >
    ✨
  </motion.span>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'learn' | 'quiz' | 'scanner'>('learn');
  const [selectedBin, setSelectedBin] = useState<string>('all');
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // --- Handlers ---
  const toggleExpand = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };


  const startCamera = async () => {
    setIsCameraActive(true);
    setScanResult(null);
    setPreviewImage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied", err);
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setPreviewImage(dataUrl);
        stopCamera();
        runScanner(dataUrl);
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreviewImage(base64);
        runScanner(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleQuizAnswer = (index: number) => {
    setSelectedOption(index);
    if (index === QUIZ_QUESTIONS[quizIndex].correctIndex) {
      setQuizFeedback({ isCorrect: true, message: "Yay! You're a sparkle superstar! ✨💖" });
      setScore(s => s + 1);
    } else {
      setQuizFeedback({ isCorrect: false, message: `Oopsie! ${QUIZ_QUESTIONS[quizIndex].hint}` });
    }
  };

  const nextQuestion = () => {
    if (quizIndex < QUIZ_QUESTIONS.length - 1) {
      setQuizIndex(quizIndex + 1);
      setSelectedOption(null);
      setQuizFeedback(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setQuizFeedback(null);
  };

  const runScanner = async (imageData?: string) => {
    setIsScanning(true);
    setScanResult(null);

    // If no imageData passed but we have previewImage (from previous upload)
    const activeImage = imageData || previewImage;

    if (!activeImage) {
      setIsScanning(false);
      return;
    }

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: activeImage }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to scan item");
      }

      const result = await response.json();
      setScanResult(result);
    } catch (error: any) {
      console.error("AI Scan failed", error);
      setScanResult({
        name: "Mystery Item",
        bin: "Ask a Teacher",
        emoji: "🤔",
        advice: error.message || "Hmm, the AI is shy! Try another snap ✨",
        confidence: "Low"
      });
    } finally {
      setIsScanning(false);
    }
  };

  useEffect(() => {
    if (scanResult) {
      const recommendedBin = BIN_INFO.find(bin => 
        scanResult.bin.toLowerCase().includes(bin.matchTerm)
      );
      if (recommendedBin) {
        setSelectedBin(recommendedBin.id);
        setTimeout(() => {
          document.getElementById('bin-guide')?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    } else {
      setSelectedBin('all');
    }
  }, [scanResult]);

  return (
    <div id="app-root" className="min-h-screen bg-bg-pink font-sans text-gray-800 overflow-x-hidden selection:bg-hot-pink selection:text-white">
      {/* Glitter Background Layer */}
      <div className="fixed inset-0 pointer-events-none opacity-30 glitter-pattern z-0" />

      {/* Navbar stays at top */}
      <nav id="main-nav" className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pastel-pink px-4 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-hot-pink rounded-full flex items-center justify-center text-white shadow-lg shadow-hot-pink/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-hot-pink tracking-tight">Waste Segregation Platform <SparkleIcon /></h1>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {['home', 'scanner', 'quiz', 'learn', 'bin-guide'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                const target = tab === 'home' ? 'hero' : tab;
                document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
                setActiveTab(tab as any);
              }}
              className={`capitalize font-semibold px-4 py-2 rounded-full transition-all ${
                activeTab === tab 
                ? 'bg-hot-pink text-white pink-glow shadow-md' 
                : 'text-hot-pink hover:bg-pastel-pink/50'
              }`}
            >
              {tab.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-hot-pink" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[64px] z-40 bg-white md:hidden p-6 flex flex-col gap-4 shadow-xl"
          >
            {['home', 'scanner', 'quiz', 'learn', 'bin-guide'].map((tab) => (
              <button
                key={tab}
                onClick={() => { 
                  const target = tab === 'home' ? 'hero' : tab;
                  document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
                  setActiveTab(tab as any); 
                  setMobileMenuOpen(false); 
                }}
                className={`capitalize text-2xl font-bold p-4 rounded-2xl w-full text-left ${
                  activeTab === tab ? 'bg-pastel-pink text-hot-pink' : 'text-hot-pink'
                }`}
              >
                {tab.replace('-', ' ')} {activeTab === tab && "✨"}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-8 lg:py-16 space-y-16">
        {/* --- Hero Section (Full Width) --- */}
        <section id="hero" className="bg-white rounded-[40px] p-8 md:p-12 lg:p-16 shadow-pink border-2 border-pastel-pink text-center md:text-left flex flex-col md:flex-row items-center gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 flex-1"
          >
            <h2 className="text-4xl md:text-6xl font-black text-hot-pink leading-tight tracking-tight">
              Waste Segregation Platform! <SparkleIcon className="text-4xl" />
            </h2>
            <p className="text-lg md:text-2xl text-gray-600 font-medium leading-relaxed">
              Recycling is totally fabulous! By sorting your waste, you're helping our planet stay bright and beautiful. Let's make the world sparkle! 💖
            </p>
            <div className="pt-4">
              <motion.button
                id="hero-cta-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-12 py-5 btn-gradient text-white rounded-full text-xl font-black shadow-pink animate-pulse-glow flex items-center justify-center gap-3 transition-transform mx-auto md:mx-0"
              >
                Start My Journey <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </motion.div>
          <div className="hidden md:flex flex-1 justify-center relative">
            <div className="absolute inset-0 bg-hot-pink/10 blur-3xl rounded-full" />
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-[120px] relative z-10"
            >
              🌍
            </motion.div>
          </div>
        </section>

        {/* --- Action Hub: Scanner & Quiz (Split Row) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 items-stretch">
          {/* Scanner Section */}
          <section id="scanner" className="h-full">
            <div className="bg-[#2D2D2D] rounded-[40px] p-8 border-4 border-white shadow-2xl relative overflow-hidden h-full min-h-[450px] flex flex-col justify-center">
              <div className="absolute top-6 left-6 z-20 flex items-center gap-2">
                <span className="bg-hot-pink text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest animate-pulse">AI Scanner Active</span>
              </div>
              
              {/* Scan Line Animation */}
              {isScanning && (
                <motion.div
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-0 right-0 h-1 bg-hot-pink shadow-[0_0_15px_#FF69B4] z-20 pointer-events-none"
                />
              )}

              {/* Image Preview Background */}
              {previewImage && (
                <div className="absolute inset-0 z-0">
                  <img src={previewImage} alt="Scan preview" className="w-full h-full object-cover opacity-40" />
                </div>
              )}

              <div className="relative z-10 h-full flex flex-col items-center justify-center text-white space-y-6">
                  <AnimatePresence mode="wait">
                    {isCameraActive ? (
                      <motion.div 
                        key="camera"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="relative w-full h-full flex flex-col items-center"
                      >
                        <video 
                          ref={videoRef} 
                          autoPlay 
                          playsInline 
                          className="w-full h-full object-cover rounded-3xl border-2 border-hot-pink"
                        />
                        <div className="absolute bottom-6 flex gap-4">
                          <button 
                            onClick={captureImage}
                            className="bg-hot-pink text-white p-5 rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
                          >
                            <Camera className="w-8 h-8" />
                          </button>
                          <button 
                            onClick={stopCamera}
                            className="bg-gray-800/80 text-white p-5 rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
                          >
                            <X className="w-8 h-8" />
                          </button>
                        </div>
                        <canvas ref={canvasRef} className="hidden" />
                      </motion.div>
                    ) : isScanning ? (
                      <motion.div
                        key="scanning"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center space-y-4"
                      >
                        <div className="relative">
                          <RefreshCw className="w-16 h-16 text-hot-pink animate-spin mx-auto" />
                          <div className="absolute inset-0 bg-hot-pink/20 blur-xl animate-pulse rounded-full" />
                        </div>
                        <p className="font-black text-sm uppercase tracking-widest text-hot-pink animate-pulse">Sprinkling AI magic...</p>
                      </motion.div>
                    ) : scanResult ? (
                      <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-4 bg-black/60 p-8 rounded-[32px] backdrop-blur-xl border border-white/20 max-w-[90%]"
                      >
                        <div className="text-6xl mb-2">{scanResult.emoji}</div>
                        <h4 className="text-2xl font-black tracking-tight">{scanResult.name}</h4>
                        <div className="bg-hot-pink text-white px-4 py-2 rounded-xl font-bold inline-block">
                          Place in {scanResult.bin} ♻️
                        </div>
                        <p className="text-sm text-gray-200 italic leading-relaxed px-4">"{scanResult.advice}"</p>
                        <div className="flex gap-4 justify-center pt-4">
                          <button 
                            onClick={() => { setScanResult(null); setPreviewImage(null); }} 
                            className="text-xs text-gray-300 font-bold border border-white/20 px-6 py-3 rounded-full uppercase hover:bg-white/10 transition-colors"
                          >
                            Clear
                          </button>
                          <button 
                            onClick={startCamera} 
                            className="text-xs text-white font-bold bg-hot-pink px-6 py-3 rounded-full uppercase shadow-lg hover:brightness-110 transition-all flex items-center gap-2"
                          >
                            <Camera className="w-4 h-4" /> Scan Another
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="text-center space-y-8">
                        <div className="space-y-2">
                          <h3 className="text-3xl font-black">AI Trash Vision 🤖</h3>
                          <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Identify any waste item instantly</p>
                        </div>
                        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                          <input 
                            type="file" 
                            ref={fileInputRef} 
                            className="hidden" 
                            accept="image/*" 
                            onChange={handleFileChange}
                          />
                          <button 
                            id="scanner-scan-btn"
                            onClick={startCamera}
                            className="bg-white text-hot-pink px-10 py-5 rounded-3xl font-black text-lg hover:scale-105 transition-transform shadow-2xl flex items-center gap-3 border-b-4 border-gray-200 active:border-b-0 active:translate-y-1"
                          >
                            <Camera className="w-6 h-6" /> ✨ Open Camera
                          </button>
                          <button 
                            id="scanner-upload-btn"
                            onClick={triggerUpload}
                            className="bg-white/5 text-white border-2 border-white/20 px-10 py-5 rounded-3xl font-bold text-lg hover:bg-white/10 transition-colors flex items-center gap-3 active:scale-95"
                          >
                            <Upload className="w-6 h-6" /> Upload Snap 🖼️
                          </button>
                        </div>
                        <p className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.3em]">AI Neutral Matrix • Secure Scan Ready</p>
                      </div>
                    )}
                  </AnimatePresence>
              </div>
            </div>
          </section>

          {/* Quiz Section */}
          <section id="quiz" className="h-full">
            <div className="bg-holo-purple rounded-[40px] p-8 shadow-xl border-t-8 border-white/50 relative overflow-hidden h-full flex flex-col">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl" />
              
              {!showResult ? (
                <div className="space-y-8 relative flex flex-col h-full">
                  <div className="flex justify-between items-center bg-white/30 p-3 rounded-2xl backdrop-blur-sm">
                    <span className="text-[#6A5ACD] font-black text-sm uppercase tracking-tighter">SPARKLE QUIZ ✨</span>
                    <span className="px-4 py-1 bg-[#6A5ACD] text-white rounded-full text-xs font-black shadow-lg">
                      {quizIndex + 1} / {QUIZ_QUESTIONS.length}
                    </span>
                  </div>

                  <div className="flex-grow flex flex-col justify-center gap-8">
                    <h3 className="text-2xl md:text-3xl font-black text-[#6A5ACD] leading-tight text-center px-4">
                      {QUIZ_QUESTIONS[quizIndex].question}
                    </h3>

                    <div className="space-y-4">
                      {QUIZ_QUESTIONS[quizIndex].options.map((option, i) => (
                        <button
                          key={i}
                          disabled={selectedOption !== null}
                          onClick={() => handleQuizAnswer(i)}
                          className={`w-full p-5 rounded-[24px] bg-white text-[#6A5ACD] font-black text-lg text-left transition-all shadow-md flex items-center justify-between group ${
                            selectedOption === i 
                              ? (i === QUIZ_QUESTIONS[quizIndex].correctIndex ? 'ring-4 ring-green-400 scale-95' : 'ring-4 ring-red-400 scale-95')
                              : 'hover:bg-[#F8F7FF] hover:-translate-y-1 active:scale-95'
                          }`}
                        >
                          <span className="flex items-center gap-4">
                            <span className="w-8 h-8 rounded-full bg-[#6A5ACD]/10 flex items-center justify-center text-sm font-bold">{String.fromCharCode(65 + i)}</span>
                            {option}
                          </span>
                          {selectedOption === i && (
                            i === QUIZ_QUESTIONS[quizIndex].correctIndex ? <CheckCircle2 className="w-6 h-6 text-green-500" /> : <XCircle className="w-6 h-6 text-red-500" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {quizFeedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="pt-6 space-y-6 bg-white/40 p-6 rounded-[32px] border border-white/20 mt-auto"
                    >
                      <p className={`text-center font-black text-lg ${quizFeedback.isCorrect ? 'text-green-600' : 'text-red-500'}`}>
                        {quizFeedback.message}
                      </p>
                      <button 
                        onClick={nextQuestion}
                        className="w-full py-5 bg-[#6A5ACD] text-white rounded-2xl font-black shadow-xl hover:brightness-110 active:scale-95 transition-all text-lg flex items-center justify-center gap-2"
                      >
                        {quizIndex === QUIZ_QUESTIONS.length - 1 ? "Check Results ✨" : "Next Question 💖"} <ChevronRight />
                      </button>
                    </motion.div>
                  )}
                </div>
              ) : (
                <div className="text-center space-y-8 py-12 flex flex-col items-center justify-center h-full">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                    className="text-8xl"
                  >
                    💎
                  </motion.div>
                  <div className="space-y-2">
                    <h3 className="text-4xl font-black text-[#6A5ACD]">Fabulous!</h3>
                    <p className="text-[#6A5ACD] font-black text-xl opacity-80 uppercase tracking-widest">Final Score: {score}/{QUIZ_QUESTIONS.length}</p>
                  </div>
                  <div className="bg-white/50 p-6 rounded-[32px] w-full max-w-xs text-[#6A5ACD] font-bold italic">
                    "{score === QUIZ_QUESTIONS.length ? 'Total Recycling Queen! The planet is blushing!' : 'You are glowing! Keep learning to sparkle brighter!'}"
                  </div>
                  <button
                    onClick={resetQuiz}
                    className="px-12 py-5 bg-white text-[#6A5ACD] rounded-full font-black shadow-2xl hover:scale-105 active:scale-95 transition-all text-lg border-b-4 border-gray-200"
                  >
                    Play Again! 🦄
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* --- Educational Magic (Bento Grid) --- */}
        <section id="learn" className="space-y-10">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-3xl font-black text-hot-pink flex items-center gap-3">
                Educational Magic <SparkleIcon className="text-2xl" />
              </h3>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">The ultimate sorting encyclopedia</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            {WASTE_DATA.map((item, idx) => (
              <motion.div
                id={`learn-card-${item.id}`}
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
                layout
                whileHover={{ y: -10, rotate: idx % 2 === 0 ? 1 : -1 }}
                className={`bg-white rounded-[40px] p-10 border-2 border-pastel-pink hover:border-hot-pink shadow-xl hover:shadow-2xl transition-shadow cursor-pointer group flex flex-col relative overflow-hidden h-full`}
                onClick={() => toggleExpand(item.id)}
              >
                {/* Background Sparkle Decoration */}
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                  <Sparkles className="w-12 h-12 text-hot-pink" />
                </div>

                <motion.div layout className={`w-20 h-20 rounded-[28px] ${item.color} bg-opacity-20 flex items-center justify-center mb-6 overflow-hidden shadow-inner shrink-0`}>
                  <div className="text-4xl transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                    {item.emoji}
                  </div>
                </motion.div>

                <div className="space-y-4 flex-grow text-left">
                  <motion.h4 layout className="text-2xl font-black text-gray-800 tracking-tight group-hover:text-hot-pink transition-colors">{item.name}</motion.h4>
                  <motion.p layout className="text-gray-500 font-medium leading-relaxed">
                    {item.description}
                  </motion.p>
                </div>

                <div className="mt-8 pt-6 border-t border-pastel-pink/30 space-y-6">
                  <AnimatePresence mode="wait">
                    {expandedItems[item.id] && item.funFact && (
                      <motion.div
                        key="fun-fact"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-[#F0F7FF] p-4 rounded-2xl border-l-4 border-blue-400"
                      >
                        <p className="text-xs font-black text-blue-600 mb-1 uppercase tracking-wider flex items-center gap-2">
                          <Zap className="w-3 h-3" /> Magical Fact:
                        </p>
                        <p className="text-xs font-medium text-gray-700 italic leading-relaxed">
                          {item.funFact}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-wrap gap-2">
                    <AnimatePresence mode="popLayout">
                      {item.tips.slice(0, expandedItems[item.id] ? item.tips.length : 2).map((tip, i) => (
                        <motion.span 
                          layout
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          key={tip} 
                          className="text-[10px] bg-bg-pink text-hot-pink px-4 py-2 rounded-full font-black uppercase tracking-widest text-center shadow-sm"
                        >
                          {tip}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </div>
                  
                  {item.tips.length > 2 && (
                    <motion.button 
                      layout
                      className="text-[11px] text-hot-pink font-black uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all pt-2"
                    >
                      {expandedItems[item.id] ? '✨ Hide Secrets' : `💖 Reveal ${item.tips.length - 2} More Tips`}
                      <ChevronRight className={`w-3 h-3 transition-transform duration-300 ${expandedItems[item.id] ? 'rotate-90' : ''}`} />
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- Bin Guide Section (Full Width) --- */}
        <section id="bin-guide" className="w-full max-w-full space-y-12 bg-white/50 backdrop-blur-md rounded-[50px] p-8 md:p-16 border-4 border-white shadow-massive">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="bg-glitter-purple text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-lg">The Golden Guide ✨</span>
            <h3 className="text-4xl md:text-5xl font-black text-hot-pink tracking-tight leading-tight">Master Your Bins! 💖</h3>
            <p className="text-gray-600 font-medium text-lg leading-relaxed">
              Knowing which bin to pick makes you a true planet protector! Here's the ultimate lowdown on our sparkly recycling crew:
            </p>
          </div>

          {/* Custom styled select dropdown */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pb-4">
            <label htmlFor="bin-select" className="text-sm font-black uppercase tracking-widest text-hot-pink">
              Show Bin:
            </label>
            <div className="relative w-full sm:w-64">
              <select
                id="bin-select"
                value={selectedBin}
                onChange={(e) => setSelectedBin(e.target.value)}
                className="w-full appearance-none px-6 py-4 rounded-3xl bg-white border-2 border-pastel-pink text-hot-pink font-black text-lg focus:outline-none focus:border-hot-pink shadow-md hover:shadow-lg transition-all cursor-pointer pr-10"
              >
                <option value="all">All Bins ✨</option>
                {BIN_INFO.map(bin => (
                  <option key={bin.id} value={bin.id}>
                    {bin.name} {bin.emoji}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-hot-pink">
                <ChevronRight className="w-5 h-5 transform rotate-90" />
              </div>
            </div>
          </div>

          <div className={`grid grid-cols-1 ${selectedBin === 'all' ? 'md:grid-cols-3' : 'md:grid-cols-1 max-w-sm mx-auto'} gap-10`}>
            {BIN_INFO.filter(bin => selectedBin === 'all' || bin.id === selectedBin).map((bin, i) => {
              const isRecommended = scanResult && scanResult.bin.toLowerCase().includes(bin.matchTerm);
              
              return (
                <motion.div
                  key={bin.id}
                  id={`bin-card-${bin.id}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  animate={isRecommended ? {
                    scale: [1, 1.05, 1],
                    boxShadow: [
                      "0 0 0px rgba(255, 105, 180, 0)",
                      "0 0 30px rgba(255, 105, 180, 0.6)",
                      "0 0 0px rgba(255, 105, 180, 0)"
                    ]
                  } : {}}
                  whileHover={{ scale: 1.05 }}
                  className={`bg-white rounded-[40px] p-10 border-b-[12px] ${bin.borderClass} flex flex-col items-center text-center space-y-6 relative group transition-all duration-500 ${
                    isRecommended ? 'ring-4 ring-hot-pink shadow-massive z-10' : 'shadow-pink'
                  }`}
                >
                  {isRecommended && (
                    <motion.div 
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: -45 }}
                      className="absolute top-0 left-1/2 -translate-x-1/2 bg-hot-pink text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap shadow-lg flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" /> Recommended by AI
                    </motion.div>
                  )}
                  <div className={`w-28 h-32 ${bin.colorClass} rounded-[30px] relative shadow-2xl overflow-hidden flex flex-col items-center justify-center text-white group-hover:rotate-3 transition-transform duration-500`}>
                    <div className="absolute top-3 w-16 h-1.5 bg-white/30 rounded-full" />
                    <span className="text-5xl drop-shadow-lg">{bin.emoji}</span>
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-black/10" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black text-gray-800 tracking-tight">{bin.name}</h4>
                    <p className="text-hot-pink text-xs font-black uppercase tracking-widest italic bg-bg-pink px-4 py-1 rounded-full">{bin.vibe}</p>
                  </div>
                  <div className="w-full bg-slate-50/80 rounded-[32px] p-6 space-y-4 border border-slate-100">
                    <p className="text-[11px] uppercase font-black tracking-[0.2em] text-gray-400">Approved Items:</p>
                    <ul className="grid grid-cols-1 gap-3">
                      {bin.whatGoesIn.map((item, i) => (
                        <li key={i} className="text-sm font-bold text-gray-700 flex items-center justify-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-hot-pink/10 flex items-center justify-center">
                            <CheckCircle2 className="w-3.5 h-3.5 text-hot-pink" /> 
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="main-footer" className="bg-white border-t border-pastel-pink py-12 px-6 text-center space-y-6">
        <div className="flex items-center justify-center gap-2 text-hot-pink">
          <Sparkles className="w-6 h-6 animate-pulse" />
          <h2 className="text-2xl font-black italic">Sparkle & Sort</h2>
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <p className="text-gray-500 font-medium">Made with ✨ and 💖 for a cleaner, brighter world.</p>
        <div className="flex justify-center gap-8 py-4">
          <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-hot-pink transition-transform"><Trash2 /></motion.a>
          <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-hot-pink transition-transform"><Recycle /></motion.a>
          <motion.a whileHover={{ scale: 1.2 }} href="#" className="text-hot-pink transition-transform"><Leaf /></motion.a>
        </div>
        <p className="text-xs text-hot-pink/60 uppercase tracking-[0.2em] font-bold">© 2026 Sparkle Squad • Keep sorting, stay fabulous!</p>
      </footer>

      {/* Persistent "Go to Quiz" Bottom Bar for mobile if not in Quiz */}
      {activeTab !== 'quiz' && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="md:hidden fixed bottom-6 left-6 right-6 z-40"
        >
          <button 
            onClick={() => setActiveTab('quiz')}
            className="w-full bg-hot-pink text-white py-4 rounded-2xl font-bold shadow-2xl pink-glow flex items-center justify-center gap-2"
          >
            Take 1-Min Glitter Quiz! ✨
          </button>
        </motion.div>
      )}

      {/* CSS Tricks for flip cards */}
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
