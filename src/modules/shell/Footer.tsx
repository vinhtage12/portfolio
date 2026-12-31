import { Container } from '@components/Container';
import { getProfile } from '@modules/profile/queries';
import { getLocale } from 'next-intl/server';

export const Footer = async () => {
  const { name } = await getProfile(await getLocale());

  return (
    <footer className="py-7 text-sm">
      <Container>
        © {new Date().getFullYear()} {name}
      </Container>
    </footer>
  );
};
