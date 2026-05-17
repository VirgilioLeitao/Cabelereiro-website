"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, type Variants } from "framer-motion";
import { ChevronRight, Clock, Instagram, MapPin, Menu, MessageCircle, Phone, Scissors, Sparkles, Star, WandSparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { signatureServices, type Service } from "@/lib/data";
import type { LandingData } from "@/lib/template-store";

const navItems = [
  { href: "#servicos", label: "Serviços" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#testemunhos", label: "Testemunhos" },
  { href: "#contacto", label: "Contacto" }
];

const popularServices = [
  "Corte Feminino",
  "Coloração",
  "Madeixas",
  "Brushing",
  "Penteados para Eventos"
];

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } }
};

const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09
    }
  }
};

function whatsappUrl(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      {children}
    </motion.div>
  );
}

function Header({ phone }: { phone: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const bookingLink = whatsappUrl(phone, "Olá, gostaria de marcar uma visita no Luzea.");

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] px-5 backdrop-blur-xl sm:px-8 lg:px-16 ${scrolled ? "site-header-scrolled" : ""}`}>
      <div className="mx-auto grid h-[78px] max-w-[1500px] grid-cols-[auto_auto] items-center justify-between gap-6 lg:grid-cols-[auto_1fr_auto]">
        <a href="#" aria-label="Luzea" className="inline-flex flex-col leading-none">
          <span className="font-editorial text-3xl font-medium text-[var(--ink)]">Luzea</span>
          <span className="mt-1 text-[0.62rem] font-black uppercase tracking-[0.22em] text-[var(--gold-deep)]">Hair Atelier</span>
        </a>

        <nav className="hidden justify-self-center lg:flex lg:items-center lg:gap-8" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-bold text-[rgba(34,32,29,0.76)] transition hover:text-[var(--ink)]">
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-desktop-cta luxury-button luxury-button-primary" href={bookingLink} target="_blank" rel="noreferrer">
          Marcar no WhatsApp
        </a>

        <button
          type="button"
          className="mobile-header-menu"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X size={19} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <motion.nav
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-1 border-t border-[var(--line)] bg-[var(--background)] py-4 lg:hidden"
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="px-1 py-3 text-base font-bold text-[var(--ink)]">
              {item.label}
            </a>
          ))}
          <a className="luxury-button luxury-button-primary mt-3" href={bookingLink} target="_blank" rel="noreferrer">
            Marcar no WhatsApp
          </a>
        </motion.nav>
      ) : null}
    </header>
  );
}

function Hero({ phone }: { phone: string }) {
  const bookingLink = whatsappUrl(phone, "Olá, gostaria de marcar um serviço no Luzea. Podem indicar disponibilidade?");

  return (
    <section className="page-shell relative overflow-hidden px-5 pt-[78px] sm:px-8 lg:px-16">
      <div className="animated-haze" />
      <div className="hero-grid mx-auto grid min-h-[88svh] max-w-[1500px] items-center gap-10 py-10 lg:min-h-[94svh] lg:grid-cols-[0.9fr_1.1fr] lg:py-12">
        <motion.div
          variants={staggerVariants}
          initial={false}
          animate="visible"
          className="relative z-10 max-w-3xl py-8 lg:py-20"
        >
          <motion.p variants={sectionVariants} className="section-kicker">Cabeleireiro premium em Almada</motion.p>
          <motion.h1 variants={sectionVariants} className="font-editorial mt-5 max-w-[11ch] text-[clamp(3rem,7vw,7.4rem)] leading-[0.92] text-[var(--ink)]">
            Beleza que se sente antes do espelho.
          </motion.h1>
          <motion.p variants={sectionVariants} className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]">
            Cortes, cor, madeixas, brushing, penteados e tratamentos capilares com uma experiência cuidada, quente e elegante.
          </motion.p>
          <motion.div variants={sectionVariants} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <motion.a whileTap={{ scale: 0.98 }} whileHover={{ y: -2 }} className="luxury-button luxury-button-primary" href={bookingLink} target="_blank" rel="noreferrer">
              Marcar no WhatsApp
            </motion.a>
            <motion.a whileTap={{ scale: 0.98 }} whileHover={{ y: -2 }} className="luxury-button luxury-button-secondary" href="#servicos">
              Ver serviços
            </motion.a>
          </motion.div>
          <motion.div variants={sectionVariants} className="mt-12 grid max-w-2xl grid-cols-1 gap-5 border-t border-[var(--line)] pt-7 sm:grid-cols-3">
            {[
              ["4.9/5", "avaliação média"],
              ["120+", "clientes locais"],
              ["12 anos", "experiência"]
            ].map(([value, label]) => (
              <span key={label} className="text-sm leading-5 text-[var(--muted)]">
                <b className="font-editorial block text-2xl font-medium text-[var(--ink)]">{value}</b>
                {label}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="hero-media relative min-h-[430px] overflow-hidden rounded-bl-[3rem] shadow-[var(--shadow)] lg:min-h-[760px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1523263685509-57c1d050d19b?auto=format&fit=crop&w=1500&q=86"
            alt="Cabelo luminoso com acabamento premium no Luzea"
            fill
            priority
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover"
          />
          <div className="hero-media-sheen" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent" />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hero-floating-note"
          >
            <span>Agenda aberta</span>
            <strong>Resposta rápida por WhatsApp</strong>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SignatureServices() {
  const icons = [Scissors, WandSparkles, Sparkles];
  return (
    <section id="servicos" className="bg-white px-5 py-24 sm:px-8 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">Serviços principais</p>
          <h2 className="font-editorial mt-4 text-[clamp(2.4rem,4.4vw,5rem)] leading-none text-[var(--ink)]">
            Técnica, brilho e styling com assinatura.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {signatureServices.map((service, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={service.title}>
                <motion.article whileHover={{ y: -8 }} className="signature-card group overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--background)] shadow-sm">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={service.image} alt={service.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-8">
                    <span className="icon-medallion mb-8">
                      <Icon className="text-[var(--gold-deep)]" size={30} strokeWidth={1.4} />
                    </span>
                    <h3 className="font-editorial text-3xl text-[var(--ink)]">{service.title}</h3>
                    <p className="mt-4 leading-7 text-[var(--muted)]">{service.description}</p>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PopularServices({ services, phone }: { services: Service[]; phone: string }) {
  const filtered = services.filter((service) => popularServices.includes(service.title));

  return (
    <section className="bg-[var(--background)] px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-12 lg:grid-cols-[0.62fr_1fr]">
          <Reveal>
            <p className="section-kicker">Serviços populares</p>
            <h2 className="font-editorial mt-4 text-[clamp(2.4rem,4vw,4.6rem)] leading-none">Escolha o ponto de partida.</h2>
            <p className="mt-6 max-w-md leading-8 text-[var(--muted)]">
              O valor final é confirmado após diagnóstico, de acordo com comprimento, densidade e objetivo.
            </p>
          </Reveal>

          <div className="grid gap-3">
            {filtered.map((service) => (
              <Reveal key={service.slug}>
                <motion.a
                  whileHover={{ x: 6 }}
                  href={whatsappUrl(phone, `Olá, gostaria de marcar: ${service.title}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="service-row grid gap-4 border-b border-[var(--line)] bg-white/50 p-5 transition hover:bg-white sm:grid-cols-[1fr_auto_auto] sm:items-center"
                >
                  <span>
                    <b className="font-editorial block text-2xl font-medium text-[var(--ink)]">{service.title}</b>
                    <small className="text-[var(--muted)]">{service.duration}</small>
                  </span>
                  <strong className="text-[var(--gold-deep)]">{service.price}</strong>
                  <ChevronRight size={20} />
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio({ data }: { data: LandingData }) {
  return (
    <section id="portfolio" className="bg-[var(--cream)] px-5 py-24 sm:px-8 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">Galeria / Portfólio</p>
            <h2 className="font-editorial mt-4 max-w-3xl text-[clamp(2.4rem,4vw,4.8rem)] leading-none">
              Transformações com luz, textura e intenção.
            </h2>
          </div>
          <p className="max-w-md leading-7 text-[var(--muted)]">
            Um olhar editorial sobre cabelo, ambiente e acabamento. Imagens reais dão confiança antes da marcação.
          </p>
        </Reveal>

        <div className="grid auto-rows-[260px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {data.gallery.map((image) => (
            <Reveal key={image.title} className={image.span === "wide" ? "lg:col-span-2" : image.span === "tall" ? "lg:row-span-2" : ""}>
              <motion.figure whileHover={{ scale: 0.985 }} className="gallery-frame group relative size-full overflow-hidden rounded-lg shadow-[0_16px_44px_rgba(34,32,29,0.12)]">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 font-editorial text-2xl text-white opacity-0 transition group-hover:opacity-100">
                  {image.title}
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter({ phone }: { phone: string }) {
  const transformations = [
    {
      title: "Loiro frio com brilho",
      detail: "Correção de tom, madeixas suaves e finalização polida.",
      before: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=900&q=84",
      after: "https://images.unsplash.com/photo-1523263685509-57c1d050d19b?auto=format&fit=crop&w=900&q=84"
    },
    {
      title: "Corte leve e movimento",
      detail: "Reenquadramento do rosto com camadas e styling natural.",
      before: "https://images.unsplash.com/photo-1516726817505-f5ed825624d8?auto=format&fit=crop&w=900&q=84",
      after: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=84"
    }
  ];

  return (
    <section className="bg-[var(--background)] px-5 py-24 sm:px-8 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="mb-14 grid gap-8 lg:grid-cols-[0.72fr_1fr] lg:items-end">
          <div>
            <p className="section-kicker">Antes / Depois</p>
            <h2 className="font-editorial mt-4 text-[clamp(2.4rem,4vw,4.8rem)] leading-none">
              Resultados que mudam a presença.
            </h2>
          </div>
          <div className="max-w-2xl lg:justify-self-end">
            <p className="leading-8 text-[var(--muted)]">
              Cada transformação começa com diagnóstico, conversa e uma direção realista para o seu cabelo. A marcação por WhatsApp ajuda-nos a perceber o objetivo antes da visita.
            </p>
            <a
              href={whatsappUrl(phone, "Olá, quero marcar uma transformação no Luzea. Posso enviar uma fotografia do meu cabelo?")}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.16em] text-[var(--gold-deep)]"
            >
              Enviar fotografia pelo WhatsApp
              <ChevronRight size={16} />
            </a>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          {transformations.map((item) => (
            <Reveal key={item.title}>
              <motion.article whileHover={{ y: -6 }} className="before-after-card overflow-hidden rounded-lg border border-[var(--line)] bg-white shadow-[0_18px_50px_rgba(34,32,29,0.08)]">
                <div className="before-after-image-pair grid min-h-[360px] grid-cols-2">
                  <figure className="relative overflow-hidden">
                    <Image src={item.before} alt={`Antes - ${item.title}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover grayscale-[0.18]" />
                    <figcaption className="absolute left-4 top-4 rounded-full bg-white/86 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[var(--ink)]">
                      Antes
                    </figcaption>
                  </figure>
                  <figure className="relative overflow-hidden">
                    <Image src={item.after} alt={`Depois - ${item.title}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                    <figcaption className="absolute left-4 top-4 rounded-full bg-[var(--charcoal)] px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-white">
                      Depois
                    </figcaption>
                  </figure>
                </div>
                <div className="p-7">
                  <h3 className="font-editorial text-3xl text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[var(--muted)]">{item.detail}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ data }: { data: LandingData }) {
  return (
    <section id="testemunhos" className="bg-white px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">Testemunhos</p>
          <h2 className="font-editorial mt-4 text-[clamp(2.4rem,4vw,4.8rem)] leading-none">A confiança de quem já se sentou na nossa cadeira.</h2>
        </Reveal>
        <div className="mt-14 grid gap-4 lg:grid-cols-4">
          {data.testimonials.map((item) => (
            <Reveal key={item.name}>
              <motion.article whileHover={{ y: -6 }} className="premium-card testimonial-card flex min-h-72 flex-col rounded-lg p-7">
                <div className="mb-7 flex gap-1 text-[var(--gold)]" aria-label="5 estrelas">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="font-editorial text-2xl leading-snug text-[var(--ink)]">“{item.text}”</p>
                <div className="mt-auto pt-7">
                  <strong>{item.name}</strong>
                  <small className="block text-[var(--muted)]">{item.area}</small>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta({ phone }: { phone: string }) {
  const [service, setService] = useState("Corte Feminino");
  const [time, setTime] = useState("esta semana");
  const url = useMemo(() => whatsappUrl(phone, `Olá, gostaria de marcar ${service} no Luzea, de preferência ${time}.`), [phone, service, time]);

  return (
    <section className="relative overflow-hidden bg-[var(--charcoal)] px-5 py-24 text-white sm:px-8 lg:px-16 lg:py-32">
      <Image src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1600&q=84" alt="Ambiente elegante de salão de cabeleireiro" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="relative mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-center">
        <Reveal>
          <p className="section-kicker text-[var(--cream-strong)]">Marcação rápida</p>
          <h2 className="font-editorial mt-4 max-w-4xl text-[clamp(2.6rem,5vw,5.8rem)] leading-none">
            Pronta para uma nova versão de si?
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/76">
            Envie uma mensagem com o serviço pretendido e a nossa equipa confirma disponibilidade pelo WhatsApp.
          </p>
        </Reveal>

        <Reveal>
          <div className="booking-card rounded-lg bg-white p-6 text-[var(--ink)] shadow-2xl sm:p-8">
            <label className="grid gap-2 text-sm font-bold">
              Serviço
              <select value={service} onChange={(event) => setService(event.target.value)} className="rounded-lg border border-[var(--line)] bg-[var(--background)] px-4 py-3">
                {popularServices.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="mt-5 grid gap-2 text-sm font-bold">
              Preferência
              <input value={time} onChange={(event) => setTime(event.target.value)} className="rounded-lg border border-[var(--line)] bg-[var(--background)] px-4 py-3" />
            </label>
            <motion.a whileTap={{ scale: 0.98 }} whileHover={{ y: -2 }} className="luxury-button luxury-button-primary mt-6 w-full" href={url} target="_blank" rel="noreferrer">
              Marcar no WhatsApp
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ data }: { data: LandingData }) {
  return (
    <footer id="contacto" className="bg-[var(--charcoal)] px-5 py-16 text-white sm:px-8 lg:px-16">
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <span className="font-editorial text-4xl">Luzea</span>
          <p className="mt-4 max-w-sm text-white/58">Cabeleireiro moderno em Almada para quem procura beleza, confiança e transformação.</p>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em]">Contactos</h3>
          <a className="mb-3 flex items-center gap-2 text-white/64" href={`tel:${data.site.phone}`}><Phone size={16} />{data.site.phone}</a>
          <a className="mb-3 flex items-center gap-2 text-white/64" href={`https://www.instagram.com/`} target="_blank" rel="noreferrer"><Instagram size={16} />{data.site.instagram}</a>
          <p className="flex items-start gap-2 text-white/64"><MapPin className="mt-1" size={16} />{data.site.address}</p>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em]">Horário</h3>
          {data.site.hours.map((item) => (
            <p key={item} className="mb-2 flex items-center gap-2 text-white/64"><Clock size={16} />{item}</p>
          ))}
        </div>
        <div>
          <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em]">Marcação</h3>
          <a className="luxury-button bg-white text-[var(--ink)]" href={whatsappUrl(data.site.whatsapp, "Olá, gostaria de marcar no Luzea.")} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1500px] flex-col justify-between gap-4 border-t border-white/12 pt-6 text-sm text-white/42 sm:flex-row">
        <p>© 2026 Luzea. Todos os direitos reservados.</p>
        <p>Template premium para portfólio e futuros websites de cabeleireiro.</p>
      </div>
    </footer>
  );
}

export function LandingPage({ data }: { data: LandingData }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: data.site.name,
    description: data.site.description,
    url: data.site.url,
    telephone: data.site.phone,
    image: data.gallery[0]?.src,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua dos Capitães de Abril 42A",
      postalCode: "2800-074",
      addressLocality: "Almada",
      addressCountry: "PT"
    },
    priceRange: "€€",
    areaServed: ["Almada", "Cacilhas", "Pragal", "Cova da Piedade"],
    sameAs: ["https://www.instagram.com/"]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ScrollProgress />
      <Header phone={data.site.whatsapp} />
      <main>
        <Hero phone={data.site.whatsapp} />
        <section className="trust-strip grid border-y border-[var(--line)] bg-white md:grid-cols-4">
          {["Diagnóstico antes da transformação", "Produtos profissionais", "Atendimento reservado", "Especialistas em cor e styling"].map((item) => (
            <div key={item} className="grid min-h-20 place-items-center border-b border-[var(--line)] px-5 text-center text-sm font-black text-[var(--muted)] md:border-b-0 md:border-r">
              {item}
            </div>
          ))}
        </section>
        <SignatureServices />
        <PopularServices services={data.services} phone={data.site.whatsapp} />
        <Portfolio data={data} />
        <BeforeAfter phone={data.site.whatsapp} />
        <Testimonials data={data} />
        <section className="bg-[var(--background)] px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
          <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <p className="section-kicker">Método Luzea</p>
              <h2 className="font-editorial mt-4 max-w-3xl text-[clamp(2.4rem,4vw,4.8rem)] leading-none">
                A transformação começa com escuta.
              </h2>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-3">
              {["Diagnóstico", "Direção visual", "Execução premium"].map((item, index) => (
                <Reveal key={item}>
                  <motion.div whileHover={{ y: -6 }} className="premium-card method-card rounded-lg p-7">
                    <span className="font-editorial text-5xl text-[var(--gold-deep)]">0{index + 1}</span>
                    <h3 className="mt-8 font-editorial text-3xl">{item}</h3>
                    <p className="mt-4 leading-7 text-[var(--muted)]">
                      {index === 0
                        ? "Avaliamos cabelo, rotina, tom e objetivo."
                        : index === 1
                          ? "Definimos um resultado bonito e realista."
                          : "Cuidamos do acabamento para durar fora do salão."}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <FinalCta phone={data.site.whatsapp} />
      </main>
      <a
        href={whatsappUrl(data.site.whatsapp, "Olá, gostaria de marcar no Luzea.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Marcar no WhatsApp"
        className="floating-whatsapp fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#1f7a50] text-white shadow-2xl transition hover:-translate-y-1"
      >
        <MessageCircle size={26} />
      </a>
      <Footer data={data} />
    </>
  );
}
