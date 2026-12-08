import CommandsContent from '../../../commands-content';
import { pageMetadata } from '../../../page-metadata';

export const metadata = pageMetadata({
  lang: 'pl',
  path: '/commands/',
  title: 'Komendy bota na Discordzie | RacePing',
  description: 'Poznaj komendy RacePing do kalendarzy, harmonogramów wyścigów, wyników, klasyfikacji i przypomnień.',
});

export default function PolishCommandsPage() { return <CommandsContent lang="pl" />; }
