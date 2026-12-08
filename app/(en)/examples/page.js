import ExamplesContent from '../../examples-content';
import { metadata as overviewMetadata } from '../overview/page';

// Legacy URL kept for old links; it renders the overview and canonicalises to /overview/.
export const metadata = overviewMetadata;

export default function ExamplesPage() { return <ExamplesContent lang="en" />; }
