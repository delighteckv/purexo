import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    gallery: defineCollection({
      label: 'Gallery and carousel slides',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        status: z.enum(['draft', 'published']).default('draft'),
        category: z.enum(['Wedding', 'Corporate event', 'Birthday & family celebration', 'Food & service']),
        image: fields.image(),
        imageAlt: z.string().min(1),
        featured: z.boolean().default(false),
        order: z.number().int().default(0),
      }),
    }),
    menuItems: defineCollection({
      label: 'Menu dishes',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        status: z.enum(['draft', 'published']).default('published'),
        diet: z.enum(['veg', 'nonveg']),
        course: z.enum(['Welcome & starters', 'Mains', 'Breads & rice', 'Accompaniments', 'Dessert & sweets']),
        image: fields.image(),
        imageAlt: z.string().min(1),
        order: z.number().int().default(0),
      }),
    }),
    pages: defineCollection({
      label: 'Site pages and FAQs',
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        status: z.enum(['draft', 'published']).default('draft'),
        section: z.enum(['service', 'faq', 'about', 'area']).default('service'),
        image: fields.image().optional(),
      }),
    }),
  },
})
