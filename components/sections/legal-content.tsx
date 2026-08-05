import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import type { LegalSection } from '@/constants/legal';

/**
 * Shared renderer for the Privacy Policy and Terms pages: a sticky table of
 * contents beside numbered, deep-linkable sections.
 */
export function LegalContent({ sections }: { sections: LegalSection[] }) {
  return (
    <section className="section-y" aria-label="Document contents">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* --------------------------- Table of contents -------------------------- */}
          <nav aria-label="On this page" className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
                On this page
              </p>

              <ol className="mt-5 flex flex-col gap-1 border-l border-border">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-all duration-200 hover:border-primary hover:pl-5 hover:text-primary"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          {/* ------------------------------- Sections ------------------------------- */}
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-12">
              {sections.map((section) => (
                <Reveal key={section.id} amount={0.1}>
                  <section id={section.id} className="scroll-mt-28">
                    <h2 className="text-xl font-bold sm:text-2xl">{section.title}</h2>

                    {section.paragraphs?.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 40)}
                        className="mt-4 text-[0.975rem] leading-relaxed text-muted-foreground"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.list ? (
                      <ul className="mt-5 flex flex-col gap-3">
                        {section.list.map((item) => (
                          <li key={item.slice(0, 40)} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 rotate-45 bg-accent"
                            />
                            <span className="text-[0.975rem] leading-relaxed text-muted-foreground">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
