import Link from 'next/link';
import { Container, Section, SectionHeading, ProductCard, Reveal } from '@/components/ui';
import { contentProvider } from '@/services';

export async function ProductsSection() {
  const products = await contentProvider.getProducts();
  if (products.length === 0) return null;

  return (
    <Section id="products" background="warm">
      <Container>
        <Reveal duration={0.5} offsetY={16}>
          <SectionHeading
            title="Нефтепродукты"
            subtitle="Дизельное топливо для предприятий"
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
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-secondary-text">
          <Link
            href="/dizelnoe-toplivo-optom"
            className="font-medium text-brand-blue underline-offset-2 hover:underline"
          >
            Дизельное топливо оптом
          </Link>
          {' — '}
          поставка с доставкой на объект
        </p>
      </Container>
    </Section>
  );
}
