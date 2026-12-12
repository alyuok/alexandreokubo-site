import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // Title mais curto só para a aba e o Google (até 60 caracteres). O H1 continua o título completo.
    seoTitle: z.string().max(63).optional(),
    description: z.string(),
    // Resposta direta de 2 a 3 frases, exibida no topo (formato AEO). Fora disso, aviso no fim do build.
    answer: z.string(),
    pubDate: z.coerce.date(),
    reviewedDate: z.coerce.date(),
    // Temas do /blog/ (CLAUDE.md). Outro valor quebra o build.
    category: z.enum(['Pele', 'Unhas', 'Cabelos', 'Estilo de vida e pele']),
    about: z.array(z.string()).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    // Só posts aprovados pelo médico vão para o build de produção.
    status: z.enum(['rascunho', 'aprovado']).default('rascunho'),
  }),
});

export const collections = { blog };
