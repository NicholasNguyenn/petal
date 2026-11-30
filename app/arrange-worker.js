import { arrange } from './model.js';
self.onmessage=({data})=>{
  try{self.postMessage({result:arrange(data.flowers)});}
  catch(error){self.postMessage({error:error.message});}
};
