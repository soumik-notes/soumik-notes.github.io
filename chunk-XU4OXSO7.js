var o=a=>a.map||Array.from({length:a.sizes?.length||a.pages},(t,e)=>({k:e,s:a.kind==="pdf"?e:null})),n=a=>Math.max(a+1,Date.now()*1e3+Math.floor(Math.random()*1e3));export{o as a,n as b};
