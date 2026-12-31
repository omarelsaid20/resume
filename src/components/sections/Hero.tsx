import { DownloadIcon } from "@/components/icons";
import { primaryButton, quietButton } from "@/components/ui";
import AfterTheTap from "@/components/work/AfterTheTap";
import { projects } from "@/data/projects";
import { getResume, type Position } from "@/lib/resume-context";

export default function Hero({ position = "fullstack" }: { position?: Position }) {
  const { opening } = getResume(position);

  return (
    <section id="home" data-glow="violet" className="overflow-x-clip pt-28 pb-20 lg:flex lg:min-h-svh lg:items-center lg:pb-12">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1fr_auto] lg:gap-10">
        <div className="max-w-xl">
          <h1 className="font-display text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.035em]">
            {opening.headline.map((line, index) => (
              <span
                key={line}
                style={{ animationDelay: `${index * 0.12}s` }}
                className={`rise block ${index === 0 ? "text-quiet" : ""}`}
              >
                {line}
              </span>
            ))}
          </h1>
          <p className="rise mt-6 max-w-md text-xl leading-relaxed text-quiet [animation-delay:0.24s]">
            {opening.intro}
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:0.36s]">
            <a href="#work" className={primaryButton}>
              See my work
            </a>
            <a href="/resume.pdf" download className={quietButton}>
              Download my CV
              <DownloadIcon className="size-4" />
            </a>
          </div>
        </div>
        <AfterTheTap project={projects[0]} />
      </div>
    </section>
  );
}
