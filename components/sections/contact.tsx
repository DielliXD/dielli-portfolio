import { contactNotes, mailHref, openToWork, phoneHref, profile } from "@/data/profile";
import { CopyEmailButton } from "../ui/copy-email-button";
import { DownloadIcon, LinkedInIcon, MailIcon, PhoneIcon } from "../ui/icons";
import { ExternalLink, FieldLabel, Section } from "../ui/primitives";
import { Reveal } from "../ui/reveal";
import { SunlightCard } from "../work/sunlight-card";
import { ContactForm } from "./contact-form";

const socialLink =
  "text-muted hover:text-accent focus-visible:text-accent inline-flex items-center gap-2 font-mono text-sm transition-colors";

export function Contact() {
  return (
    <Section
      id="contact"
      title={<span className="text-4xl sm:text-6xl">Let&apos;s build something.</span>}
    >
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        {/* Left: who, where, when, and the other ways to reach me */}
        <Reveal>
          <p className="text-muted max-w-md text-lg">
            Open to new roles and interesting projects. Send me a message and it lands straight in
            my inbox.
          </p>
          <ul className="mt-8 space-y-4">
            {openToWork ? (
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="bg-sun sun-glow mt-1.5 size-2 shrink-0 rounded-full"
                />
                <span>
                  <span className="text-fg block text-sm font-medium">Available for work</span>
                  <span className="text-muted block font-mono text-xs sm:text-sm">
                    {contactNotes.availability}
                  </span>
                </span>
              </li>
            ) : null}
            <li className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="border-sun mt-1.5 size-2 shrink-0 rounded-full border-[1.5px]"
              />
              <span>
                <span className="text-fg block text-sm font-medium">Quick replies</span>
                <span className="text-muted block font-mono text-xs sm:text-sm">
                  {contactNotes.replyTime}
                </span>
              </span>
            </li>
          </ul>

          <div className="border-border mt-10 border-t pt-6">
            <FieldLabel>Or reach me directly</FieldLabel>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={mailHref}
                className="text-fg hover:text-accent inline-flex items-center gap-2 font-mono text-sm break-all transition-colors sm:text-base"
              >
                <MailIcon width={16} height={16} />
                {profile.email}
              </a>
              <CopyEmailButton />
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <li>
                <ExternalLink
                  href={profile.linkedin}
                  className={socialLink}
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <LinkedInIcon width={16} height={16} />
                  LinkedIn
                </ExternalLink>
              </li>
              <li>
                <a href={phoneHref} className={socialLink}>
                  <PhoneIcon width={16} height={16} />
                  {profile.phone}
                </a>
              </li>
              <li>
                <a href={profile.cv} download className={socialLink}>
                  <DownloadIcon width={16} height={16} />
                  Download CV
                </a>
              </li>
            </ul>
          </div>
        </Reveal>

        {/* Right: the form, sends straight to my inbox */}
        <Reveal delay={0.08}>
          <SunlightCard soft>
            <div className="glow-card border-border bg-surface relative rounded-xl border p-6 sm:p-8">
              <p className="text-fg mb-6 text-lg font-semibold">Send a message</p>
              <ContactForm />
            </div>
          </SunlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
