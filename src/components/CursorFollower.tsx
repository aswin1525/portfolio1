import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const CursorFollower = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const liquidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      if (liquidRef.current) {
        // Liquid follows with slight delay and offset
        liquidRef.current.style.left = `${e.clientX - 15}px`;
        liquidRef.current.style.top = `${e.clientY - 15}px`;
      }
    };

    const handleMouseDown = () => {
      if (liquidRef.current) {
        liquidRef.current.style.transform = "scale(1.5)";
      }
    };

    const handleMouseUp = () => {
      if (liquidRef.current) {
        liquidRef.current.style.transform = "scale(1)";
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <>
      {/* Glowing liquid blob */}
      <motion.div
        ref={liquidRef}
        className="fixed pointer-events-none z-40 w-8 h-8 rounded-full transition-all duration-300 ease-out"
        style={{
          background: "radial-gradient(circle, rgba(0, 255, 127, 0.6) 0%, rgba(0, 206, 209, 0.4) 50%, transparent 70%)",
          filter: "blur(8px)",
          mixBlendMode: "screen",
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Secondary glow */}
      <motion.div
        ref={cursorRef}
        className="fixed pointer-events-none z-39 w-12 h-12 rounded-full transition-transform duration-200 ease-out"
        style={{
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(0, 255, 127, 0.3) 0%, rgba(0, 206, 209, 0.2) 40%, transparent 70%)",
          filter: "blur(12px)",
          mixBlendMode: "screen",
        }}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Core dot */}
      <motion.div
        className="fixed pointer-events-none z-41 w-1 h-1 rounded-full"
        style={{
          left: "var(--mouse-x, 0px)",
          top: "var(--mouse-y, 0px)",
          transform: "translate(-50%, -50%)",
          background: "rgba(0, 255, 127, 0.8)",
          boxShadow: "0 0 20px rgba(0, 255, 127, 0.6), 0 0 40px rgba(0, 206, 209, 0.4)",
        }}
        animate={{
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </>
  );
};

export default CursorFollower;