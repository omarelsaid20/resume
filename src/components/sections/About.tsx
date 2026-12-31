import { Counter } from "@/components/animations";
import ScrollText from "@/components/animations/ScrollText";
import { getResume, type Position } from "@/lib/resume-context";

export default function About({ position = "fullstack" }: { position?: Position }) {
  const { opening, statistics } = getResume(position);

  return (
    <section id="about" data-glow="sky" className="py-24 lg:py-36">
      <div className="wrap">
        <h2 className="sr-only">About me</h2>
        <ScrollText
          text={opening.about}
          className="max-w-5xl font-display text-[clamp(1.875rem,4.2vw,3.5rem)] leading-[1.18] font-semibold tracking-[-0.025em]"
        />
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-24 lg:grid-cols-4">
          {statistics.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-quiet">{label}</dt>
              <dd className="font-display text-6xl font-semibold tracking-tight tabular-nums">
                <Counter value={value} duration={1.2} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
