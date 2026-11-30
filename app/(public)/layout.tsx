import ContactPopupTrigger from "@/components/contact/contact-popup-trigger";
import Footer from "@/components/layout/footer";
import PublicHeader from "@/components/layout/header";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>
      <PublicHeader />
      <div id="main-content" tabIndex={-1}>
        {children}
      </div>
      <ContactPopupTrigger />
      <Footer />
    </>
  );
}
