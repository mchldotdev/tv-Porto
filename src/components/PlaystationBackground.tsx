import { motion } from 'motion/react';

export default function PlaystationBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#020205] pointer-events-none">
      {/* Ambient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, -50, 0],
          y: [0, -50, 50, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-blue-600/20 blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -70, 70, 0],
          y: [0, 70, -70, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] rounded-full bg-indigo-600/20 blur-[150px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[30%] w-[50vw] h-[50vw] rounded-full bg-cyan-600/10 blur-[100px]"
      />

      {/* Flowing Lines (Ribbons) */}
      <svg className="absolute inset-0 w-full h-full opacity-70" preserveAspectRatio="none" viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="ps-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#4facfe" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#000428" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ps-grad2" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#4facfe" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#000428" stopOpacity="0" />
          </linearGradient>
          <filter id="ps-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="ps-blur-heavy" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>

        {/* Heavy blurred background ribbons (Full Screen Spread) */}
        <motion.path
          fill="none"
          stroke="url(#ps-grad)"
          strokeWidth="60"
          filter="url(#ps-blur-heavy)"
          animate={{
            d: [
              "M-200,200 C400,0 1000,600 1500,200 C1800,0 2000,300 2200,200",
              "M-200,300 C500,500 800,100 1400,400 C1900,600 2000,200 2200,300",
              "M-200,200 C400,0 1000,600 1500,200 C1800,0 2000,300 2200,200",
            ]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          fill="none"
          stroke="url(#ps-grad2)"
          strokeWidth="80"
          filter="url(#ps-blur-heavy)"
          animate={{
            d: [
              "M-200,900 C400,1100 1000,500 1500,900 C1800,1100 2000,800 2200,900",
              "M-200,800 C500,600 800,1000 1400,700 C1900,500 2000,900 2200,800",
              "M-200,900 C400,1100 1000,500 1500,900 C1800,1100 2000,800 2200,900",
            ]
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Mid-layer lines */}
        <motion.path
          fill="none"
          stroke="url(#ps-grad)"
          strokeWidth="15"
          filter="url(#ps-blur)"
          animate={{
            d: [
              "M-200,400 C400,200 800,600 1400,300 C1800,100 2000,400 2200,300",
              "M-200,300 C500,500 700,100 1300,400 C1700,600 2000,200 2200,300",
              "M-200,400 C400,200 800,600 1400,300 C1800,100 2000,400 2200,300",
            ]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          fill="none"
          stroke="url(#ps-grad2)"
          strokeWidth="10"
          filter="url(#ps-blur)"
          animate={{
            d: [
              "M-200,700 C500,500 700,900 1500,400 C1900,200 2100,500 2200,600",
              "M-200,400 C400,800 900,400 1400,700 C1800,900 2000,300 2200,400",
              "M-200,700 C500,500 700,900 1500,400 C1900,200 2100,500 2200,600",
            ]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          fill="none"
          stroke="url(#ps-grad)"
          strokeWidth="8"
          filter="url(#ps-blur)"
          animate={{
            d: [
              "M-200,800 C400,1000 800,600 1400,900 C1800,1100 2000,800 2200,900",
              "M-200,900 C500,700 700,1100 1300,800 C1700,600 2000,1000 2200,900",
              "M-200,800 C400,1000 800,600 1400,900 C1800,1100 2000,800 2200,900",
            ]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Sharp highlight lines (Foreground) */}
        <motion.path
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeOpacity="0.6"
          animate={{
            d: [
              "M-200,600 C400,400 800,800 1400,500 C1800,300 2000,600 2200,500",
              "M-200,500 C500,700 700,300 1300,600 C1700,800 2000,400 2200,500",
              "M-200,600 C400,400 800,800 1400,500 C1800,300 2000,600 2200,500",
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          fill="none"
          stroke="#00f2fe"
          strokeWidth="1.5"
          strokeOpacity="0.8"
          animate={{
            d: [
              "M-200,300 C400,100 800,500 1400,200 C1800,0 2000,300 2200,200",
              "M-200,200 C500,400 700,0 1300,300 C1700,500 2000,100 2200,200",
              "M-200,300 C400,100 800,500 1400,200 C1800,0 2000,300 2200,200",
            ]
          }}
          transition={{ duration: 23, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          fill="none"
          stroke="#4facfe"
          strokeWidth="1"
          strokeOpacity="0.7"
          animate={{
            d: [
              "M-200,900 C400,1100 800,700 1400,1000 C1800,1200 2000,900 2200,1000",
              "M-200,1000 C500,800 700,1200 1300,900 C1700,1100 2000,800 2200,1000",
              "M-200,900 C400,1100 800,700 1400,1000 C1800,1200 2000,900 2200,1000",
            ]
          }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
