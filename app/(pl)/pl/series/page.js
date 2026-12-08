import SeriesContent from '../../../series-content';
import { pageMetadata } from '../../../page-metadata';

export const metadata = pageMetadata({
  lang: 'pl',
  path: '/series/',
  title: 'Obsługiwane serie wyścigowe | RacePing',
  description: 'Poznaj 17 serii wyścigowych obsługiwanych przez RacePing, w tym F1, F2, F3, WEC, ELMS, IMSA, MotoGP i NASCAR.',
});

export default function PolishSeriesPage() { return <SeriesContent lang="pl" />; }
