import { ChevronRight, Phone } from 'lucide-react';
import {
  Container,
  Section,
  SectionHeading,
  ContactIcon,
  hasContactIcon,
} from '@/components/ui';
import { getDirectContactPanelChannels, getManagerContact } from '@/config/contacts';
import { cn } from '@/lib/utils';
import type { ContactChannel } from '@/types';
import type { ManagerContact } from '@/config/contact-defaults';

const SECONDARY_ORDER = ['max', 'whatsapp', 'telegram', 'email'] as const;

const interactiveRow =
  'transition-[background-color,box-shadow,color,border-color] duration-[220ms] ease-out motion-reduce:transition-none';

const hoverSurface =
  '[@media(hover:hover)_and_(pointer:fine)]:hover:bg-warm-light [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[inset_0_0_0_1px_rgb(18_63_104_/_0.28)]';

const hoverArrow =
  'text-warm-gray-400 transition-[transform,color] duration-[220ms] ease-out motion-reduce:transition-none motion-reduce:transform-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/channel:translate-x-[3px] [@media(hover:hover)_and_(pointer:fine)]:group-hover/channel:text-petrol';

function isHttpLink(href: string): boolean {
  return href.startsWith('http://') || href.startsWith('https://');
}

function externalLinkProps(href: string) {
  return isHttpLink(href) ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {};
}

function PrimaryPhone({ channel }: { channel: ContactChannel }) {
  const iconType = hasContactIcon(channel.type) ? channel.type : null;

  return (
    <a
      href={channel.href}
      className={cn(
        'group/channel flex h-full min-h-[72px] items-center gap-3 px-4 py-5 md:gap-4 md:px-7 md:py-8',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-inset',
        interactiveRow,
        hoverSurface,
      )}
    >
      <div
        className={cn(
          'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue-light md:h-14 md:w-14',
          'transition-colors duration-[220ms] ease-out motion-reduce:transition-none',
          '[@media(hover:hover)_and_(pointer:fine)]:group-hover/channel:bg-brand-green-light',
        )}
      >
        {iconType ? <ContactIcon type={iconType} size={30} alt="Позвонить" /> : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-secondary-text">{channel.title}</p>
        <p className="mt-1 whitespace-nowrap text-[1.25rem] font-semibold tracking-tight text-petrol md:text-[1.75rem]">
          {channel.label}
        </p>
        {channel.description ? (
          <p className="mt-1.5 text-sm leading-relaxed text-secondary-text">{channel.description}</p>
        ) : null}
      </div>
      <ChevronRight className={cn('h-5 w-5 shrink-0', hoverArrow)} aria-hidden="true" />
    </a>
  );
}

function SecondaryChannel({ channel }: { channel: ContactChannel }) {
  const iconType = hasContactIcon(channel.type) ? channel.type : null;
  const isEmail = channel.type === 'email';

  return (
    <a
      href={channel.href}
      className={cn(
        'group/channel flex min-h-[56px] items-center gap-3 px-5 py-4 md:min-h-[64px] md:px-6',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-inset',
        interactiveRow,
        hoverSurface,
      )}
      {...externalLinkProps(channel.href)}
    >
      <div
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue-light',
          'transition-colors duration-[220ms] ease-out motion-reduce:transition-none',
          '[@media(hover:hover)_and_(pointer:fine)]:group-hover/channel:bg-brand-green-light',
        )}
      >
        {iconType ? (
          <ContactIcon
            type={iconType}
            size={iconType === 'email' ? 22 : 24}
            alt={iconType === 'email' ? 'Email' : ''}
          />
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-graphite">{channel.title}</p>
        {isEmail ? (
          <p className="mt-0.5 break-all text-sm text-secondary-text">{channel.label}</p>
        ) : channel.description ? (
          <p className="mt-0.5 text-sm text-secondary-text">{channel.description}</p>
        ) : null}
      </div>
      <ChevronRight className={cn('h-4 w-4 shrink-0', hoverArrow)} aria-hidden="true" />
    </a>
  );
}

function ManagerPanel({ manager }: { manager: ManagerContact }) {
  return (
    <div className="flex flex-col gap-3 border-t border-border bg-warm-light/80 px-5 py-4 md:flex-row md:items-center md:justify-between md:gap-6 md:px-7 md:py-5">
      <div className="min-w-0">
        <a
          href={manager.phoneHref}
          className="flex min-h-[44px] min-w-0 flex-col justify-center"
        >
          <span className="text-sm font-semibold text-graphite">{manager.title}</span>
          <span className="mt-0.5 break-all text-base font-semibold tracking-tight text-petrol">
            {manager.phoneDisplay}
          </span>
        </a>
      </div>
      <div className="flex flex-wrap gap-2">
        <a
          href={manager.phoneHref}
          className={cn(
            'inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[12px] border border-border bg-white px-4 text-sm font-medium text-graphite',
            interactiveRow,
            '[@media(hover:hover)_and_(pointer:fine)]:hover:border-petrol/40 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-brand-green-light',
          )}
        >
          <Phone className="h-4 w-4 text-petrol" aria-hidden="true" />
          Позвонить
        </a>
        <a
          href={manager.maxUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[12px] border border-border bg-white px-4 text-sm font-medium text-graphite',
            interactiveRow,
            '[@media(hover:hover)_and_(pointer:fine)]:hover:border-petrol/40 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-brand-green-light',
          )}
        >
          <ContactIcon type="max" size={16} alt="" />
          MAX
        </a>
      </div>
    </div>
  );
}

export function ContactsSection() {
  const directChannels = getDirectContactPanelChannels();
  const manager = getManagerContact();

  const phone = directChannels.find((channel) => channel.type === 'phone');
  const secondary = SECONDARY_ORDER.map((type) =>
    directChannels.find((channel) => channel.type === type),
  ).filter((channel): channel is ContactChannel => Boolean(channel));

  const hasPanel = Boolean(phone || secondary.length > 0 || manager);

  return (
    <Section id="contacts" background="warm" className="scroll-mt-20">
      <Container>
        <SectionHeading
          title="Свяжитесь удобным способом"
          subtitle="Можно позвонить или написать напрямую в MAX"
          align="center"
        />

        {hasPanel ? (
          <div className="mx-auto max-w-5xl overflow-hidden rounded-[24px] border border-border bg-white shadow-sm">
            <div className="grid min-w-0 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.18fr)]">
              {phone ? (
                <div className="min-w-0 border-b border-border bg-cool-light/35 lg:border-b-0 lg:border-r">
                  <PrimaryPhone channel={phone} />
                </div>
              ) : null}

              {secondary.length > 0 ? (
                <div className="grid min-w-0 sm:grid-cols-2">
                  {secondary.map((channel, index) => (
                    <div
                      key={channel.id}
                      className={cn(
                        'min-w-0 border-border',
                        index !== secondary.length - 1 && 'max-sm:border-b',
                        index < 2 && 'sm:border-b',
                        index % 2 === 0 && 'sm:border-r',
                      )}
                    >
                      <SecondaryChannel channel={channel} />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {manager ? <ManagerPanel manager={manager} /> : null}
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
