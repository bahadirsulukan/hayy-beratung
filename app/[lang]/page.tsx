import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Founder from "@/components/Founder";
import WhyUs from "@/components/WhyUs";
import SeminarBand from "@/components/SeminarBand";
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
      <Founder lang={lang} />
      <WhyUs lang={lang} />
      <SeminarBand lang={lang} />
      <Faq lang={lang} />
      <BookingCta lang={lang} />
    </>
  );
}
