"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CustomCursor() {
  const [cursorType, setCursorType] = useState("default");
  const [isTouch, setIsTouch] = useState(true);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  // Mouse position lives in refs and is applied straight to the DOM, so moving the
  // mouse never re-renders React. Only a change of cursor type does.
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Touch devices keep the native behaviour and never start the listeners.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setIsTouch(false);

    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement;
      const cursorState = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      const next = cursorState
        ? cursorState
        : target.closest("button")
          ? "button"
          : target.closest("a")
            ? "link"
            : "default";
      setCursorType((prev) => (prev === next ? prev : next));
    };

    const handleClick = (e: MouseEvent) => {
      const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev, newRipple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 400);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const animate = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.12;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.12;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isTouch]);

  if (isTouch) return null;

  const outerVariants = {
    default: {
      width: 36,
      height: 36,
      backgroundColor: "transparent",
      border: "1.5px solid var(--lavender)",
      borderRadius: "50%",
      opacity: 1,
    },
    button: {
      width: 56,
      height: 56,
      backgroundColor: "rgba(168, 213, 194, 0.2)",
      border: "1.5px solid transparent",
      borderRadius: "50%",
      opacity: 1,
    },
    view: {
      width: 64,
      height: 64,
      backgroundColor: "rgba(196, 184, 224, 0.15)",
      border: "1.5px solid transparent",
      borderRadius: "50%",
      opacity: 1,
    },
    drag: {
      width: 72,
      height: 48,
      backgroundColor: "transparent",
      border: "1.5px solid var(--lavender)",
      borderRadius: "24px",
      opacity: 1,
    },
    link: {
      width: 16,
      height: 16,
      backgroundColor: "transparent",
      border: "1.5px solid var(--lavender)",
      borderRadius: "50%",
      opacity: 1,
    }
  };

  const innerVariants = {
    default: {
      scale: 1,
      opacity: 1,
    },
    button: {
      scale: 0,
      opacity: 0,
    },
    view: {
      scale: 0,
      opacity: 0,
    },
    drag: {
      scale: 0,
      opacity: 0,
    },
    link: {
      scale: 2,
      opacity: 1,
    }
  };

  return (
    <>
      <div
        ref={innerRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
        }}
      >
        <motion.div
          animate={cursorType}
          variants={innerVariants}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{
            width: 8,
            height: 8,
            backgroundColor: "var(--mint)",
            borderRadius: "50%",
          }}
        />
      </div>

      <motion.div
        ref={outerRef}
        animate={cursorType}
        variants={outerVariants}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9998,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AnimatePresence mode="wait">
          {cursorType === "button" && (
            <motion.span
              key="button-text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              style={{
                color: "var(--mint)",
                fontSize: "9px",
                fontFamily: "var(--font-sans)",
                textTransform: "uppercase",
                fontWeight: 600,
                letterSpacing: "0.05em",
              }}
            >
              Click
            </motion.span>
          )}
          {cursorType === "view" && (
            <motion.span
              key="view-text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              style={{
                color: "var(--lavender)",
                fontSize: "10px",
                fontFamily: "var(--font-sans)",
                textTransform: "uppercase",
                fontWeight: 600,
                letterSpacing: "0.05em",
              }}
            >
              View
            </motion.span>
          )}
          {cursorType === "drag" && (
            <motion.span
              key="drag-text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              style={{
                color: "var(--lavender)",
                fontSize: "10px",
                fontFamily: "var(--font-sans)",
                textTransform: "uppercase",
                fontWeight: 600,
                letterSpacing: "0.05em",
              }}
            >
              Drag
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          initial={{ scale: 0, opacity: 1, x: "-50%", y: "-50%" }}
          animate={{ scale: 1, opacity: 0, x: "-50%", y: "-50%" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            position: "fixed",
            top: ripple.y,
            left: ripple.x,
            width: 60,
            height: 60,
            backgroundColor: "rgba(182, 199, 209, 0.3)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 9997,
          }}
        />
      ))}
    </>
  );
}
