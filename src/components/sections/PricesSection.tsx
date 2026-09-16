import Link from 'next/link';
import { Container, Section, SectionHeading, PriceCard, Reveal } from '@/components/ui';
import { contentProvider } from '@/services';
import { priceDisclaimer } from '@/config/site';

export async function PricesSection() {
  const products = await contentProvider.getProducts();
  if (products.length === 0) return null;

  return (
    <Section id="prices" background="white">
      <Container>
        <Reveal duration={0.5} offsetY={16}>
          <SectionHeading
            title="Стоимость топлива"
            subtitle="Итоговая цена зависит от вида продукта, объёма, маршрута и актуальной оптовой цены"
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal
              key={product.id}
              className="h-full"
              delay={0.1 + index * 0.09}
              duration={0.5}
              offsetY={14}
            >
              <PriceCard product={product} hover className="h-full" />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-secondary-text text-center max-w-2xl mx-auto">
          {priceDisclaimer}{' '}
          Условия{' '}
          <Link
            href="/dizelnoe-toplivo-optom"
            className="font-medium text-brand-blue underline-offset-2 hover:underline"
          >
            оптовой поставки с доставкой
          </Link>{' '}
          — на отдельной странице.
        </p>
      </Container>
    </Section>
  );
}
