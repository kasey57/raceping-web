import OverviewContent from '../../../examples-content';
import { pageMetadata } from '../../../page-metadata';

export const metadata = pageMetadata({
  lang: 'pl',
  path: '/overview/',
  title: 'Przegląd bota motorsportowego na Discordzie | RacePing',
  description: 'Zobacz przykłady odpowiedzi RacePing na Discordzie: kalendarze, harmonogramy weekendów, klasyfikacje i wyniki serii motorsportowych.',
});

export default function PolishOverviewPage() { return <OverviewContent lang="pl" />; }
