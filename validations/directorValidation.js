const { z } = require("zod");

const directorSchema = z.object({
  name: z.string().min(1, "Director name is required"),
  nationality: z.string().optional(),
  birthYear: z.coerce.number().int().optional(),
});

module.exports = { directorSchema };
