import { z } from 'zod';

const availabilityQuerySchema = z.object({
  checkIn: z.string().min(1).refine(value => !Number.isNaN(Date.parse(value)), {
    message: 'checkIn must be a valid ISO date string',
  }),
  checkOut: z.string().min(1).refine(value => !Number.isNaN(Date.parse(value)), {
    message: 'checkOut must be a valid ISO date string',
  }),
  guestsCount: z.preprocess(
    value => {
      if (typeof value === 'string' && value.trim() !== '') return Number(value); // Convierte la cadena a número
      return value;
    },
    z.number().int().gte(1) //valida que sea un número entero mayor o igual a 1
  ).default(1),
});

export function validateAvailability(req, res, next) {
  const result = availabilityQuerySchema.safeParse(req.query); // safeParse devuelve un objeto con success y data o error
  if (!result.success) {
    const issues = result.error?.issues || result.error?.errors || [];
    const errors = issues.map(err => {
      const path = Array.isArray(err.path) ? err.path.join('.') : (err.path || '');
      const message = err.message || String(err);
      return { path, message };
    });
    return res.status(400).json({ message: 'Invalid availability query', errors });
  }

  req.availability = result.data;
  next();
}
