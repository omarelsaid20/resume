import type { Post } from "./types";

const post: Post = {
  slug: "clinical-note-to-fhir",
  title: "The AI finds the facts. It never writes the record.",
  searchTitle: "Clinical Notes to FHIR with AI and Human Review",
  summary:
    "Turning a doctor's note into structured health data, with the work split between AI, code and a person.",
  date: "2026-12-30",
  project: "Clinical Note to FHIR",
  repo: "https://github.com/omarelsaid20/note-to-fhir",
  body: `
Doctors write notes as free text. Other software needs structured data, and in health care the common standard for that is FHIR. I wanted to learn FHIR, so I built a small demo. You paste a note, get records, check them and save them.

The quick way is to ask an AI to write the records directly. But an AI can invent a dose or a medical code, and an invented one looks just like a real one. So I split the work.

## Three workers, three jobs

- **The AI** only lists facts. Each fact must come with the exact words from the note.
- **Code** checks those words, looks up the medical codes, builds the record and validates it.
- **A person** approves, edits or rejects each record. Nothing is saved before that.

What the AI cannot do matters most. Its answer has no field for a medical code or a FHIR status, so it has nowhere to put an invented one.

## The quote is the check

If the AI says "40 mg", both the number and the unit must be in the words it quoted. If they are not, the app removes the value and flags it.

Missing values stay empty. When FHIR requires one, you cannot approve the record until you fill it in. That is why two of the records in the demo at the top ask you for a status.

Some sentences are traps. "No chest pain" and "mother had breast cancer" both name an illness, but the patient has neither. The app shows that it noticed them and never turns them into the patient's conditions.

Medical codes come from public lookup services, and only an exact name match is filled in. In my test, 29 of 41 drug and test names got a code this way. The other 12 waited for the reviewer. Even an exact match can be the wrong choice: "Oxygen saturation" got a real code, but not the one FHIR recommends for vital signs.

## What the test says, and what it does not

I tested it on 10 invented notes with 66 expected items. It found all 66 and added nothing wrong.

A perfect score is suspicious, so the scoring was tested too. The saved answers were damaged in 216 ways, and the scoring noticed 211 of them. The other five did not change the final result.

Please do not read this as "100% accurate". The notes are short, and each one was read once. The same AI that built the app also wrote the notes and the expected answers. Real notes are longer and messier, so I expect mistakes there. That is why a person reviews everything.

## What it cannot do yet

- Diagnoses are saved as text, without codes. The usual code system, SNOMED, needs a licence in some countries.
- Every drug becomes an order, even one the patient only says they take. The app warns you about it.
- Validation checks the form, not the medicine. A heart rate of 700 is valid FHIR.
- There is no login, so it runs only on your own computer, with invented notes.
`,
};

export default post;
