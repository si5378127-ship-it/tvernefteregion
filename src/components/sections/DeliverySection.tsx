import { Container, Section, SectionHeading, Reveal } from '@/components/ui';
import { contentProvider } from '@/services';
import { cn } from '@/lib/utils';

function StepMarker({ step }: { step: number }) {
  return (
    <span
      className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-deep-navy text-sm font-semibold text-white"
      aria-hidden="true"
    >
      {step}
    </span>
  );
}

export async function DeliverySection() {
  const steps = await contentProvider.getDeliverySteps();
  if (steps.length === 0) return null;

  return (
    <Section id="delivery" background="white">
      <Container>
        <Reveal duration={0.5} offsetY={16}>
          <SectionHeading
            title="Как проходит поставка"
            subtitle="От заявки до документов — прозрачный процесс"
          />
        </Reveal>

        <ol className="hidden lg:grid lg:grid-cols-5 lg:gap-x-5">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <li key={step.id} className="relative min-w-0">
                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-4 z-0 h-px w-[calc(100%+1.25rem)] bg-border"
                  />
                ) : null}
                <Reveal delay={0.1 + index * 0.09} duration={0.5} offsetY={14}>
                  <div className="flex flex-col items-center text-center">
                    <StepMarker step={step.step} />
                    <h3 className="mb-2 mt-4 text-base font-semibold leading-snug text-deep-navy">
                      <span className="sr-only">Шаг {step.step}. </span>
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-secondary-text">{step.description}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <ol className="lg:hidden">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <li key={step.id} className={cn('relative flex min-w-0', !isLast && 'pb-8')}>
                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-4 top-4 z-0 w-px -translate-x-1/2 bg-border"
                  />
                ) : null}
                <Reveal
                  className="flex min-w-0 flex-1 gap-4"
                  delay={0.1 + index * 0.09}
                  duration={0.5}
                  offsetY={14}
                >
                  <StepMarker step={step.step} />
                  <div className="min-w-0 pt-0.5">
                    <h3 className="mb-1.5 text-base font-semibold leading-snug text-deep-navy">
                      <span className="sr-only">Шаг {step.step}. </span>
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-secondary-text">{step.description}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
