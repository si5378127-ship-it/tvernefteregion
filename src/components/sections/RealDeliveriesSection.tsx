import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container, Section, SectionHeading, Badge, Reveal } from '@/components/ui';
import { realDeliveries } from '@/content/real-deliveries';
import type { RealDelivery } from '@/types';
import { cn } from '@/lib/utils';
import { RealDeliveriesCalculateCta } from './RealDeliveriesCalculateCta';

const defaultSubtitle = (
  <>
    Доставляем{' '}
    <Link
      href="/dizelnoe-toplivo-optom"
      className="font-medium text-brand-blue underline-offset-2 hover:underline"
    >
      дизельное топливо
    </Link>{' '}
    предприятиям и непосредственно на объекты заказчиков. Здесь — несколько примеров реальных
    поставок по рабочим направлениям компании.
  </>
);

export function RealDeliveriesSection({
  subtitle = defaultSubtitle,
  title = 'Реальные поставки на объекты',
  items = realDeliveries,
}: {
  subtitle?: ReactNode;
  title?: string;
  items?: RealDelivery[];
} = {}) {
  if (items.length === 0) return null;

  return (
    <Section id="real-deliveries" background="white">
      <Container>
        <Reveal duration={0.5} offsetY={16}>
          <SectionHeading title={title} subtitle={subtitle} />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const cover = item.images[0];

            return (
              <Reveal
                key={item.id}
                className="h-full"
                delay={0.1 + index * 0.09}
                duration={0.5}
                offsetY={14}
              >
                <article
                  className={cn(
                    'group flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-white shadow-sm',
                    'transition-[border-color,box-shadow] duration-200 ease-out',
                    '[@media(hover:hover)_and_(pointer:fine)]:hover:border-petrol/35',
                    '[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-md',
                  )}
                >
                  {cover ? (
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-warm-light">
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        className={cn(
                          'object-cover',
                          '[@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:transition-transform',
                          '[@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:duration-[400ms]',
                          '[@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:ease-out',
                          '[@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:group-hover:scale-[1.03]',
                        )}
                        style={
                          cover.objectPosition
                            ? { objectPosition: cover.objectPosition }
                            : undefined
                        }
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        priority={false}
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <div className="mb-2.5 flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-brand-green">{item.location}</p>
                      <Badge variant="blue">{item.region}</Badge>
                    </div>
                    <h3 className="mb-2 text-base font-semibold leading-snug text-deep-navy">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-secondary-text">{item.description}</p>
                    {item.date ? (
                      <p className="mt-3 text-xs text-secondary-text/80">{item.date}</p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 overflow-hidden rounded-[22px] border border-border bg-warm-light px-5 py-8 text-center shadow-sm md:mt-12 md:px-8">
          <h3 className="mb-2 text-xl font-semibold tracking-tight text-deep-navy md:text-2xl">
            Нужна поставка в ваш район?
          </h3>
          <p className="mx-auto mb-6 max-w-xl text-base leading-relaxed text-secondary-text">
            Сообщите населённый пункт, вид топлива и необходимый объём — рассчитаем возможность и
            стоимость доставки.
          </p>
          <RealDeliveriesCalculateCta />
        </div>
      </Container>
    </Section>
  );
}
