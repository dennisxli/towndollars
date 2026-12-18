import {writeBoard} from '../lib/board.mjs';
import {write} from '../lib/openings.mjs';
export default async function expire(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='GET'||process.env.VERCEL_ENV!=='production'||!process.env.CRON_SECRET||
     req.headers.authorization!=='Bearer '+process.env.CRON_SECRET)return res.status(403).end();
  try{await write(null);await writeBoard(null);res.status(204).end()}catch{res.status(503).end()}
}
