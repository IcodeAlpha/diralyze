import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-policy-briefs.ts';
import '@/ai/flows/suggest-responses-to-inquiries.ts';
import '@/ai/flows/suggest-feedback-subject.ts';
