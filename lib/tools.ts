import { siMake, siZapier, siGooglesheets, siGmail, siGoogledrive, siN8n, siAsana, siXero, siGooglegemini } from 'simple-icons';

// Brand marks come from the open-source Simple Icons set. They are trademarks of their owners and are shown only to indicate tools used.
export type Tool = { name: string; path: string; hex: string; learning?: boolean };
const t = (i: { title: string; path: string; hex: string }, learning = false): Tool => ({ name: i.title, path: i.path, hex: i.hex, learning });
export const TOOLS: Record<string, Tool> = {
  make: t(siMake), zapier: t(siZapier), sheets: t(siGooglesheets), gmail: t(siGmail), drive: t(siGoogledrive),
  n8n: t(siN8n, true), // set the second argument to false once n8n is a tool you use confidently
  asana: t(siAsana), xero: t(siXero), gemini: t(siGooglegemini),
};
