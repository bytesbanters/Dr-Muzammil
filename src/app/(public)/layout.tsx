import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getContent, getSiteSettings } from "@/lib/content";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [contactInfo, socialLinks, siteSettings] = await Promise.all([
    getContent("contactInfo"),
    getContent("socialLinks"),
    getSiteSettings(),
  ]);

  return (
    <>
      <Navbar siteName={siteSettings.siteName} navLinks={siteSettings.navLinks} />
      <main className="flex-1">{children}</main>
      <Footer
        contactInfo={contactInfo}
        socialLinks={socialLinks}
        siteName={siteSettings.siteName}
        siteTagline={siteSettings.siteTagline}
        navLinks={siteSettings.navLinks}
      />
    </>
  );
}
