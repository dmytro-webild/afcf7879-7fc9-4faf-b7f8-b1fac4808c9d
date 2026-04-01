"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { Zap, Shield, Star, Globe } from "lucide-react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="mediumLargeSizeLargeTitles"
        background="floatingGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",          id: "hero"},
        {
          name: "Chi Siamo",          id: "about"},
        {
          name: "Servizi",          id: "features"},
        {
          name: "Contatti",          id: "contact"},
      ]}
      brandName="Elegantia Romana"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars"}}
      title="Trasforma il tuo stile con l'eleganza su misura di Roma"
      description="L'eccellenza dell'alta sartoria artigianale italiana, nel cuore di Roma. Creiamo capi su misura che celebrano l'eleganza senza tempo."
      buttons={[
        {
          text: "Prenota la tua consulenza",          href: "#contact"},
        {
          text: "IT / EN / RU",          onClick: () => alert("Language switcher active")},
      ]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/beautiful-stylish-groom-s-cufflinks-shirt_8353-645.jpg?_wi=1", imageAlt: "Sartoria artigianale di lusso a Roma" },
        { imageSrc: "http://img.b2bpic.net/free-photo/sewing-thread-red-needles_169016-5006.jpg?_wi=1", imageAlt: "Dettaglio lavorazione sartoriale" }
      ]}
      className="py-20"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Un'eredità di artigianalità"
      description="Ogni capo Elegantia Romana racconta una storia di dedizione, pazienza e precisione assoluta. Dalle asole ribattute a mano alle rifiniture manuali, la nostra missione è elevare l'arte sartoriale a forma d'arte contemporanea."
      metrics={[
        {
          value: "100%",          title: "Artigianalità Italiana"},
        {
          value: "20",          title: "Tempi di Realizzazione"},
        {
          value: "Esclusivo",          title: "Esperienza Su Misura"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/sewing-thread-red-needles_169016-5006.jpg?_wi=1"
      imageAlt="Dettaglio lavorazione sartoriale"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Camiceria su misura",          description: "Risparmia tempo prezioso con il nostro sistema di misurazione rapida, per capi che si adattano perfettamente al tuo stile.",          buttonIcon: Zap,
          buttonHref: "#configurator",          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-stylish-groom-s-cufflinks-shirt_8353-645.jpg?_wi=2",          imageAlt: "elegant italian tailoring studio"},
        {
          title: "Servizio Matrimonio",          description: "Ricevi una guida esperta dai nostri maestri sarti per definire ogni dettaglio del tuo outfit, garantendo un risultato impeccabile.",          buttonIcon: Shield,
          buttonHref: "#contact",          imageSrc: "http://img.b2bpic.net/free-photo/sewing-thread-red-needles_169016-5006.jpg?_wi=2",          imageAlt: "hand sewing suit details"},
        {
          title: "Sartoria Donna",          description: "Ottieni una consulenza personalizzata e risparmia il tempo delle estenuanti ricerche grazie ai nostri consigli mirati.",          buttonIcon: Star,
          buttonHref: "#contact",          imageSrc: "http://img.b2bpic.net/free-photo/elegantly-dressed-bearded-male-with-tattoos-hands-neck-chooses-new-costume-menswear-store_613910-19699.jpg",          imageAlt: "mens suit custom tailoring"},
      ]}
      title="I nostri servizi premium"
      description="Dalla camiceria su misura al servizio esclusivo di abiti da matrimonio, offriamo un'esperienza sartoriale completa e personalizzata."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      team={[
        {
          id: "t1",          name: "Alessandro",          role: "Maestro Sarto",          imageSrc: "http://img.b2bpic.net/free-photo/clothes-designer-working-store_23-2148915558.jpg?_wi=1"},
        {
          id: "t2",          name: "Giulia",          role: "Designer",          imageSrc: "http://img.b2bpic.net/free-photo/clothes-designer-working-store_23-2148915558.jpg?_wi=2"},
        {
          id: "t3",          name: "Marco",          role: "Ricamatore",          imageSrc: "http://img.b2bpic.net/free-photo/clothes-designer-working-store_23-2148915558.jpg?_wi=3"},
      ]}
      title="I nostri maestri sarti"
      description="Un team di artigiani dedicati che mettono passione e anni di esperienza in ogni punto fatto a mano."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="La cura per i dettagli di Elegantia Romana è ineguagliabile. Il mio abito su misura è perfetto, un capolavoro di artigianalità che porto con estremo orgoglio."
      rating={5}
      author="Lorenzo M., Cliente di lunga data"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/seductive-lady-pink-silk-robe-holds-champagne-flute_8353-90.jpg",          alt: "Cliente 1"},
        {
          src: "http://img.b2bpic.net/free-photo/side-view-women-repair-sale-shop_23-2150746389.jpg",          alt: "Cliente 2"},
        {
          src: "http://img.b2bpic.net/free-photo/brunette-model-beige-stylish-clothes-with-bright-makeup-red-lips_158538-10816.jpg",          alt: "Cliente 3"},
        {
          src: "http://img.b2bpic.net/free-photo/woman-s-hands-with-white-nails-lies-man-s-back_8353-684.jpg",          alt: "Cliente 4"},
        {
          src: "http://img.b2bpic.net/free-photo/seductive-lady-pink-silk-robe-holds-champagne-flute_8353-90.jpg",          alt: "Cliente 5"},
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      text="Vieni a trovarci nella nostra sartoria a Via Corsica 12, Roma, per una consulenza personalizzata. Aperto tutti i giorni fino alle 19:00."
      buttons={[
        {
          text: "Chiama ora",          href: "tel:0669489370"},
        {
          text: "Prenota consulenza",          href: "#booking"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Contatti",          items: [
            {
              label: "Via Corsica 12, Roma",              href: "#"},
            {
              label: "06 6948 9370",              href: "tel:0669489370"},
          ],
        },
        {
          title: "Servizi",          items: [
            {
              label: "Camicie su Misura",              href: "#"},
            {
              label: "Abiti Matrimonio",              href: "#"},
          ],
        },
        {
          title: "Social",          items: [
            {
              label: "Instagram",              href: "https://instagram.com/elegantia_romana"},
          ],
        },
      ]}
      copyrightText="© 2025 Elegantia Romana. Tutti i diritti riservati."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}