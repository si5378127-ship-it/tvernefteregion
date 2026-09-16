'use client';

import { useId, useRef, useState } from 'react';
import { Button, ButtonLink, Input } from '@/components/ui';
import { getCompanyMaxHref } from '@/config/cta';
import { YM_GOALS, reachGoal } from '@/lib/yandex-metrika';
import { cn } from '@/lib/utils';

type WizardStep = 1 | 2 | 3 | 4;

type FuelType = 'summer' | 'interseason' | 'winter' | 'unknown';

const FUEL_OPTIONS: { value: FuelType; label: string; messageLabel: string }[] = [
  { value: 'summer', label: 'Летнее', messageLabel: 'летнее' },
  { value: 'interseason', label: 'Межсезонное', messageLabel: 'межсезонное' },
  { value: 'winter', label: 'Зимнее', messageLabel: 'зимнее' },
  {
    value: 'unknown',
    label: 'Не знаю — нужна консультация',
    messageLabel: 'Не знаю — нужна консультация',
  },
];

const ERRORS = {
  location: 'Укажите населённый пункт или район.',
  volumeEmpty: 'Укажите объём топлива в литрах.',
  volumeNotNumber: 'Введите объём цифрами.',
  fuel: 'Выберите вид топлива или вариант «Не знаю».',
} as const;

function extractVolumeDigits(value: string): string {
  return value.replace(/\D/g, '');
}

function formatVolumeLiters(digits: string): string {
  const amount = Number(digits);
  if (!Number.isFinite(amount)) return `${digits} л`;
  return `${amount.toLocaleString('ru-RU')} л`;
}

