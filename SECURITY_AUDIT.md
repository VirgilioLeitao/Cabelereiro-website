# Relatório de Segurança - Luzea Hair Atelier

Data da análise: 2026-05-17

## Escopo

Análise do template Next.js para landing page premium de cabeleireiro, incluindo:

- Configuração Next.js
- Variáveis de ambiente
- Dependências npm
- Server Action preparada para marcações futuras
- Schema SQL Supabase opcional
- Exposição de segredos
- Headers HTTP básicos
- SEO e conteúdo público renderizado no frontend

## Resultado Executivo

Não foram encontradas vulnerabilidades críticas, altas ou médias no estado atual do projeto.

O projeto está atualmente em modo portfolio/template, sem ligação ativa a Supabase, Stripe ou autenticação. A superfície pública é essencialmente uma landing page estática com CTA para WhatsApp.

## Verificações Executadas

```bash
npm audit --omit=dev
npm run typecheck
npm run lint
npm run build
```

Resultado:

- `npm audit --omit=dev`: 0 vulnerabilidades encontradas.
- `npm run typecheck`: passou.
- `npm run lint`: passou.
- `npm run build`: passou.

## Exposição de Segredos

Foi feita pesquisa por padrões comuns de segredos e chaves.

Resultado:

- Nenhuma chave real encontrada.
- `.env.example` contém apenas placeholders documentados.
- `SUPABASE_SERVICE_ROLE_KEY` aparece apenas como exemplo e está comentado como segredo de servidor.
- `.env`, `.env.local` e `.env.*.local` estão ignorados no Git.

## Medidas Implementadas

### Headers defensivos

Foram adicionados headers em `next.config.ts`:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Também foi desativado o header `X-Powered-By`.

### Proteção de dados pessoais

A Server Action de marcação estava preparada para futuro uso com Supabase. Foi removido o logging de dados da marcação para evitar exposição acidental de nome, telefone ou mensagem em logs de produção.

### Git ignore

O `.gitignore` foi reforçado para cobrir:

- Dependências e builds
- Caches locais
- Ficheiros `.env`
- Logs
- Artefactos de screenshots/testes
- Pastas da Vercel
- Ficheiros de sistema operativo

## Supabase Futuro

O ficheiro `supabase/schema.sql` inclui:

- Tabelas principais
- Row Level Security ativo
- Policies públicas limitadas
- Inserção pública apenas para marcações

Antes de ligar Supabase em produção, recomenda-se:

- Criar autenticação admin com Supabase Auth.
- Criar tabela `profiles` com permissões por role.
- Adicionar policies de admin para gestão privada.
- Manter `SUPABASE_SERVICE_ROLE_KEY` apenas no servidor.
- Validar novamente as policies com dados reais.

## Riscos Residuais

Baixo:

- As imagens vêm de Unsplash. Para produção final de cliente, recomenda-se migrar para imagens próprias ou Supabase Storage/CDN controlado.
- O formulário real de marcação ainda não persiste dados; quando for ligado à base de dados, deve ser feita nova auditoria.
- Stripe está apenas previsto no `.env.example`; qualquer fluxo de pagamentos deve ser implementado com webhooks verificados.

## Conclusão

O projeto está adequado para ser publicado como portfolio/template e preparado para evolução futura. Não foram encontrados segredos reais, vulnerabilidades conhecidas nas dependências de produção ou falhas críticas na superfície atual.
