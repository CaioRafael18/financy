import { z } from 'zod'

const envSchema = z.object({
  VITE_BACKEND_URL: z.url('A variável de ambiente VITE_BACKEND_URL deve ser uma URL válida.'),
})

export const env = envSchema.parse(import.meta.env)
