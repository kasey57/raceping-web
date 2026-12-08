import LegalPage from '../../../LegalPage';
import { readLegal } from '../../../legal-text';

export const metadata = {
  title: 'Warunki korzystania | RacePing',
  robots: { index: false, follow: true },
  alternates: { canonical: '/pl/terms/' },
};

export default function PolishTermsPage() {
  return <LegalPage lang="pl" path="/terms" text={readLegal('terms-of-service-pl.txt')} />;
}
