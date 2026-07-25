"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: "fade-up" | "fade-in" | "stagger";
  className?: string;
  delay?: number;
}

export default function ScrollReveal({
  children,
  variant = "fade-up",
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const variantClasses = {
    "fade-up": isVisible
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-6 motion-reduce:opacity-100 motion-reduce:translate-y-0",
    "fade-in": isVisible
      ? "opacity-100 scale-100"
      : "opacity-0 scale-98 motion-reduce:opacity-100 motion-reduce:scale-100",
    stagger: isVisible
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-4 motion-reduce:opacity-100 motion-reduce:translate-y-0",
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-500 ease-out ${variantClasses[variant]} ${className}`}
    >
      {children}
    </div>
  );
}
