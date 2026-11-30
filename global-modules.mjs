/* Resolve the user's already installed global rendering packages for ESM. */
import {createRequire} from 'node:module';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const require=createRequire(import.meta.url);
export async function resolve(specifier,context,nextResolve){
  try{return await nextResolve(specifier,context);}
  catch(error){
    if(error.code!=='ERR_MODULE_NOT_FOUND'||!['playwright','sharp'].includes(specifier))throw error;
    const entry=specifier==='playwright'
      ?path.join(path.dirname(require.resolve('playwright/package.json')),'index.mjs')
      :require.resolve(specifier);
    return {url:pathToFileURL(entry).href,shortCircuit:true};
  }
}
