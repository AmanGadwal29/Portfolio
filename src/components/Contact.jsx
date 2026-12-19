import { useState } from "react";
import SectionBackdrop from "./SectionBackdrop";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlineEnvelope, HiOutlinePhone, HiOutlineClipboard, HiCheck, HiPaperAirplane, HiArrowDownTray,
} from "react-icons/hi2";
import { profile } from "../data/portfolio";
import { Reveal, SectionHeading, SocialIcon, trackSpotlight } from "./ui";

function CopyRow({ icon: Icon, label, value, href }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = href;
    }
  };
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-ink-900/60 p-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-xl text-accent">
        <Icon />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">{label}</p>
        <a href={href} className="block truncate text-sm text-zinc-100 hover:text-accent sm:text-base">
          {value}
        </a>
      </div>
      <button
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="relative grid h-9 w-9 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:border-accent/50 hover:text-accent"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "y" : "n"}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
          >
            {copied ? <HiCheck className="text-emerald-400" /> : <HiOutlineClipboard />}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const field =
    "w-full rounded-2xl border border-white/[0.08] bg-ink-900/60 px-4 py-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none transition focus:border-accent/60 focus:bg-ink-900";

  return (
    <section id="contact" className="relative isolate py-16 sm:py-24">
      <SectionBackdrop side="right" word="CONTACT" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build"
          highlight="something great."
          description="I'm open to full-stack and MERN roles, freelance builds and interesting problems. Drop a message and I'll get back to you."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="flex h-full flex-col gap-4">
              <CopyRow icon={HiOutlineEnvelope} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <CopyRow icon={HiOutlinePhone} label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, "")}`} />
              <div className="glass mt-auto rounded-3xl p-6">
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">Find me on</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {profile.socials.map((s) => (
                    <a
                      key={s.key}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-white/[0.06] px-3 py-2.5 text-sm text-zinc-300 transition hover:border-accent/40 hover:text-accent"
                    >
                      <SocialIcon k={s.key} className="text-base" />
                      {s.label}
                    </a>
                  ))}
                </div>
                <a href={profile.resume} download className="btn-ghost mt-5 w-full justify-center">
                  <HiArrowDownTray /> Download resume (PDF)
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} onMouseMove={trackSpotlight} className="spotlight glass flex h-full flex-col gap-4 rounded-3xl p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs text-zinc-400">Your name</span>
                  <input required className={field} placeholder="Jane Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs text-zinc-400">Your email</span>
                  <input required type="email" className={field} placeholder="jane@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </label>
              </div>
              <label className="flex flex-1 flex-col">
                <span className="mb-2 block text-xs text-zinc-400">Message</span>
                <textarea
                  required
                  rows={6}
                  className={`${field} flex-1 resize-none`}
                  placeholder="Tell me about your project or role…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-zinc-500">Opens your email app with the message filled in.</p>
                <button type="submit" className="btn-primary group">
                  {sent ? "Opening mail…" : "Send message"}
                  <HiPaperAirplane className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
