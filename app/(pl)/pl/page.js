import HomeContent from '../../home-content';
import { pageMetadata } from '../../page-metadata';

export const metadata = pageMetadata({
  lang: 'pl',
  path: '/',
  title: 'Bot motorsportowy na Discorda | RacePing',
  description: 'Śledź 17 serii wyścigowych na Discordzie: F1, F2, F3, WEC, ELMS i IMSA. Sprawdzaj kalendarze, harmonogramy, wyniki, klasyfikacje i przypomnienia.',
});

export default function PolishHomePage() { return <HomeContent lang="pl" />; }
