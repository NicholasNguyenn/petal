import { arrange } from './model.js';
import { settle } from './settle.js';
import { roundedArrangement } from './dome.js';
self.onmessage = ({ data }) => {
  try {
    const result = data.loose ? (data.rounded ? roundedArrangement : settle)(data.flowers) : arrange(data.flowers);
    self.postMessage({ result });
  } catch (error) { self.postMessage({ error: error.message }); }
};
