import CommandsContent from '../../commands-content';
import { pageMetadata } from '../../page-metadata';

export const metadata = pageMetadata({
  lang: 'en',
  path: '/commands/',
  title: 'Discord Bot Commands | RacePing',
  description: 'Browse RacePing slash commands for motorsport calendars, race schedules, results, standings and reminders.',
});

export default function CommandsPage() { return <CommandsContent lang="en" />; }
