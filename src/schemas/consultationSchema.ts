
import { z } from 'zod'

export const consultationSchema = z.object({
  searchTerm: z
    .string()
    .trim()
    .min(2, 'Ingresa al menos 2 caracteres para buscar.'),

  currency: z.enum(['usd', 'clp', 'eur'], {
    error: 'Selecciona una moneda válida.',
  }),
})

export type ConsultationFormData = z.infer<
  typeof consultationSchema
>
