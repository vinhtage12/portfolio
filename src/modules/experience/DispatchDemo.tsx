'use client';

import { useState } from 'react';
import { cn } from '@lib/cn';
import { Button } from '@ui/button';
import { useTranslations } from 'next-intl';

const DAY_START = 8;
const DAY_HOURS = 10;
const SCALE = ['08:00', '13:00', '18:00'];

interface ITripBlock {
  start: number;
  end: number;
  /** Empty for a gap between trips. */
  route?: string;
}

interface ITruck {
  id: 'truck1' | 'truck2' | 'truck3';
  route: string;
  blocks: ITripBlock[];
}

/** Made-up data. `start` and `end` are hours of the day. */
const TRUCKS: ITruck[] = [
  {
    id: 'truck1',
    route: 'A → B → C',
    blocks: [
      { start: 8.5, end: 13, route: 'A → B' },
      { start: 13, end: 13.75 },
      { start: 13.75, end: 17, route: 'B → C' }
    ]
  },
  {
    id: 'truck2',
    route: 'D → E',
    blocks: [{ start: 9, end: 16.5, route: 'D → E' }]
  },
  {
    id: 'truck3',
    route: 'F → A',
    blocks: [
      { start: 8, end: 11 },
      { start: 11, end: 15.5, route: 'F → A' }
    ]
  }
];
/** A shorter gap has no room for its label. */
const MIN_LABELLED_HOURS = 1.5;

const toPercent = (hours: number): string => {
  return `${(hours / DAY_HOURS) * 100}%`;
};

export const DispatchDemo = () => {
  const t = useTranslations('dispatchDemo');
  const [selected, setSelected] = useState(TRUCKS[0]);

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-xl bg-stage p-3.5 text-stage-foreground [--ring:var(--stage-foreground)] sm:p-5">
      <div className="flex flex-wrap justify-between gap-x-3 gap-y-1.5">
        <strong>{t('title')}</strong>
        <span className="text-sm">{t('note')}</span>
      </div>
      <div
        aria-hidden="true"
        className="ml-17 flex justify-between pr-2.5 font-mono text-xs sm:ml-21"
      >
        {SCALE.map(time => {
          return <span key={time}>{time}</span>;
        })}
      </div>
      {TRUCKS.map(truck => {
        const isSelected = truck.id === selected?.id;
        return (
          <Button
            key={truck.id}
            variant="stage"
            aria-pressed={isSelected}
            onClick={() => {
              setSelected(truck);
            }}
            className={cn(
              'grid min-h-14 grid-cols-[3.625rem_minmax(0,1fr)] gap-0 rounded-lg px-2.5 py-1.5 text-left sm:grid-cols-[4.5rem_minmax(0,1fr)]',
              isSelected && 'border-accent ring-1 ring-accent ring-inset'
            )}
          >
            <span>{t(`${truck.id}.name`)}</span>
            <span className="relative h-8.5 rounded-md bg-black/20">
              {truck.blocks.map(({ start, end, route }) => {
                return (
                  <span
                    key={start}
                    className={cn(
                      'absolute inset-y-0 flex items-center overflow-hidden rounded-md text-xs',
                      route
                        ? 'bg-bar px-2 text-bar-foreground'
                        : 'justify-center border border-accent border-dashed'
                    )}
                    style={{
                      left: toPercent(start - DAY_START),
                      width: toPercent(end - start)
                    }}
                  >
                    <span className="truncate">
                      {route ??
                        (end - start >= MIN_LABELLED_HOURS && t('idle'))}
                    </span>
                  </span>
                );
              })}
            </span>
          </Button>
        );
      })}
      {selected && (
        <div
          aria-live="polite"
          className="mt-auto grid gap-0.5 rounded-lg bg-black/20 px-4 py-3.5 text-sm"
        >
          <strong>{selected.route}</strong>
          <span>{t(`${selected.id}.detail`)}</span>
        </div>
      )}
    </div>
  );
};
