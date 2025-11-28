
'use server';
/**
 * @fileOverview AI-powered resume parser and improver.
 *
 * - parseResume - Parses an uploaded resume, improves its content, and returns structured data.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';
import type {ResumeData, Template} from '@/lib/types';
import {classicTemplate} from '@/lib/mock-data';

// Define the structured output we want from the AI.
const ParsedResumeOutputSchema = z.object({
  template: z.custom<Template>().describe('The detected template of the resume (e.g., "one-column", "two-column"). Analyze the layout to determine this.'),
  name: z.string().describe('The full name of the individual.'),
  email: z.string().describe('The email address.'),
  phone: z.string().describe('The phone number.'),
  location: z.string().describe('The city and state, e.g., "San Francisco, CA".'),
  github: z.string().optional().describe('The GitHub profile URL.'),
  linkedin: z.string().optional().describe('The LinkedIn profile URL.'),
  links: z.array(z.object({
    label: z.string().describe('A descriptive label for the link, e.g., "LinkedIn", "GitHub", "Portfolio", "Live Project".'),
    url: z.string().describe('The URL of the hyperlink.')
  })).optional().describe('A list of all hyperlinks found in the resume, including LinkedIn, GitHub, portfolio, live project links, and any other website URLs.'),
  imageUrl: z.string().optional().describe("The URL of the user's profile picture, if present in the document. This should be a data URI."),
  summary: z
    .string()
    .describe('An improved, professional summary based on the resume content.'),
  experience: z
    .array(
      z.object({
        id: z.string(),
        role: z.string().describe('The job title or role.'),
        company: z.string().describe('The name of the company.'),
        date: z.string().describe('The employment dates, e.g., "Jan 2021 - Present".'),
        description: z
          .string()
          .describe(
            'An improved, bulleted list of responsibilities and achievements, starting each line with "•".'
          ),
        liveLink: z.string().optional().describe('The live demo URL for the experience.'),
        githubLink: z.string().optional().describe('The GitHub repository URL for the experience.'),
        projects: z.array(
          z.object({
            id: z.string(),
            name: z.string().describe('The name of the work project.'),
            role: z.string().describe('The user\'s role in the project.'),
            description: z.string().describe('The description of the project.'),
            liveLink: z.string().optional().describe('The live demo URL for the work project.'),
            githubLink: z.string().optional().describe('The GitHub repository URL for the work project.'),
          })
        ).optional().describe('Key projects within this experience.'),
      })
    )
    .describe('The professional work experience.'),
  education: z
    .array(
      z.object({
        id: z.string(),
        school: z.string().describe('The name of the school or university.'),
        degree: z.string().describe('The degree or certification obtained.'),
        date: z.string().describe('The dates of attendance, e.g., "2014 - 2018".'),
      })
    )
    .describe('The educational background.'),
  skills: z
    .array(z.string())
    .describe(
      'A list of relevant technical and professional skills, including suggested skills.'
    ),
  projects: z
    .array(
      z.object({
        id: z.string(),
        name: z.string().describe('The name of the personal project.'),
        description: z
          .string()
          .describe(
            'An improved, concise description of the project and its outcomes.'
          ),
        liveLink: z.string().optional().describe('The live demo URL for the project.'),
        githubLink: z.string().optional().describe('The GitHub repository URL for the project.'),
      })
    )
    .describe('A list of personal or academic projects.'),
  achievements: z.array(z.string()).optional().describe('A list of key achievements, awards, or other sections, rewritten to be concise and impactful.'),
});

// Define the input for our flow
const ParseResumeInputSchema = z.object({
  resumeFile: z
    .string()
    .describe(
      "The user's resume file as a data URI. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});

export type ParseResumeInput = z.infer<typeof ParseResumeInputSchema>;

export async function parseResume(input: ParseResumeInput): Promise<ResumeData> {
  const structuredData = await parseResumeFlow(input);
  
  // Combine the AI-parsed data with a default template structure.
  return {
    ...classicTemplate, // Use a base template for any missing fields
    ...structuredData,
  };
}

const prompt = ai.definePrompt({
  name: 'parseResumePrompt',
  model: googleAI.model('gemini-2.0-flash'),
  input: {schema: ParseResumeInputSchema},
  output: {schema: ParsedResumeOutputSchema},
  prompt: `You are an expert resume analyst and writer. Your task is to parse the provided resume file (which could be an image or a document), extract all structured information, and simultaneously improve the content of every section. Do not discard any sections.

  **Instructions:**
  1.  **Determine Template:** Analyze the overall layout of the resume. Based on its structure, determine if it is a 'one-column', 'two-column', 'modern', 'creative', or other simple layout. Set the 'template' field accordingly.
  2.  **Parse ALL Sections:** Analyze the resume file. Extract every section you find, including standard sections (Contact Info, Summary, Experience, etc.) and any other sections like "Awards", "Publications", "Certifications", or "Achievements".
  3.  **Extract Structured Data:** Identify and extract the following:
      *   Contact Information (name, email, phone, location, GitHub, LinkedIn).
      *   **Hyperlinks**: Carefully scan the entire resume content, including all sections such as contact info, projects, experience, and any other text areas, for all URLs and hyperlinks. Extract every single URL found, regardless of format (e.g., http://, https://, www., or shortened links). For each URL, determine its type based on context or domain (e.g., "LinkedIn Profile" for linkedin.com URLs, "GitHub Repository" for github.com, "Personal Portfolio" for personal websites, "Live Project" for project demo links, "Other" for miscellaneous sites). Provide a clear, descriptive label for each and include the full URL. Populate the 'links' array with all extracted hyperlinks. Additionally, if LinkedIn or GitHub profiles are found, also fill the 'linkedin' and 'github' fields respectively for backward compatibility.
      *   **Image**: If there is a profile picture in the resume, extract it and return it as a data URI in the 'imageUrl' field.
      *   Professional Summary.
      *   **Work Experience**: Extract role, company, dates, description. For each experience, look for associated live links (e.g., portfolio or demo sites) and GitHub links (repositories). Also, identify any key projects within the experience, including their names, user's role, descriptions, and any associated live/GitHub links.
      *   Education (school, degree, dates).
      *   Skills.
      *   **Personal Projects**: Extract name, description. For each project, look for associated live links and GitHub links.
      *   **Achievements / Other Sections**: Group any additional sections like "Awards", "Honors", "Publications", or "Certifications" into the 'achievements' field. Extract the content from these sections.
  4.  **Improve ALL Content:** As you extract the data, improve it.
      *   **Summary:** Rewrite the professional summary to be more concise and impactful.
      *   **Experience:** Rephrase experience descriptions into strong, achievement-oriented bullet points. Start each bullet with an action verb.
      *   **Projects:** Make project descriptions more professional and results-focused.
      *   **Skills:** Extract all listed skills and suggest 3-5 additional relevant skills based on the content.
      *   **Achievements/Other:** For any other section found, rewrite each point to be a crisp, short, and effective sentence. Do not remove them.
  5.  **Assign IDs:** For each entry in experience, education, projects, and work projects, generate a unique string ID (e.g., "exp1", "edu1", "proj1", "work-proj-1").
  6.  **Format Output:** Return all extracted and improved data in the specified JSON format. If a section is not found, return an empty string or an empty array for that field, but ensure all information from the original resume is captured and improved in some field.

  **Resume File:**
  {{media url=resumeFile}}
  `,
});

const parseResumeFlow = ai.defineFlow(
  {
    name: 'parseResumeFlow',
    inputSchema: ParseResumeInputSchema,
    outputSchema: ParsedResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
