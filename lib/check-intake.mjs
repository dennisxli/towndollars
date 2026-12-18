import {writeFeedback} from "../lib/feedback.mjs";
import {writeBoard} from '../lib/board.mjs';
// Fail closed if the private write-only connection is unavailable during publication.
// No contact record is submitted. The null operation purges expired requests only.
import {write} from './openings.mjs';
if(process.env.VERCEL_ENV==='production'){
  if(!process.env.CRON_SECRET)throw Error('Missing cleanup configuration');
  try{await write(null);await writeBoard(null);await writeFeedback(null)}catch{throw Error('Opening notification storage check failed')}
  console.log('Opening storage ready');
}
