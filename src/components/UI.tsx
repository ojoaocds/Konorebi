/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export const Section = ({ children, className = "", id, dark = false }: SectionProps) => {
  return (
    <section
      id={id}
      className={`py-24 md:py-32 px-6 md:px-12 relative overflow-hidden ${
        dark ? "bg-zen-black text-zen-white" : "bg-zen-white text-zen-black"
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {children}
      </div>
    </section>
  );
};

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  jp?: string;
  centered?: boolean;
  dark?: boolean;
}

export const SectionTitle = ({ title, subtitle, jp, centered = false, dark = false }: SectionTitleProps) => {
  return (
    <div className={`mb-16 ${centered ? "text-center" : "text-left"}`}>
      {jp && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.4, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={`block font-jp text-4xl md:text-6xl mb-4 ${dark ? "text-gold/60" : "text-gold/40"}`}
        >
          {jp}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-3xl md:text-5xl font-serif mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.7, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`text-lg md:text-xl font-elegant italic max-w-2xl ${centered ? "mx-auto" : ""}`}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        className={`h-px w-24 mt-8 bg-gold ${centered ? "mx-auto" : ""}`}
      />
    </div>
  );
};

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  href?: string;
}

export const Button = ({ children, onClick, variant = "primary", className = "", href }: ButtonProps) => {
  const baseStyles = "px-10 py-4 text-sm uppercase tracking-widest transition-all duration-700 relative overflow-hidden group";
  const variants = {
    primary: "bg-imperial-red text-white hover:bg-imperial-red-dark",
    secondary: "bg-gold text-zen-black hover:bg-gold-light",
    outline: "border border-gold text-gold hover:bg-gold hover:text-zen-black"
  };

  const content = (
    <span className="relative z-10 flex items-center justify-center gap-2">
      {children}
    </span>
  );

  if (href) {
    return (
      <a href={href} className={`${baseStyles} ${variants[variant]} ${className} inline-block`}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {content}
    </button>
  );
};
