"use client";

import { FormEvent, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { DownloadIcon } from "@/components/Icons";
import { site } from "@/data/site";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || "visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-28 bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <SectionHeading
            invert
            eyebrow="Contact"
            title="Let's build something together."
            description="I'm open to opportunities in software development, mobile applications, Python development and AI/ML-related roles. Feel free to get in touch."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-6">
            <a href={`mailto:${site.email}`} className="block border-t border-white/15 pt-4">
              <span className="block text-[11px] uppercase tracking-[0.18em] text-white/45">
                Email
              </span>
              <span className="mt-2 block text-lg">{site.email}</span>
            </a>
            <a href={site.phoneHref} className="block border-t border-white/15 pt-4">
              <span className="block text-[11px] uppercase tracking-[0.18em] text-white/45">
                Phone
              </span>
              <span className="mt-2 block text-lg">{site.phone}</span>
            </a>
            <div className="border-t border-white/15 pt-4">
              <span className="block text-[11px] uppercase tracking-[0.18em] text-white/45">
                Location
              </span>
              <span className="mt-2 block text-lg">{site.location}</span>
            </div>
            <a
              href={site.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-t border-white/15 pt-4"
            >
              <span className="block text-[11px] uppercase tracking-[0.18em] text-white/45">
                LinkedIn
              </span>
              <span className="mt-2 block text-lg">{site.linkedin.label}</span>
            </a>
            <a
              href={site.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-t border-white/15 pt-4"
            >
              <span className="block text-[11px] uppercase tracking-[0.18em] text-white/45">
                GitHub
              </span>
              <span className="mt-2 block text-lg">{site.github.label}</span>
            </a>
            <a
              href={site.resumePath}
              download={site.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm text-black"
            >
              <DownloadIcon className="h-4 w-4" />
              Download CV
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} className="border-t border-white/15 pt-6">
              <h3 className="text-lg">Send a message</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">
                This form opens your email client with the message filled in. It
                does not send mail from the website itself.
              </p>
              <div className="mt-6 space-y-4">
                <label className="block text-sm">
                  Name
                  <input
                    required
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2.5 text-sm text-white outline-none"
                  />
                </label>
                <label className="block text-sm">
                  Email
                  <input
                    required
                    type="email"
                    name="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2.5 text-sm text-white outline-none"
                  />
                </label>
                <label className="block text-sm">
                  Message
                  <textarea
                    required
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className="mt-2 w-full resize-y border-b border-white/20 bg-transparent px-0 py-2.5 text-sm text-white outline-none"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm text-black"
              >
                Open email draft
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
