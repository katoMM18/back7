const { z } = require("zod");

const filmSchema = z.object({
  title: z.string().min(1, "Film title is required"),
  genre: z.string().optional(),
  releaseYear: z.coerce.number().int().optional(),
  rating: z.coerce.number().min(0).max(10).optional(),
});

module.exports = { filmSchema };
