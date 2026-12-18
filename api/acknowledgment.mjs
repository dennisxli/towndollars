import { put, get } from '@vercel/blob';
import { handler } from '../lib/acknowledgment.mjs';

export default handler({put,get});
