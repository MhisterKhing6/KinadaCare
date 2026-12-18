import Eyebrow from '../ui/Eyebrow';
import Section from '../ui/Section';

export default function ServiceArea() {
  return (
    <Section>
      <div className="max-w-[640px]">
        <Eyebrow className="mb-5">Service Area</Eyebrow>
        <h2 className="mb-[18px] font-display text-3xl font-medium leading-[1.08] tracking-[-0.015em] text-ink [text-wrap:balance] md:text-[46px]">
          Proudly serving Texas families.
        </h2>
        <p className="text-[18px] leading-[1.7] text-body">
          Proudly serving families across Harris and Montgomery County. Not sure if we reach you?
          Give us a call. We’re happy to help.
        </p>
      </div>
    </Section>
  );
}
