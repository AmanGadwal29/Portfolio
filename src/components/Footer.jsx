import { navLinks, profile } from "../data/portfolio";
import { Reveal, SocialIcon } from "./ui";
import WebDecor from "./WebDecor";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] pt-16">
      <WebDecor className="absolute bottom-0 left-0 h-[22rem] w-[22rem] -scale-y-100 text-accent/[0.08]" />
      <WebDecor className="absolute bottom-0 right-0 h-[16rem] w-[16rem] -scale-100 text-web/[0.12]" spokes={7} rings={5} />
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <Reveal>
            <p className="max-w-md font-display text-3xl font-semibold leading-tight text-zinc-100 sm:text-4xl">
              Have an idea? <span className="text-gradient">Let&apos;s talk.</span>
            </p>
            <a href={`mailto:${profile.email}`} className="mt-4 inline-block text-zinc-400 underline-offset-4 hover:text-accent hover:underline">
              {profile.email}
            </a>
          </Reveal>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="hover:text-zinc-100">
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-16 select-none whitespace-nowrap text-center font-display text-[19vw] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] lg:text-[15rem]"
        >
          AMAN
        </p>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] py-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind &amp; Framer Motion.</p>
          <div className="flex gap-3">
            {profile.socials.map((s) => (
              <a key={s.key} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="text-base hover:text-accent">
                <SocialIcon k={s.key} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
