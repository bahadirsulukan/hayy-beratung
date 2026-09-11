import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import BookingCta from "@/components/BookingCta";
import { getLang } from "@/lib/i18n/params";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);

  return (
    <>
      <Hero lang={lang} />
      <TrustBar lang={lang} />
      <Services lang={lang} />
      <Process lang={lang} />
      <Team lang={lang} />
      <Testimonials lang={lang} />
      <Pricing lang={lang} />
      <Faq lang={lang} />
      <BookingCta lang={lang} />
    </>
  );
}
