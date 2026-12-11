import { z } from "zod";
import { optionalText } from "./common";

export const messageNotesSchema = z.object({
  id: z.uuid(),
  notes: optionalText(2_000),
});
export type MessageNotesValues = z.infer<typeof messageNotesSchema>;
