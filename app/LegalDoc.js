// Renderer for the plain-text legal documents in content/.
// Input format: title line, optional "Effective Date:" line, intro paragraphs,
// numbered section headings ("1. NAME"), "- " bullets and blank-line separated paragraphs.
// The text itself is never rewritten; uppercase headings are only displayed in sentence case.

const HEADING = /^(\d+)\.\s+(\p{Lu}.*)$/u;
const META = /^(Effective Date|Data wejścia w życie|Last updated|Ostatnia aktualizacja)\b/i;
const LINK = /(https?:\/\/[^\s,;)]+[^\s,;).]|[\w.+-]+@[\w-]+\.[\w.-]+\w)/g;

// "PRIVACY POLICY FOR RACEPING" -> "Privacy policy for RacePing"
function toSentenceCase(text) {
  const lower = text.toLocaleLowerCase('pl-PL');
  return (lower.charAt(0).toLocaleUpperCase('pl-PL') + lower.slice(1))
    .replace(/racepinga?/g, (word) => word.replace('raceping', 'RacePing'))
    .replace(/\bdiscord/g, 'Discord');
}

function renderInline(text) {
  return text.split(LINK).map((part, index) => {
    if (index % 2 === 0) return part;
    const href = part.includes('@') && !part.startsWith('http') ? `mailto:${part}` : part;
    return (
      <a key={index} href={href} className="break-words text-red-300 underline decoration-red-300/40 underline-offset-2 hover:text-red-200 hover:decoration-red-200">
        {part}
      </a>
    );
  });
}

// Split the document into title, meta line, intro blocks and numbered sections.
export function parseLegal(text) {
  const doc = { title: '', meta: '', intro: [], sections: [] };
  let target = doc.intro;
  let bullets = null;

  for (const raw of String(text ?? '').split(/\r?\n/)) {
    const line = raw.trim();
    if (line === '') {
      bullets = null;
      continue;
    }
    if (line.startsWith('- ')) {
      if (!bullets) {
        bullets = { type: 'list', items: [] };
        target.push(bullets);
      }
      bullets.items.push(line.slice(2));
      continue;
    }
    bullets = null;
    const heading = line.match(HEADING);
    if (!doc.title) doc.title = toSentenceCase(line);
    else if (!doc.meta && doc.sections.length === 0 && META.test(line)) doc.meta = line;
    else if (heading) {
      const section = { id: `section-${heading[1]}`, number: heading[1], title: toSentenceCase(heading[2]), blocks: [] };
      doc.sections.push(section);
      target = section.blocks;
    } else target.push({ type: 'p', text: line });
  }
  return doc;
}

function Blocks({ blocks }) {
  return blocks.map((block, index) => (block.type === 'list' ? (
    <ul key={index} className="list-disc space-y-2 pl-5 marker:text-red-400">
      {block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}
    </ul>
  ) : (
    <p key={index}>{renderInline(block.text)}</p>
  )));
}

export function LegalDoc({ text, tocLabel = 'On this page' }) {
  const doc = parseLegal(text);

  return (
    <>
      <header className="max-w-3xl">
        <h1 className="hero-in font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">{doc.title}</h1>
        {doc.meta && <p className="hero-in mt-4 font-mono text-sm text-red-400" style={{ '--d': '90ms' }}>{doc.meta}</p>}
        {doc.intro.length > 0 && (
          <div className="hero-in mt-6 max-w-[38rem] space-y-4 text-lg leading-relaxed text-zinc-400" style={{ '--d': '150ms' }}>
            <Blocks blocks={doc.intro} />
          </div>
        )}
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[14rem_1fr]">
        {doc.sections.length > 1 && (
          <nav aria-label={tocLabel} className="hidden lg:block">
            <div className="sticky top-28">
              <p className="mb-3 text-sm font-semibold text-zinc-100">{tocLabel}</p>
              <ol className="space-y-1 border-l border-white/10 text-sm">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="-ml-px flex gap-2 border-l border-transparent py-1 pl-4 text-zinc-400 transition hover:border-red-400 hover:text-white">
                      <span className="font-mono text-xs leading-5 text-red-400">{section.number.padStart(2, '0')}</span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}

        <div className="min-w-0 border-t border-white/10">
          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-white/10 py-8">
              <h2 className="flex items-baseline gap-3 font-display text-xl font-bold text-zinc-100 sm:text-2xl">
                <span className="font-mono text-sm font-medium text-red-400">{section.number.padStart(2, '0')}</span>
                {section.title}
              </h2>
              <div className="mt-4 max-w-[38rem] space-y-4 leading-relaxed text-zinc-300">
                <Blocks blocks={section.blocks} />
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
