import {validate} from '../tools/coverage.mjs';
console.log(validate().map(r=>[r.lang,r.keys,r.coverage]));
