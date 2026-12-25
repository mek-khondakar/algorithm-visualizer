export function parseArray(text){let parts=text.split(',').map(x=>x.trim());let a=parts.map(Number);if(parts.some(x=>!x)||a.length<2||a.length>24||a.some(n=>!Number.isInteger(n)||n<1||n>99))throw new Error('Enter 2–24 whole numbers between 1 and 99.');return a;}
export function framesFor(kind,input,target=42){
 if(!['bubble','selection','insertion','binary'].includes(kind))throw Error('Unknown algorithm');
 const a=[...input],frames=[],settled=new Set();let comparisons=0,swaps=0;
 const frame=(message,active=[],done=[...settled],found=null)=>frames.push({values:[...a],active,settled:done,comparisons,swaps,message,found});
 const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]];swaps++;};
 if(kind==='binary'){a.sort((x,y)=>x-y);frame('Binary search requires sorted values. Searching for '+target+'.');let lo=0,hi=a.length-1;while(lo<=hi){let m=Math.floor((lo+hi)/2);comparisons++;frame('Compare target '+target+' with '+a[m]+' at index '+m+'.',[m]);if(a[m]===target){frame('Found '+target+' at index '+m+'.',[],[m],m);return frames;}if(a[m]<target){lo=m+1;frame('Target is larger. Continue in the right half.',Array.from({length:Math.max(0,hi-lo+1)},(_,i)=>lo+i));}else{hi=m-1;frame('Target is smaller. Continue in the left half.',Array.from({length:Math.max(0,hi-lo+1)},(_,i)=>lo+i));}}frame('Target '+target+' was not found.',[],[],-1);return frames;}
 frame('Initial array. Press Play or Step to begin.');
 if(kind==='bubble'){for(let end=a.length-1;end>0;end--){let changed=false;for(let i=0;i<end;i++){comparisons++;frame('Compare '+a[i]+' and '+a[i+1]+'.',[i,i+1]);if(a[i]>a[i+1]){swap(i,i+1);changed=true;frame('Swap neighboring values.',[i,i+1]);}}settled.add(end);frame('Largest remaining value is in its final position.',[],[...settled]);if(!changed)break;}}
 if(kind==='selection'){for(let i=0;i<a.length-1;i++){let min=i;for(let j=i+1;j<a.length;j++){comparisons++;frame('Compare current minimum '+a[min]+' with '+a[j]+'.',[min,j]);if(a[j]<a[min]){min=j;frame('New minimum: '+a[min]+'.',[min]);}}if(min!==i){swap(i,min);frame('Move the minimum to index '+i+'.',[i,min]);}settled.add(i);frame('Position '+i+' is settled.',[],[...settled]);}}
 if(kind==='insertion'){for(let i=1;i<a.length;i++){let j=i;while(j>0){comparisons++;frame('Compare '+a[j-1]+' and '+a[j]+'.',[j-1,j]);if(a[j-1]<=a[j])break;swap(j-1,j);frame('Move value left into the sorted prefix.',[j-1,j]);j--;}frame('First '+(i+1)+' values are in sorted order.',[],Array.from({length:i+1},(_,k)=>k));}}
 frame('Sorted! All values are in ascending order.',[],a.map((_,i)=>i));return frames;
}
