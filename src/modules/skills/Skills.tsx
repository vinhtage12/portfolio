import { Container } from '@components/Container';
import { Reveal } from '@components/Reveal';
import { SectionHeading } from '@components/SectionHeading';
import { TechBadge } from '@components/TechBadge';
import { CategoryIcon, type ISkillCategory } from '@modules/content';
import { Card } from '@ui/card';
import { Code2, Database, Palette, Server, Wrench } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { SkillsChart } from './SkillsChart';

const CATEGORY_ICONS: Record<CategoryIcon, typeof Code2> = {
  [CategoryIcon.Code]: Code2,
  [CategoryIcon.Database]: Database,
  [CategoryIcon.Palette]: Palette,
  [CategoryIcon.Server]: Server,
  [CategoryIcon.Wrench]: Wrench
};

interface ISkillsProps {
  categories: ISkillCategory[];
}

export const Skills = async ({ categories }: ISkillsProps) => {
  const t = await getTranslations('skills');
  const locale = await getLocale();

  return (
    <section id="skills" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />

        <div className="mt-10 flex flex-col gap-6">
          {categories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.icon];

            return (
              <Reveal key={category.id} delay={index * 0.06}>
                <Card>
                  <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">
                            {category.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {category.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {category.skills.map(skill => {
                          return (
                            <TechBadge
                              key={skill.name}
                              name={skill.name}
                              icon={skill.icon}
                              title={skill.context[locale]}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <SkillsChart skills={category.skills} />
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
