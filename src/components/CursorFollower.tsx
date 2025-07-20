import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const CursorFollower = () => {
  const liquidRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      if (liquidRef.current) {
        liquidRef.current.style.left = `${x - 60}px`;
        liquidRef.current.style.top = `${y - 60}px`;
      }

      if (rippleRef.current) {
        rippleRef.current.style.left = `${x - 40}px`;
        rippleRef.current.style.top = `${y - 40}px`;
      }
    };

    const handleMouseDown = () => {
      if (liquidRef.current) {
        liquidRef.current.style.transform = "scale(1.5)";
        liquidRef.current.style.filter = "blur(15px) brightness(1.5)";
      }
    };

    const handleMouseUp = () => {
      if (liquidRef.current) {
        liquidRef.current.style.transform = "scale(1)";
        liquidRef.current.style.filter = "blur(12px) brightness(1.2)";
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
    <div className="fixed inset-0 pointer-events-none z-5">
      {/* Main liquid blob */}
      <motion.div
        ref={liquidRef}
        className="absolute w-32 h-32 rounded-full transition-all duration-300 ease-out"
        style={{
          background: `
            radial-gradient(circle at 30% 30%, rgba(0, 255, 127, 0.9) 0%, rgba(0, 255, 127, 0.7) 25%, transparent 60%),
            radial-gradient(circle at 70% 70%, rgba(0, 206, 209, 0.8) 0%, rgba(0, 206, 209, 0.6) 25%, transparent 60%),
            radial-gradient(circle at 50% 50%, rgba(0, 255, 127, 0.6) 0%, transparent 70%)
          `,
          filter: "blur(12px) brightness(1.2)",
          mixBlendMode: "screen",
        }}
        animate={{
          scale: [1, 1.2, 0.9, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Ripple effect */}
      <motion.div
        ref={rippleRef}
        className="absolute w-20 h-20 rounded-full"
        style={{
          background: `
            radial-gradient(circle, rgba(0, 255, 127, 0.4) 0%, rgba(0, 206, 209, 0.3) 50%, transparent 70%)
          `,
          filter: "blur(8px)",
          mixBlendMode: "screen",
        }}
        animate={{
          scale: [0.5, 1.5, 0.5],
          opacity: [0.8, 0.4, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Inner glow */}
      <motion.div
        className="absolute w-16 h-16 rounded-full"
        style={{
          left: "var(--mouse-x, 50%)",
          top: "var(--mouse-y, 50%)",
          transform: "translate(-50%, -50%)",
          background: `
            radial-gradient(circle, rgba(0, 255, 127, 0.6) 0%, rgba(0, 206, 209, 0.4) 40%, transparent 70%)
          `,
          filter: "blur(6px)",
          mixBlendMode: "screen",
        }}
        animate={{
          scale: [0.8, 1.3, 0.8],
          opacity: [0.9, 0.6, 0.9],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating particles */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: i % 2 === 0 ? "rgba(0, 255, 127, 0.8)" : "rgba(0, 206, 209, 0.8)",
            filter: "blur(1px)",
            mixBlendMode: "screen",
          }}
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default CursorFollower;