import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Analytics } from "@/components/site/Analytics";
import { JsonLd } from "@/components/site/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { getSettings } from "@/lib/queries/settings";

/**
 * Kerangka situs publik: nav + konten + footer.
 * Analytics & JSON-LD sengaja di sini (bukan root layout) supaya TIDAK ikut
 * termuat di /admin — GA tak perlu melacak admin, dan script inline gtag akan
 * melanggar CSP ketat berbasis nonce yang dipakai /admin (lib/security/csp.ts).
 */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <>
      <Navbar />
      <main id="konten">{children}</main>
      <Footer />
      <JsonLd
        data={[
          organizationJsonLd({ email: settings.email, address: settings.address }),
          websiteJsonLd(),
        ]}
      />
      <Analytics />
    </>
  );
}
