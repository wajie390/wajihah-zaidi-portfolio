"use client";

import { useState, type FormEvent } from "react";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { Reveal, TextReveal } from "@/components/Reveal";
import { ArrowUpRight } from "@/components/ui";
import { site } from "@/data/site";

const fieldClass =
  "mt-2 w-full border-b border-paper/30 bg-transparent py-3 text-base text-paper outline-none transition-colors focus:border-lime";

const channels = [
  { label: "Phone", value: site.phone, href: site.phoneHref },
  { label: "GitHub", value: site.github.label, href: site.github.href, external: true },
  { label: "LinkedIn", value: site.linkedin.label, href: site.linkedin.href, external: true },
  { label: "Location", value: site.location },
];

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || "visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-black text-paper">
      <div className="shell pb-20 pt-24 lg:pt-36">
        <div className="flex items-center justify-between border-t border-paper/25 pt-4">
          <p className="label flex items-center gap-3">
            <span className="h-2 w-2 bg-lime" aria-hidden="true" />
            Contact
          </p>
          <p className="label text-paper/60" aria-hidden="true">(06)</p>
        </div>

        <TextReveal text="Let's build something" className="display mt-10 text-[clamp(3.6rem,12vw,12rem)]" />
        <Reveal>
          <p className="mt-8 max-w-xl text-lg leading-8 text-paper/70">
            I&apos;m open to opportunities in software development, mobile applications, Python
            development and AI/ML-related roles. Feel free to get in touch.
          </p>
        </Reveal>

        <a
          href={`mailto:${site.email}`}
          className="group mt-14 flex items-center justify-between gap-4 border-y border-paper/25 py-6 transition-colors hover:text-paper"
        >
          <span className="min-w-0">
            <span className="label block text-paper/60">Email</span>
            <span className="mt-2 block break-all text-[clamp(1.35rem,4.6vw,4.5rem)] font-semibold leading-tight tracking-tight">
              {site.email}
            </span>
          </span>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-lime text-paper transition-transform duration-500 group-hover:rotate-45 sm:h-20 sm:w-20">
            <ArrowUpRight className="h-6 w-6" />
          </span>
        </a>

        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <dl>
              {channels.map((channel) => (
                <div key={channel.label} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-paper/15 py-4">
                  <dt className="label pt-1 text-paper/60">{channel.label}</dt>
                  <dd className="min-w-0 break-words">
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="underline-link"
                        {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {channel.value}
                      </a>
                    ) : (
                      channel.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.resumePath} download={site.resumeFileName} className="btn btn-light">
                Download resume
                <DownloadIcon className="h-4 w-4" />
              </a>
              <a href={site.github.href} target="_blank" rel="noopener noreferrer" className="btn">
                GitHub
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a href={site.linkedin.href} target="_blank" rel="noopener noreferrer" className="btn">
                LinkedIn
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <form onSubmit={onSubmit} className="bg-charcoal p-6 sm:p-10">
              <h3 className="text-2xl font-semibold tracking-tight">Send a message</h3>
              <p className="mt-2 text-sm leading-6 text-paper/65">
                This form opens your email client with the message filled in. It does not send mail
                from the website itself.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <label className="label block">
                  Name
                  <input required name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={`${fieldClass} font-sans normal-case tracking-normal`} />
                </label>
                <label className="label block">
                  Email
                  <input required type="email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${fieldClass} font-sans normal-case tracking-normal`} />
                </label>
                <label className="label block sm:col-span-2">
                  Message
                  <textarea required name="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={`${fieldClass} resize-y font-sans normal-case tracking-normal`} />
                </label>
              </div>
              <button type="submit" className="btn btn-light mt-8">
                Open email draft
                <ArrowUpRight />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
