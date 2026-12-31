import { FadeIn } from "@/components/animations";
import { CallDrawing, ReportDrawing } from "@/components/work/drawings";
import ProjectStack from "@/components/work/ProjectStack";
import { teamWork } from "@/data/projects";

const drawings = { call: CallDrawing, report: ReportDrawing };

export default function Work() {
  return (
    <section id="work" className="py-24 lg:py-32">
      <div className="wrap">
        <FadeIn className="mb-12 lg:mb-16">
          <h2 className="heading">Things I started myself</h2>
        </FadeIn>
        <ProjectStack />

        <div data-glow="ember" className="mt-32 lg:mt-44">
          <FadeIn className="mb-12 max-w-2xl">
            <h2 className="heading">My part of bigger products</h2>
            <p className="mt-5 text-lg text-quiet">
              These belong to companies, and I work on them with a team. So here are drawings, not
              their real screens.
            </p>
          </FadeIn>
          <div className="grid gap-x-8 gap-y-16 lg:grid-cols-2">
            {teamWork.map(({ company, drawing, title, text, parts }) => {
              const Drawing = drawings[drawing];
              return (
                <FadeIn key={company}>
                  <div aria-hidden="true" className="h-72 rounded-3xl border border-line bg-panel/70">
                    <Drawing />
                  </div>
                  <p className="mt-7 font-semibold text-accent">{company}</p>
                  <h3 className="mt-2 text-3xl leading-tight font-semibold tracking-[-0.02em] text-balance">
                    {title}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-quiet">{text}</p>
                  <p className="mt-3 text-quiet">
                    <span className="font-semibold text-ink">I worked on:</span>{" "}
                    {parts.join(", ").toLowerCase()}
                  </p>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
