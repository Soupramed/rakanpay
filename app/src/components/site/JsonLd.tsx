/**
 * Menyisipkan data terstruktur schema.org.
 *
 * Ini satu-satunya `dangerouslySetInnerHTML` di kode ini, dan itu memang tak
 * terhindarkan: isi <script type="application/ld+json"> harus teks mentah.
 * Aman karena (1) datanya kita bangun sendiri di lib/seo.ts — bukan input user,
 * dan (2) `<` di-escape jadi `<` sehingga string apa pun di dalam data
 * tidak bisa menutup tag lebih awal (`</script>` breakout). Bandingkan
 * security.md A03: yang dilarang adalah HTML tak tersanitasi, bukan JSON.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
  );
}
