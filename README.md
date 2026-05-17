# Luzea - Landing Page Premium para Cabeleireiro

Template Next.js para uma landing page premium de cabeleireiro moderno em Portugal, orientada a marcações por WhatsApp.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Estrutura preparada para Supabase no futuro
- Preparado para deploy na Vercel

## Funcionalidades

- Header fixo com CTA para WhatsApp
- Hero premium com imagem forte e animações suaves
- Serviços principais e serviços populares com preços desde
- Galeria/portfólio otimizada com `next/image`
- Testemunhos
- CTA final com mensagem WhatsApp personalizada
- Footer com contactos, morada, horário e Instagram
- SEO local para “cabeleireiro em Almada”
- Schema `HairSalon`
- Sitemap e robots gerados pelo Next.js

## Instalação

```bash
npm install
npm run dev
```

Abrir:

```text
http://localhost:3000
```

## Variáveis de ambiente

Copiar `.env.example` para `.env.local` quando quiseres configurar domínio real ou Supabase:

```bash
cp .env.example .env.local
```

Para portfólio/template, não precisas de ligar Supabase.

## Personalização

Os dados principais estão em:

```text
src/lib/data.ts
```

Edita aí:

- Nome da marca
- Contactos
- Serviços
- Preços
- Imagens da galeria
- Testemunhos
- Horários

## Supabase futuro

O ficheiro `supabase/schema.sql` inclui tabelas e políticas RLS para quando quiseres transformar o template numa aplicação com base de dados.

## Deploy na Vercel

1. Enviar o projeto para GitHub.
2. Importar na Vercel.
3. Definir `NEXT_PUBLIC_SITE_URL`.
4. Fazer deploy.

Se ligares Supabase mais tarde, adiciona também:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` apenas no servidor, se necessário
