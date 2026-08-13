import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Cada materia tiene su color asignado (mismo criterio en toda la web).
// Agregar acá cuando curses una materia nueva.
export const MATERIAS = ['poo', 'estructuras', 'actual'] as const;

export const MATERIA_INFO: Record<(typeof MATERIAS)[number], { label: string; color: string }> = {
  poo: { label: 'POO', color: 'coral' },
  estructuras: { label: 'Estructuras de datos', color: 'teal' },
  actual: { label: 'Desarrollo de software', color: 'blue' },
};

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // resumen corto para la card / meta description
    description: z.string(),
    materia: z.enum(MATERIAS),
    // fecha de publicación del post (cuándo lo escribiste)
    fecha: z.coerce.date(),
    status: z.enum(['completado', 'en desarrollo', 'pausado']).default('completado'),
    // link opcional al repo del TP si existe
    repo: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
