import { getProfile } from '@modules/profile/queries';
import { getLocale } from 'next-intl/server';

import { FloatingMenu } from './FloatingMenu';

export const FloatingActions = async () => {
  const profile = await getProfile(await getLocale());

  return (
    <FloatingMenu
      email={profile.email}
      phone={profile.phone}
      linkedinUrl={profile.linkedinUrl}
    />
  );
};
