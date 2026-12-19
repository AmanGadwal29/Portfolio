import { motion } from "framer-motion";
import { FaLinkedinIn, FaInstagram, FaGithub } from "react-icons/fa";
import { SiGeeksforgeeks } from "react-icons/si";

export const ease = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Comp>
  );
}

export function SectionHeading({ eyebrow, title, highlight, description, align = "left" }) {
  const center = align === "center";
  return (
    <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Reveal>
        <span className="eyebrow">
          <span className="h-px w-8 bg-accent/70" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
          {title} {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

// Tracks the cursor inside an element so the .spotlight gradient can follow it.
export function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
}

const socialIcons = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  gfg: SiGeeksforgeeks,
  instagram: FaInstagram,
};

export function SocialIcon({ k, className }) {
  const Icon = socialIcons[k];
  return Icon ? <Icon className={className} /> : null;
}
