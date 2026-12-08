import LegalPage from '../../LegalPage';
import { readLegal } from '../../legal-text';

export const metadata = {
  title: 'Terms of Service | RacePing',
  robots: { index: false, follow: true },
  alternates: { canonical: '/terms/' },
};

export default function TermsPage() {
  return <LegalPage lang="en" path="/terms" text={readLegal('terms-of-service.txt')} />;
}
