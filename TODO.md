# TODO: Update Resume Parsing to Extract All Hyperlinks

## Steps to Complete
- [x] Update `ParsedResumeOutputSchema` in `src/ai/flows/parse-resume.ts` to add a new `links` field: optional array of objects with `label` and `url`.
- [x] Modify the AI prompt in `src/ai/flows/parse-resume.ts` to explicitly scan for and extract all URLs from the resume text, categorize them with appropriate labels (e.g., "LinkedIn", "GitHub", "Portfolio"), and include in the `links` array. Keep `github` and `linkedin` separate for backward compatibility.
- [x] Update `ResumeData` interface in `src/lib/types.ts` to include `links?: {label: string, url: string}[]`.

## Followup Steps
- [ ] Test the changes by running the app and uploading a sample resume to verify hyperlinks are extracted and displayed correctly.
