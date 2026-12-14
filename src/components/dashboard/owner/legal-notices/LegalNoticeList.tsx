import { SectionLabel } from '../../ui/SectionLabel';

type TLegalNoticeListProps = {
  items: { title: string; text: string; source: string }[];
};

// Catálogo de avisos legales con su fuente.
export const LegalNoticeList = ({ items }: TLegalNoticeListProps) => (
  <ul>
    {items.map((item) => (
      <li key={item.title} className="border-b border-border px-5 py-5 last:border-0">
        <p className="text-sm font-semibold text-ink lg:text-base">{item.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink/80 lg:text-sm">{item.text}</p>
        <p className="mt-2.5"><SectionLabel>{item.source}</SectionLabel></p>
      </li>
    ))}
  </ul>
);
