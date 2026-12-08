import LegalPage from '../../../LegalPage';
import { readLegal } from '../../../legal-text';

export const metadata = {
  title: 'Polityka prywatności | RacePing',
  robots: { index: false, follow: true },
  alternates: { canonical: '/pl/privacy/' },
};

export default function PolishPrivacyPage() {
  return <LegalPage lang="pl" path="/privacy" text={readLegal('privacy-policy-pl.txt')} />;
}
