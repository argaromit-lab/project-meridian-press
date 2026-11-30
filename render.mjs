/* Development reproduction only. The grader runs the standard-library main.py. */
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';

const require=createRequire(import.meta.url);
const sharp=require('sharp');
const root=path.dirname(fileURLToPath(import.meta.url));
const helper=process.env.MAKEFUN_RENDER_HELPER||'G:/bounties/fast-render.mjs';
const stage=path.join(root,'.makefun-kit','reproduce-stage.png');
const target=path.resolve(process.argv[2]||path.join(root,'entry.png'));
fs.mkdirSync(path.dirname(stage),{recursive:true});
const command=spawnSync(process.execPath,[
  '--experimental-loader',pathToFileURL(path.join(root,'global-modules.mjs')).href,helper,
  path.join(root,'index.html'),stage,'infographic'
],{cwd:root,encoding:'utf8'});
if(command.status!==0)throw new Error(command.stderr||command.stdout||'Shared render helper failed');
const pixels=fs.readFileSync(stage);
const exported=await sharp(pixels).png({palette:true,colours:256,dither:0,compressionLevel:9,effort:10}).toBuffer();
if(exported.length>=350000)throw new Error('The reproduced image exceeds the 350000-byte target');
fs.writeFileSync(target,exported);
fs.unlinkSync(stage);
console.log(JSON.stringify({file:target,bytes:exported.length,sha256:crypto.createHash('sha256').update(exported).digest('hex')}));
