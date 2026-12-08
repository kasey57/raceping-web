import RootShell, { rootMetadata } from '../root-shell';

export const metadata = rootMetadata('en');

export default function EnglishLayout({ children }) {
  return <RootShell lang="en">{children}</RootShell>;
}
