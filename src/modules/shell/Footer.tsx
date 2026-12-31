import { Container } from '@components/Container';
import { LinkedinIcon } from '@components/icons';
import { getProfile } from '@modules/profile/queries';
import { Mail } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

export const Footer = async () => {
  const t = await getTranslations('footer');
  const { name, email, linkedinUrl } = await getProfile(await getLocale());
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-muted-foreground">
          © {year} {name}. {t('rights')}
        </p>

        <div className="flex items-center gap-4">
          <a
            href={`mailto:${email}`}
            aria-label={email}
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>

        <p className="text-xs text-muted-foreground">{t('builtWith')}</p>
      </Container>
    </footer>
  );
};
