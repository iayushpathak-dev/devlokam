import Icon from "@/components/ui/Icon";
import RichText from "@/components/ui/RichText";
import ContactForm from "./ContactForm";

const H2 = ({ children, className = "mb-3" }) => (
  <h2 className={`font-display text-2xl font-semibold text-maroon ${className}`}>{children}</h2>
);

function TextBlock({ block }) {
  return (
    <section className="space-y-3">
      {block.heading && <H2>{block.heading}</H2>}
      {block.paragraphs.map((p, i) => (
        <p key={i}>
          <RichText value={p} />
        </p>
      ))}
    </section>
  );
}

function ListBlock({ block }) {
  return (
    <section>
      {block.heading && <H2>{block.heading}</H2>}
      <ul className="list-disc space-y-2 pl-6">
        {block.items.map((item, i) =>
          typeof item === "string" ? (
            <li key={i}>{item}</li>
          ) : (
            <li key={i}>
              <strong>{item.label}</strong> {item.text}
            </li>
          ),
        )}
      </ul>
    </section>
  );
}

function CardsBlock({ block }) {
  return (
    <section>
      {block.heading && <H2>{block.heading}</H2>}
      <div className="grid gap-6 md:grid-cols-3">
        {block.items.map((card) => (
          <div key={card.title} className="rounded-lg border border-border bg-card p-6">
            <h3 className="mb-2 font-display text-lg font-semibold text-maroon">{card.title}</h3>
            <p className="text-sm">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function GroupsBlock({ block }) {
  return (
    <section>
      {block.heading && <H2 className="mb-4">{block.heading}</H2>}
      <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
        {block.items.map((g) => (
          <li key={g.name} className="flex flex-col justify-between gap-2 bg-card p-5 md:flex-row md:items-center">
            <div>
              <div className="font-display text-lg text-maroon">{g.name}</div>
              <div className="text-sm text-muted-foreground">{g.role}</div>
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-gold">{g.region}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ContactInfoBlock({ block }) {
  return (
    <section className="grid gap-6 md:grid-cols-3">
      {block.items.map((item) => (
        <div key={item.title} className="rounded-lg border border-border bg-card p-6">
          <Icon name={item.icon} className="mb-3 h-6 w-6 text-gold" />
          <h3 className="mb-1 font-display text-lg font-semibold text-maroon">{item.title}</h3>
          {item.href ? (
            <a href={item.href} className="text-sm text-foreground hover:text-maroon">
              {item.value}
            </a>
          ) : (
            <p className="text-sm">{item.value}</p>
          )}
        </div>
      ))}
    </section>
  );
}

function ContactFormBlock({ block }) {
  return (
    <section>
      {block.heading && <H2>{block.heading}</H2>}
      <ContactForm config={block} />
    </section>
  );
}

function NoteBlock({ block }) {
  return <p className="text-sm text-muted-foreground">{block.text}</p>;
}

const BLOCKS = {
  text: TextBlock,
  list: ListBlock,
  cards: CardsBlock,
  groups: GroupsBlock,
  contactInfo: ContactInfoBlock,
  contactForm: ContactFormBlock,
  note: NoteBlock,
};

// Renders the "blocks" array of an info page JSON file.
export default function ContentBlocks({ blocks }) {
  return blocks.map((block, i) => {
    const Block = BLOCKS[block.type];
    return Block ? <Block key={i} block={block} /> : null;
  });
}
