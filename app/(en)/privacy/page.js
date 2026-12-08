import LegalPage from '../../LegalPage';
import { readLegal } from '../../legal-text';

export const metadata = {
  title: 'Privacy Policy | RacePing',
  robots: { index: false, follow: true },
  alternates: { canonical: '/privacy/' },
};

export default function PrivacyPage() {
  return <LegalPage lang="en" path="/privacy" text={readLegal('privacy-policy.txt')} />;
}
