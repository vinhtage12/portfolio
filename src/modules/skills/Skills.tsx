import { Container } from '@components/Container';
import { SectionHeading } from '@components/SectionHeading';
import { TechList } from '@components/Tech';
import { SectionId } from '@modules/shell/constants';
import {
  CodeXml,
  Database,
  FlaskConical,
  Layers,
  Palette,
  Server,
  Wrench
} from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { CategoryIcon, getSkillCategories } from './queries';
import { SkillCell } from './SkillCell';

import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface ICategoryLook {
  Icon: LucideIcon;
  className: string;
}

const PLAIN_CELL =
  'sm:col-span-6 lg:col-span-4 [--cell:var(--muted)] dark:[--cell:var(--card)]';

const CATEGORY_LOOKS: Record<CategoryIcon, ICategoryLook> = {
  [CategoryIcon.Code]: {
    Icon: CodeXml,
    className:
      'text-(--cell-foreground) lg:col-span-5 [--cell-foreground:var(--stage-foreground)] [--cell:var(--stage)]'
  },
  [CategoryIcon.Server]: {
    Icon: Server,
    className: 'lg:col-span-7 [--cell:var(--mint)]'
  },
  [CategoryIcon.Palette]: {
    Icon: Palette,
    className: 'sm:col-span-6 lg:col-span-4 [--cell:var(--sun)]'
  },
  [CategoryIcon.Database]: { Icon: Database, className: PLAIN_CELL },
  [CategoryIcon.Flask]: { Icon: FlaskConical, className: PLAIN_CELL },
  [CategoryIcon.Wrench]: { Icon: Wrench, className: PLAIN_CELL }
};

interface ISkillsProps {
  /** More cells for the end of the grid. */
  children: ReactNode;
}

export const Skills = async ({ children }: ISkillsProps) => {
  const t = await getTranslations('skills');
  const categories = await getSkillCategories(await getLocale());

  return (
    <section id={SectionId.Skills} className="py-16 md:py-20 lg:py-26">
      <Container>
        <SectionHeading icon={<Layers />} title={t('title')} />
        <div className="grid grid-cols-12 gap-4">
          {categories.map(({ id, icon, title, description, skills }) => {
            const { Icon, className } = CATEGORY_LOOKS[icon];
            const isCore = icon === CategoryIcon.Code;
            return (
              <SkillCell
                key={id}
                icon={<Icon aria-hidden="true" />}
                className={className}
              >
                <h3 className="pr-14 font-bold text-xl tracking-tight">
                  {title}
                </h3>
                <p>{description}</p>
                <div className="mt-auto">
                  <TechList
                    technologies={skills}
                    tone="page"
                    size={isCore ? 'lg' : 'md'}
                  />
                </div>
              </SkillCell>
            );
          })}
          {children}
        </div>
      </Container>
    </section>
  );
};
