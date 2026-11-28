import { submissionAction } from "$lib/server/submissions";
import type { Actions } from "./$types";
export const actions = {
  default: submissionAction("business"),
} satisfies Actions;
