import { getLocalBusinessJsonLd } from "@/lib/json-ld";

export default function JsonLd() {
  const schema = getLocalBusinessJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
