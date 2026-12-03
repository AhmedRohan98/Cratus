import { Button } from "./Button";

type CtaBannerProps = {
  heading?: string;
  text?: string;
};

export function CtaBanner({
  heading = "Protect Your Infrastructure with Cratus",
  text = "Speak with our team about a cabinet and monitoring solution built for your sites.",
}: CtaBannerProps) {
  return (
    <section className="mesh-bg relative overflow-hidden py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-10 top-0 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
      </div>
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">{text}</p>
        </div>
        <Button href="/request-a-meeting">Schedule a Meeting</Button>
      </div>
    </section>
  );
}
