import { Container } from '@components/Container';
import { ContentIcon } from '@components/icons';
import { getProfile } from '@modules/profile/queries';
import { IconTile } from '@ui/icon-tile';
import { getLocale, getTranslations } from 'next-intl/server';

export const KeyFigures = async () => {
  const t = await getTranslations('hero');
  const locale = await getLocale();
  const { keyFigures } = await getProfile(locale);
  const [main, ...others] = keyFigures;
  if (!main) {
    return null;
  }

  return (
    <section aria-label={t('keyFigures')} className="pt-14 sm:pt-18">
      <Container>
        <dl className="grid grid-cols-3 items-end gap-x-4 gap-y-7 lg:grid-cols-[2.3fr_1fr_1fr_1fr] lg:gap-8">
          <div className="col-span-full flex flex-col-reverse gap-1.5 lg:col-span-1">
            <dt className="text-lg text-muted-foreground lg:min-h-[2.8em]">
              {main.label[locale]}
            </dt>
            <dd className="font-extrabold text-figure text-primary tracking-tighter">
              {main.value}
            </dd>
          </div>
          {others.map(({ icon, value, label }) => {
            return (
              <div key={label.en} className="flex flex-col-reverse gap-1.5">
                <dt className="min-h-[2.8em] text-muted-foreground text-sm leading-snug sm:text-base">
                  {label[locale]}
                </dt>
                <dd className="grid gap-3 font-extrabold text-3xl tracking-tight sm:text-4xl">
                  <IconTile>
                    <ContentIcon name={icon} />
                  </IconTile>
                  {value}
                </dd>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
};
