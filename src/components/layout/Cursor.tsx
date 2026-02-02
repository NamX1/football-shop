import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring config: stiffness tinggi biar cursor nempel banget sama gerakan mouse (gak lemot/delay parah)
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16); // Center cursor (32px / 2 = 16)
      mouseY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Deteksi elemen interaktif
      const isClickable = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.closest('.cursor-pointer');

      setIsHovered(!!isClickable);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      // HAPUS 'mix-blend-difference' biar warna gak aneh-aneh
      // Tetap pakai z-[10000] biar paling atas
      className="fixed top-0 left-0 w-8 h-8 border border-emerald-400 rounded-full pointer-events-none z-10000 hidden md:flex items-center justify-center"
      style={{
        x: cursorX,
        y: cursorY,
      }}
      animate={{
        // LOGIC VISUAL:
        // Normal: Scale 1, Transparent, Border Hijau
        // Hover: Scale 1.5, Hijau Transparan, Border Hilang
        scale: isHovered ? 1.5 : 1, 
        backgroundColor: isHovered ? "rgba(52, 211, 153, 0.5)" : "transparent", // Emerald-400 opacity 50%
        borderColor: isHovered ? "transparent" : "#34d399", // Emerald-400
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Titik tengah: Selalu ada, tapi pas hover dia ilang biar jadi bulatan gede */}
      <div className={`w-1 h-1 bg-emerald-400 rounded-full transition-opacity duration-200 ${isHovered ? 'opacity-0' : 'opacity-100'}`} />
    </motion.div>
  );
}