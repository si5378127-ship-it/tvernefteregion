import { Container, Section, SectionHeading } from '@/components/ui';
import { DeliveryCalculator } from './DeliveryCalculator';

export function CalculateSection() {
  return (
    <Section id="calculate" background="warm" compact>
      <Container size="narrow">
        <SectionHeading
          title="Рассчитайте поставку дизельного топлива"
          subtitle="Укажите параметры поставки — подготовим расчёт с учётом объёма и места доставки."
          align="center"
        />
        <DeliveryCalculator />
      </Container>
    </Section>
  );
}
