'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileText, Truck, MapPin, Receipt } from 'lucide-react';
import { Container, ButtonLink } from '@/components/ui';
import { useContactSheet } from '@/components/layout/ContactSheetContext';
import { useHeaderPhone } from '@/components/layout/ContactChannelsContext';
import { brandConfig } from '@/config/brand';
import { getCompanyMaxHref } from '@/config/cta';
import { YM_GOALS, ymGoalAttrs } from '@/lib/yandex-metrika';
import { fadeInUp, staggerContainer, usePrefersReducedMotion } from '@/lib/motion';

const benefits = [
  { icon: Receipt, text: 'Работа с НДС' },
  { icon: FileText, text: 'Документы на продукцию' },
  { icon: Truck, text: 'Доставка специализированным сертифицированным транспортом' },
  { icon: MapPin, text: 'Поставка непосредственно на объект' },
];

export function HeroSection() {
  const { openContactSheet } = useContactSheet();
  const phone = useHeaderPhone();
  const reducedMotion = usePrefersReducedMotion();
  const maxHref = getCompanyMaxHref();

  return (
    <section className="relative overflow-hidden hero-gradient">
      <Container>
        <div className="grid grid-cols-1 items-center gap-6 py-8 md:gap-8 md:py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-10 lg:py-14 xl:grid-cols-[minmax(0,0.86fr)_minmax(0,1.24fr)] xl:gap-12 xl:py-16">
          <motion.div
            variants={staggerContainer}
            initial={reducedMotion ? false : 'hidden'}
            animate="visible"
            className="flex flex-col gap-5 md:gap-6"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-3xl font-bold leading-[1.15] tracking-tight text-deep-navy sm:text-4xl lg:text-5xl xl:text-[3.25rem]"
            >
              Доставка нефтепродуктов для предприятий
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="max-w-xl text-lg leading-relaxed text-secondary-text md:text-xl"
            >
              Организуем поставки{' '}
              <Link
                href="/dizelnoe-toplivo-optom"
                className="font-medium text-brand-blue underline-offset-2 hover:underline"
              >
                дизельного топлива
              </Link>{' '}
              по Тверской, Московской, Новгородской, Ярославской и Смоленской областям.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-base italic text-secondary-text/90">
              Когда техника и оборудование должны работать, поставка топлива не может подвести.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col items-start gap-3 pt-1">
              <div className="flex flex-wrap gap-3">
                <ButtonLink
                  href={maxHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="green"
                  size="lg"
                  className="rounded-[14px]"
                  {...ymGoalAttrs(YM_GOALS.priceRequest)}
                >
                  Узнать стоимость
                </ButtonLink>
                {phone && (
                  <a
                    href={phone.href}
                    className="inline-flex h-12 min-h-[44px] items-center justify-center rounded-[14px] border border-petrol bg-white px-6 text-base font-medium text-petrol transition-colors duration-200 hover:bg-petrol hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
                  >
                    Позвонить
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={openContactSheet}
                className="text-sm text-petrol underline decoration-petrol/30 underline-offset-4 transition-colors duration-200 hover:decoration-petrol"
              >
                Выбрать другой способ связи
              </button>
            </motion.div>

            <motion.ul variants={fadeInUp} className="flex flex-wrap gap-2 pt-1 pr-16 lg:pr-0">
              {benefits.map((b) => (
                <li
                  key={b.text}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-white/85 px-3 py-1.5 text-sm leading-snug text-primary-text"
                >
                  <b.icon className="h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" />
                  {b.text}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.55,
              delay: reducedMotion ? 0 : 0.1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="relative min-w-0 lg:-mr-6"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-warm-light shadow-[0_18px_40px_-22px_rgb(11_42_74/0.35)] lg:aspect-[5/4] lg:rounded-l-[28px] lg:rounded-r-[6px]">
              <Image
                src={brandConfig.heroImage.src}
                alt={brandConfig.heroImage.alt}
                fill
                className="hero-photo-live object-cover object-[58%_46%]"
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deep-navy/25 via-deep-navy/5 to-transparent"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
