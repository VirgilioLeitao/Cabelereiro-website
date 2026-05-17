export type Service = {
  slug: string;
  title: string;
  price: string;
  duration: string;
  description: string;
};

export type GalleryImage = {
  title: string;
  alt: string;
  src: string;
  span?: "wide" | "tall";
};

export const site = {
  name: "Luzea",
  shortName: "Luzea",
  tagline: "Beleza, estilo e confiança no coração de Almada",
  description:
    "Cabeleireiro premium em Almada especializado em corte, coloração, madeixas, brushing, tratamentos capilares e penteados para eventos.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.luzeahairatelier.pt",
  address: "Rua dos Capitães de Abril 42A, 2800-074 Almada, Portugal",
  phone: "+351 910 000 000",
  whatsapp: "351910000000",
  email: "geral@luzea.pt",
  instagram: "@luzea.hairatelier",
  hours: ["Segunda a sexta: 09:00 às 19:00", "Sábado: 09:00 às 17:00", "Domingo: Fechado"],
  mapUrl: "https://www.google.com/maps?q=Rua%20dos%20Capit%C3%A3es%20de%20Abril%2042A%2C%20Almada&output=embed"
};

export const services: Service[] = [
  {
    slug: "corte-feminino",
    title: "Corte Feminino",
    price: "desde €35",
    duration: "45-60 min",
    description: "Corte personalizado para valorizar rosto, textura e rotina diária."
  },
  {
    slug: "corte-masculino",
    title: "Corte Masculino",
    price: "desde €20",
    duration: "30-45 min",
    description: "Cortes modernos ou clássicos com acabamento limpo e cuidado."
  },
  {
    slug: "coloracao",
    title: "Coloração",
    price: "desde €60",
    duration: "90-150 min",
    description: "Cor profissional com diagnóstico, brilho e proteção da fibra capilar."
  },
  {
    slug: "madeixas",
    title: "Madeixas",
    price: "desde €70",
    duration: "120-210 min",
    description: "Luz, dimensão e contraste com acabamento natural e sofisticado."
  },
  {
    slug: "brushing",
    title: "Brushing",
    price: "desde €25",
    duration: "30-45 min",
    description: "Acabamento elegante, leve e brilhante para o dia a dia ou evento."
  },
  {
    slug: "tratamentos-capilares",
    title: "Tratamentos Capilares",
    price: "desde €25",
    duration: "30-60 min",
    description: "Nutrição, reparação e hidratação para cabelo mais saudável."
  },
  {
    slug: "penteados-eventos",
    title: "Penteados para Eventos",
    price: "desde €45",
    duration: "60-120 min",
    description: "Penteados elegantes para casamento, batizado, gala ou sessão fotográfica."
  }
];

export const signatureServices = [
  {
    title: "Corte & Styling",
    description:
      "Cortes desenhados para valorizar o rosto, textura natural e rotina diária, com acabamento premium.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=84"
  },
  {
    title: "Coloração & Madeixas",
    description:
      "Cor, brilho e dimensão com diagnóstico técnico, preservando a saúde e luminosidade do cabelo.",
    image: "https://images.unsplash.com/photo-1523263685509-57c1d050d19b?auto=format&fit=crop&w=1000&q=84"
  },
  {
    title: "Tratamentos Capilares",
    description:
      "Protocolos de hidratação, nutrição e reparação para cabelo mais forte, suave e elegante.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=84"
  }
];

export const gallery: GalleryImage[] = [
  {
    title: "Ondas Luminosas",
    alt: "Cabelo com ondas luminosas e acabamento premium",
    src: "https://images.unsplash.com/photo-1523263685509-57c1d050d19b?auto=format&fit=crop&w=1200&q=84"
  },
  {
    title: "Loiro Champagne",
    alt: "Cabelo loiro champagne com brilho",
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=84",
    span: "tall"
  },
  {
    title: "Corte Elegante",
    alt: "Corte feminino elegante em cabelo castanho",
    src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=84"
  },
  {
    title: "Brilho Natural",
    alt: "Cabelo com brilho natural e styling suave",
    src: "https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=1200&q=84"
  },
  {
    title: "Ambiente de Atelier",
    alt: "Interior elegante de salão de cabeleireiro premium",
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=84",
    span: "wide"
  },
  {
    title: "Cobre Sofisticado",
    alt: "Cabelo cobre sofisticado com acabamento luminoso",
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=84"
  }
];

export const testimonials = [
  {
    name: "Carla M.",
    area: "Almada",
    text: "Profissionais incríveis e atendimento de excelência. Saio sempre a sentir-me mais confiante."
  },
  {
    name: "Inês T.",
    area: "Cacilhas",
    text: "Adorei a cor e o brilho do meu cabelo. O resultado ficou elegante, natural e muito bem cuidado."
  },
  {
    name: "Sofia R.",
    area: "Pragal",
    text: "Ambiente acolhedor, equipa atenciosa e uma experiência premium do início ao fim."
  },
  {
    name: "Marta L.",
    area: "Cova da Piedade",
    text: "Perceberam exatamente o que eu queria. O corte ficou leve, moderno e fácil de manter."
  }
];

export const specialists = ["Mariana Silva", "Beatriz Costa", "Laura Martins"];

export const adminStats = [
  { label: "Marcações pendentes", value: "8" },
  { label: "Serviços ativos", value: String(services.length) },
  { label: "Imagens na galeria", value: String(gallery.length) },
  { label: "Avaliação média", value: "4.9" }
];
