import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHeart, FaChevronRight } from "react-icons/fa";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const colors = ["#FF4D8D", "#FF85A1", "#EC4899", "#F43F5E", "#A78BFA"];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class HeartParticle {
      constructor(x, y, isBurst = false) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || canvas.height + Math.random() * 50;
        this.size = Math.random() * 15 + 8;
        this.speedY = isBurst 
          ? (Math.random() * -4 - 2)
          : (Math.random() * -1.5 - 0.5);
        this.speedX = isBurst 
          ? (Math.random() * 4 - 2)
          : (Math.random() * 0.8 - 0.4);
        this.opacity = 1;
        this.fade = isBurst ? 0.02 : 0.005;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.swaySpeed = Math.random() * 0.02 + 0.005;
        this.swayAmount = Math.random() * 2;
        this.phase = Math.random() * Math.PI * 2;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.phase) * this.swayAmount;
        this.phase += this.swaySpeed;
        this.opacity -= this.fade;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        const s = this.size;
        ctx.moveTo(this.x, this.y);
        ctx.bezierCurveTo(
          this.x - s / 2, this.y - s / 2, 
          this.x - s, this.y + s / 3, 
          this.x, this.y + s
        );
        ctx.bezierCurveTo(
          this.x + s, this.y + s / 3, 
          this.x + s / 2, this.y - s / 2, 
          this.x, this.y
        );
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    // Populate initial background particles
    for (let i = 0; i < 25; i++) {
      const p = new HeartParticle();
      p.y = Math.random() * canvas.height;
      particles.push(p);
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Randomly spawn background drifting hearts
      if (Math.random() < 0.06 && particles.filter(p => !p.isBurst).length < 40) {
        particles.push(new HeartParticle());
      }

      particles.forEach((p, idx) => {
        p.update();
        p.draw();
        if (p.opacity <= 0 || p.y < -50 || p.x < -50 || p.x > canvas.width + 50) {
          particles.splice(idx, 1);
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    const handleCanvasClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      for (let i = 0; i < 8; i++) {
        particles.push(new HeartParticle(clickX, clickY, true));
      }
    };
    window.addEventListener("click", handleCanvasClick);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("click", handleCanvasClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleStart = () => {
    navigate("/journey");
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between items-center px-6 py-8 overflow-hidden select-none">
      {/* Background Hearts Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Top Bar Decoration */}
      <header className="relative z-10 w-full max-w-md flex justify-between items-center">
        <span className="text-sm font-semibold tracking-[0.2em] text-pink-500/80">DREAMDATE APP</span>
        <div className="flex items-center gap-1.5 glass-panel px-3 py-1 rounded-full text-xs text-white/70">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Online Planner</span>
        </div>
      </header>

      {/* Hero Content */}
      <main className="relative z-10 w-full max-w-md flex flex-col items-center text-center my-auto">
        <motion.div 
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", damping: 15, stiffness: 100 }}
          className="relative w-28 h-28 flex items-center justify-center bg-gradient-to-tr from-primary to-secondary rounded-3xl shadow-xl shadow-pink-500/20 mb-8 animate-bounce-slow"
        >
          <FaHeart className="text-5xl text-white animate-heartbeat" />
          <div className="absolute inset-0 rounded-3xl border border-white/20 blur-[1px]"></div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-pink-200 to-secondary bg-clip-text text-transparent mb-4 font-sans"
        >
          DreamDate
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-base text-white/60 max-w-xs leading-relaxed mb-10"
        >
          Design a highly personalized, premium dating itinerary. Export memories, generate shareable links, and wow your partner.
        </motion.p>

        <motion.button
          onClick={handleStart}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="w-full py-4.5 px-8 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-lg flex items-center justify-center gap-3 shadow-lg shadow-primary/30 glow-hover cursor-pointer"
        >
          <span>Start Our Journey</span>
          <FaChevronRight className="text-sm mt-0.5 animate-pulse" />
        </motion.button>
      </main>

      {/* Footer Info */}
      <footer className="relative z-10 w-full max-w-md text-center">
        <p className="text-[11px] text-white/30 tracking-[0.15em] uppercase">
          100% Private • Created for Romantic Minds
        </p>
      </footer>
    </div>
  );
}

export default Home;