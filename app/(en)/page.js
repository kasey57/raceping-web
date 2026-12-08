import HomeContent from '../home-content';
import { pageMetadata } from '../page-metadata';

export const metadata = pageMetadata({
  lang: 'en',
  path: '/',
  title: 'Motorsport Discord Bot for Schedules & Results | RacePing',
  description: 'Follow 17 motorsport series on Discord, including F1, F2, F3, WEC, ELMS and IMSA. Get race calendars, session schedules, results, standings and reminders.',
});

export default function HomePage() { return <HomeContent lang="en" />; }