function buildInquiryMessage(location: string, volumeDigits: string, fuelType: FuelType): string {
  const fuel = FUEL_OPTIONS.find((option) => option.value === fuelType);
  return [
    'Здравствуйте! Нужен расчёт поставки дизельного топлива.',
    '',
    `Населённый пункт: ${location.trim()}`,
    `Объём: ${formatVolumeLiters(volumeDigits)}`,
    `Вид топлива: ${fuel?.messageLabel ?? fuelType}`,
    '',
    'Прошу рассчитать стоимость поставки.',
  ].join('\n');
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function DeliveryCalculator() {
  const maxHref = getCompanyMaxHref();
  const locationId = useId();
  const volumeId = useId();
  const fuelGroupId = useId();

  const [currentStep, setCurrentStep] = useState<WizardStep>(1);
  const [location, setLocation] = useState('');
  const [volume, setVolume] = useState('');
  const [fuelType, setFuelType] = useState<FuelType | ''>('');
  const [locationError, setLocationError] = useState<string>();
  const [volumeError, setVolumeError] = useState<string>();
  const [fuelError, setFuelError] = useState<string>();
  const [copied, setCopied] = useState(false);

  const trackedGoalsRef = useRef({
    start: false,
    location: false,
    volume: false,
    fuel: false,
    complete: false,
  });

  const volumeDigits = extractVolumeDigits(volume);
  const inquiryMessage =
    fuelType && volumeDigits
      ? buildInquiryMessage(location, volumeDigits, fuelType)
      : '';

  function trackOnce(
    key: keyof typeof trackedGoalsRef.current,
    goal: (typeof YM_GOALS)[keyof typeof YM_GOALS],
  ) {
    if (trackedGoalsRef.current[key]) return;
    trackedGoalsRef.current[key] = true;
    reachGoal(goal);
  }

  function goToStep(step: WizardStep) {
    setCurrentStep(step);
    if (step === 4) {
      trackOnce('complete', YM_GOALS.calculatorComplete);
    }
  }

  function handleLocationChange(value: string) {
    setLocation(value);
    if (locationError) setLocationError(undefined);
  }

  function handleVolumeChange(value: string) {
    if (value === '') {
      setVolume('');
      if (volumeError) setVolumeError(undefined);
      return;
    }

    if (/^\d[\d\s]*$/.test(value)) {
      setVolume(value);
      if (volumeError) setVolumeError(undefined);
      return;
    }

    setVolumeError(ERRORS.volumeNotNumber);
  }

  function handleFuelSelect(value: FuelType) {
    setFuelType(value);
    if (fuelError) setFuelError(undefined);
  }

  function validateLocation(): boolean {
    if (location.trim().length === 0) {
      setLocationError(ERRORS.location);
      return false;
    }
    setLocationError(undefined);
    return true;
  }

  function validateVolume(): boolean {
    const raw = volume.trim();
    if (raw.length === 0) {
      setVolumeError(ERRORS.volumeEmpty);
      return false;
    }
    if (!/^\d[\d\s]*$/.test(raw) || extractVolumeDigits(raw).length === 0) {
      setVolumeError(ERRORS.volumeNotNumber);
      return false;
    }
    setVolumeError(undefined);
    return true;
  }

  function validateFuel(): boolean {
    if (!fuelType) {
      setFuelError(ERRORS.fuel);
      return false;
    }
    setFuelError(undefined);
    return true;
  }

  function handleNextFromLocation() {
    if (!validateLocation()) return;
    trackOnce('start', YM_GOALS.calculatorStart);
    trackOnce('location', YM_GOALS.calculatorLocationComplete);
    goToStep(2);
  }

  function handleNextFromVolume() {
    if (!validateVolume()) return;
    trackOnce('volume', YM_GOALS.calculatorVolumeComplete);
    goToStep(3);
  }

  function handleNextFromFuel() {
    if (!validateFuel()) return;
    trackOnce('fuel', YM_GOALS.calculatorFuelComplete);
    goToStep(4);
  }

  function handleBack() {
    if (currentStep === 1) return;
    setLocationError(undefined);
    setVolumeError(undefined);
    setFuelError(undefined);
    goToStep((currentStep - 1) as WizardStep);
  }

  async function handleCopy() {
    if (!inquiryMessage) return;
    const ok = await copyText(inquiryMessage);
    setCopied(ok);
  }

  function handleEditParameters() {
    setCopied(false);
    goToStep(1);
  }

  function handleMessengerClick() {
    reachGoal(YM_GOALS.calculatorMessengerClick);
  }

  return (
    <div className="rounded-[24px] border border-border bg-white p-5 md:p-8 shadow-sm">
      {currentStep <= 3 && (
        <p className="mb-1 text-sm text-warm-gray-500">Шаг {currentStep} из 3</p>
      )}

      {currentStep === 1 && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleNextFromLocation();
          }}
          noValidate
        >
          <h3 className="mb-4 text-lg font-semibold text-graphite md:text-xl">
            Куда нужна доставка?
          </h3>
          <Input
            id={locationId}
            name="location"
            label="Населённый пункт или район"
            placeholder="Например, Ржев"
            value={location}
            error={locationError}
            required
            autoComplete="address-level2"
            onChange={(event) => handleLocationChange(event.target.value)}
          />
          <div className="mt-6">
            <Button type="submit" variant="green" size="lg" fullWidth className="sm:w-auto sm:min-w-[160px]">
              Далее
            </Button>
          </div>
        </form>
      )}

      {currentStep === 2 && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleNextFromVolume();
          }}
          noValidate
        >
          <h3 className="mb-4 text-lg font-semibold text-graphite md:text-xl">
            Какой объём топлива нужен?
          </h3>
          <Input
            id={volumeId}
            name="volume"
            label="Объём в литрах"
            placeholder="Например, 10000"
            inputMode="numeric"
            autoComplete="off"
            value={volume}
            error={volumeError}
            required
            onChange={(event) => handleVolumeChange(event.target.value)}
          />
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
            <Button type="button" variant="outline" size="lg" fullWidth className="sm:w-auto sm:min-w-[140px]" onClick={handleBack}>
              Назад
            </Button>
            <Button type="submit" variant="green" size="lg" fullWidth className="sm:w-auto sm:min-w-[160px]">
              Далее
            </Button>
          </div>
        </form>
      )}

      {currentStep === 3 && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleNextFromFuel();
          }}
          noValidate
        >
          <h3 id={fuelGroupId} className="mb-4 text-lg font-semibold text-graphite md:text-xl">
            Какой вид топлива нужен?
          </h3>
          <div
            role="radiogroup"
            aria-labelledby={fuelGroupId}
            aria-required="true"
            className="flex flex-col gap-2"
            onKeyDown={(event) => {
              if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
              event.preventDefault();
              const currentIndex = FUEL_OPTIONS.findIndex((option) => option.value === fuelType);
              const delta = event.key === 'ArrowDown' ? 1 : -1;
              const nextIndex =
                currentIndex < 0
                  ? 0
                  : (currentIndex + delta + FUEL_OPTIONS.length) % FUEL_OPTIONS.length;
              const next = FUEL_OPTIONS[nextIndex];
              handleFuelSelect(next.value);
              const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]');
              buttons[nextIndex]?.focus();
            }}
          >
            {FUEL_OPTIONS.map((option) => {
              const selected = fuelType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected || (!fuelType && option.value === FUEL_OPTIONS[0].value) ? 0 : -1}
                  onClick={() => handleFuelSelect(option.value)}
                  className={cn(
                    'min-h-[44px] w-full rounded-[14px] border px-4 py-3 text-left text-sm md:text-base font-medium leading-snug break-words transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2',
                    selected
                      ? 'border-brand-green bg-brand-green-light text-deep-navy'
                      : 'border-border bg-white text-graphite hover:border-brand-green/60 hover:bg-warm-light/80',
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {fuelError && (
            <p className="mt-2 text-xs text-red-600" role="alert">
              {fuelError}
            </p>
          )}
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
            <Button type="button" variant="outline" size="lg" fullWidth className="sm:w-auto sm:min-w-[140px]" onClick={handleBack}>
              Назад
            </Button>
            <Button type="submit" variant="green" size="lg" fullWidth className="sm:w-auto sm:min-w-[160px]">
              Далее
            </Button>
          </div>
        </form>
      )}

      {currentStep === 4 && fuelType && (
        <div>
          <h3 className="mb-4 text-lg font-semibold text-graphite md:text-xl">Ваш запрос готов</h3>
          <dl className="space-y-3 text-sm md:text-base">
            <div>
              <dt className="text-warm-gray-500">Населённый пункт:</dt>
              <dd className="mt-0.5 font-medium text-graphite break-words">{location.trim()}</dd>
            </div>
            <div>
              <dt className="text-warm-gray-500">Объём:</dt>
              <dd className="mt-0.5 font-medium text-graphite">{formatVolumeLiters(volumeDigits)}</dd>
            </div>
            <div>
              <dt className="text-warm-gray-500">Вид топлива:</dt>
              <dd className="mt-0.5 font-medium text-graphite break-words">
                {FUEL_OPTIONS.find((option) => option.value === fuelType)?.label}
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-graphite md:text-base">
              1. Скопируйте параметры заявки
            </h4>
            <div className="mt-3 rounded-[16px] border border-border bg-warm-light/70 p-4">
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-graphite">
                {inquiryMessage}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="lg"
              fullWidth
              className="mt-3"
              onClick={handleCopy}
            >
              Скопировать параметры
            </Button>
            {copied && (
              <p className="mt-2 text-sm font-medium text-brand-green" role="status" aria-live="polite">
                ✓ Параметры скопированы
              </p>
            )}
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-graphite md:text-base">
              2. Отправьте их менеджеру
            </h4>
            <ButtonLink
              href={maxHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="green"
              size="lg"
              fullWidth
              className="mt-3"
              onClick={handleMessengerClick}
            >
              Написать менеджеру в MAX
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={handleEditParameters}
            className="mt-4 min-h-[44px] w-full text-sm text-petrol underline underline-offset-4 decoration-petrol/30 hover:decoration-petrol transition-colors"
          >
            Изменить параметры
          </button>
        </div>
      )}
    </div>
  );
}
