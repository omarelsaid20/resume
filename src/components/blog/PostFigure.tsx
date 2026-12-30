import type { ComponentType } from "react";
import NoteToRecords from "./NoteToRecords";
import PromptScores from "./PromptScores";

const figures: Record<string, ComponentType> = {
  "clinical-note-to-fhir": NoteToRecords,
  "handover-note": PromptScores,
};

/** The interactive figure that opens a post, if it has one. */
export default function PostFigure({ slug }: { slug: string }) {
  const FigureForPost = figures[slug];
  return FigureForPost ? <FigureForPost /> : null;
}
