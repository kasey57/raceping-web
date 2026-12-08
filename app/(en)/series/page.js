import SeriesContent from '../../series-content';
import { pageMetadata } from '../../page-metadata';

export const metadata = pageMetadata({
  lang: 'en',
  path: '/series/',
  title: 'Supported Motorsport Series | RacePing',
  description: 'Explore 17 motorsport series supported by RacePing, including F1, F2, F3, WEC, ELMS, IMSA, MotoGP and NASCAR.',
});

export default function SeriesPage() { return <SeriesContent lang="en" />; }
