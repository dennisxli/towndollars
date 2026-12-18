// Verify a private download locally. A digest detects changed bytes, not authorship.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

function read(path){
  const content=readFileSync(path,"utf8").trim();
  const saved=JSON.parse(content.startsWith("{")?content:content.split("\n").at(-1));
  const {sha256,...payload}=saved;
  assert(sha256===createHash("sha256").update(JSON.stringify(payload)).digest("hex"),"Checksum mismatch");
  assert(saved.checked===true && saved.kind==="Anonymous disclosure acknowledgment","Not a customer acknowledgment");
  return saved;
}
const [privateCopy,visitorCopy]=process.argv.slice(2);
if(!privateCopy)throw Error('Supply the private JSON file and optionally the visitor copy');
const stored=read(privateCopy);
if(visitorCopy)assert.deepEqual(stored,read(visitorCopy),"Different records");
console.log("Checksum valid.",visitorCopy?"The records agree.":"","Identity unverified.");
