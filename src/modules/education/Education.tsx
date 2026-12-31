import { SectionId } from '@modules/shell/constants';
import { SkillCell } from '@modules/skills/SkillCell';
import { GraduationCap, Languages } from 'lucide-react';
import { getLocale } from 'next-intl/server';

import { getEducation } from './queries';

/** A cell of the skills grid. */
export const Education = async () => {
  const entries = await getEducation(await getLocale());

  return (
    <SkillCell
      id={SectionId.Education}
      icon={<GraduationCap aria-hidden="true" />}
      className="scroll-mt-[40vh] justify-center [--cell:var(--mint)] lg:col-span-8"
    >
      {entries.map(entry => {
        return (
          <div key={entry.id}>
            <h3 className="pr-14 font-bold text-xl tracking-tight">
              {entry.name ?? entry.institution}
            </h3>
            <p>{entry.degree}</p>
            <p>
              {entry.startYear} - {entry.endYear}
            </p>
            {entry.note && (
              <p className="mt-2 flex items-center gap-2 font-semibold">
                <Languages aria-hidden="true" className="size-4.5 shrink-0" />
                {entry.note}
              </p>
            )}
          </div>
        );
      })}
    </SkillCell>
  );
};
