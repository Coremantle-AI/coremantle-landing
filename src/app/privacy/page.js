import PageShell from '@/components/layout/PageShell';
import { pageMetadata } from '@/config/metadata';
import { ROUTES } from '@/config/site';
import PrivacyNotice from '@/features/privacy/PrivacyNotice';

export const metadata = pageMetadata({
  title: 'Privacy Notice | Coremantle',
  description:
    'How Coremantle Private Limited collects, uses, stores, discloses, and protects personal data, under the DPDPA 2023 and the GDPR where relevant.',
  path: ROUTES.privacy,
});

export default function PrivacyPage() {
  return (
    <PageShell
      page="privacy"
      mainClassName="legal"
      footer={{
        tagline: 'Filling the data intelligence void for AI.',
        homeHref: `${ROUTES.home}#top`,
        privacyLink: true,
        contained: false,
      }}
    >
      <p className="legal-eyebrow">Legal</p>
      <h1>Privacy Notice</h1>
      <p className="legal-org">Coremantle Private Limited</p>
      <PrivacyNotice />
    </PageShell>
  );
}
