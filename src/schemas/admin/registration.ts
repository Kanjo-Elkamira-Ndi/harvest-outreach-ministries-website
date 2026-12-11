import { z } from "zod";
import { optionalText } from "./common";

export const registrationNotesSchema = z.object({
  id: z.uuid(),
  notes: optionalText(2_000),
});
export type RegistrationNotesValues = z.infer<typeof registrationNotesSchema>;
