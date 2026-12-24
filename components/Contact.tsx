"use client";

import { FormEvent, useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import {
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";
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
    <section id="contact" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Together."
          description="I'm open to opportunities in software development, mobile applications, Python development and AI/ML-related roles. Feel free to get in touch."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <a
              href={`mailto:${site.email}`}
              className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <MailIcon className="mt-0.5 h-5 w-5 text-accent" />
              <span>
                <span className="block text-sm text-muted">Email</span>
                <span className="mt-1 block text-sm font-medium text-ink">
                  {site.email}
                </span>
              </span>
            </a>
            <a
              href={site.phoneHref}
              className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <PhoneIcon className="mt-0.5 h-5 w-5 text-accent" />
              <span>
                <span className="block text-sm text-muted">Phone</span>
                <span className="mt-1 block text-sm font-medium text-ink">
                  {site.phone}
                </span>
              </span>
            </a>
            <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5">
              <MapPinIcon className="mt-0.5 h-5 w-5 text-accent" />
              <span>
                <span className="block text-sm text-muted">Location</span>
                <span className="mt-1 block text-sm font-medium text-ink">
                  {site.location}
                </span>
              </span>
            </div>
            <a
              href={site.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <LinkedInIcon className="mt-0.5 h-5 w-5 text-accent" />
              <span>
                <span className="block text-sm text-muted">LinkedIn</span>
                <span className="mt-1 block text-sm font-medium text-ink">
                  {site.linkedin.label}
                </span>
              </span>
            </a>
            <div className="flex items-start gap-3 rounded-2xl border border-dashed border-line bg-surface p-5">
              <GitHubIcon className="mt-0.5 h-5 w-5 text-muted" />
              <span>
                <span className="block text-sm text-muted">GitHub</span>
                <span className="mt-1 block text-sm font-medium text-ink">
                  {site.github.label}
                </span>
              </span>
            </div>
            <a
              href={site.resumePath}
              download={site.resumeFileName}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              <DownloadIcon className="h-4 w-4" />
              Download CV
            </a>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-line bg-surface p-6 shadow-[0_8px_24px_rgba(28,33,30,0.03)]"
          >
            <h3 className="font-medium text-ink">Send a message</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              This form opens your email client with the message filled in. It
              does not send mail from the website itself.
            </p>
            <div className="mt-6 space-y-4">
              <label className="block text-sm text-ink">
                Name
                <input
                  required
                  name="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-2 w-full rounded-md border border-line bg-bg px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                />
              </label>
              <label className="block text-sm text-ink">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-2 w-full rounded-md border border-line bg-bg px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                />
              </label>
              <label className="block text-sm text-ink">
                Message
                <textarea
                  required
                  name="message"
                  rows={6}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="mt-2 w-full resize-y rounded-md border border-line bg-bg px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex rounded-md bg-accent px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Open email draft
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
