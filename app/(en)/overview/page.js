import ExamplesContent from '../../examples-content';
import { pageMetadata } from '../../page-metadata';

export const metadata = pageMetadata({
  lang: 'en',
  path: '/overview/',
  title: 'Discord Motorsport Bot Overview | RacePing',
  description: 'Explore visual examples of RacePing Discord replies for calendars, schedules, standings and results across motorsport series.',
});

export default function OverviewPage() { return <ExamplesContent lang="en" />; }
