import { FadeIn } from "@/components/animations";
import { OutIcon } from "@/components/icons";
import { quietButton } from "@/components/ui";
import { getResume, type Position } from "@/lib/resume-context";
import ContactForm from "./ContactForm";

const directLink = "underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-accent";

export default function Contact({ position = "fullstack" }: { position?: Position }) {
  const { name, email, phone, location, linkedin, github } = getResume(position).personalInfo;

  return (
    <>
      <section id="contact" data-glow="ember" className="py-24 lg:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <h2 className="font-display text-[clamp(3rem,7vw,5.75rem)] leading-[0.98] font-semibold tracking-[-0.04em]">
              Let&apos;s talk.
            </h2>
            <p className="mt-6 max-w-md text-xl leading-relaxed text-quiet">
              Have a job, a project or a question? Write to me here, or straight to my email.
            </p>
            <address className="mt-9 space-y-3 text-xl font-medium not-italic">
              <p>
                <a href={`mailto:${email}`} className={`${directLink} break-all`}>
                  {email}
                </a>
              </p>
              <p>
                <a href={`tel:${phone}`} className={directLink}>
                  {phone}
                </a>
              </p>
              <p className="text-quiet">{location}</p>
            </address>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className={quietButton}>
                LinkedIn
                <OutIcon className="size-4" />
              </a>
              <a href={github} target="_blank" rel="noopener noreferrer" className={quietButton}>
                GitHub
                <OutIcon className="size-4" />
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <ContactForm position={position} email={email} />
          </FadeIn>
        </div>
      </section>
      <footer className="border-t border-line">
        {/* The chat button floats over the right corner. */}
        <p className="wrap py-9 pe-24 text-quiet">
          © {new Date().getFullYear()} {name}
        </p>
      </footer>
    </>
  );
}
