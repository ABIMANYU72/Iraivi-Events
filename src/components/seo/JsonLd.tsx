type JsonLdProps = { data: Record<string, unknown> | Array<Record<string, unknown>> };

/** Serialises structured data. "<" is escaped so content can never close the script tag. */
export function serializeJsonLd(data: JsonLdProps["data"]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
