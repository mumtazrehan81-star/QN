interface JsonLdProps {
  /** One schema object, or several to emit in a single graph script. */
  schema: Record<string, unknown> | Record<string, unknown>[];
  id?: string;
}

/**
 * Renders Schema.org structured data.
 *
 * `<` is escaped so a value can never terminate the script tag early — the
 * standard mitigation for JSON-LD injection.
 */
export function JsonLd({ schema, id }: JsonLdProps) {
  const payload = JSON.stringify(schema).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      id={id}
      // eslint-disable-next-line react/no-danger -- required for JSON-LD
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  );
}
