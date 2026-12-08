import RootShell, { rootMetadata } from '../root-shell';

export const metadata = rootMetadata('pl');

export default function PolishLayout({ children }) {
  return <RootShell lang="pl">{children}</RootShell>;
}
