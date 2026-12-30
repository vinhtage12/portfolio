import { Container } from '@components/Container';
import { LinkedinIcon, MailIcon } from '@components/icons';
import { getTranslations } from 'next-intl/server';

interface IFooterProps {
  name: string;
  email: string;
  linkedinUrl: string;
}

export const Footer = async ({ name, email, linkedinUrl }: IFooterProps) => {
  const t = await getTranslations('footer');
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
            <MailIcon className="h-5 w-5" />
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
