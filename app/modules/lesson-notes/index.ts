import { MAX_NOTE_LENGTH } from "~/lib/notes";
import { draftState, type NoteDraftState } from "./lib/draft";

export type { NoteDraftState };

/**
 * What the note editor should show for the text in the box, measured against
 * the note as last saved (`null` when the Student has never saved one).
 */
export function describeNoteDraft(
  draft: string,
  savedBody: string | null
): NoteDraftState {
  return draftState(draft, savedBody, MAX_NOTE_LENGTH);
}
