const http=require('http');
http.createServer((req,res)=>{let b='';req.on('data',d=>b+=d);req.on('end',()=>{
  const j=JSON.parse(b); const sys=j.messages[0].content;
  const sections=[...sys.matchAll(/^([A-Z ]+):/gm)].map(m=>m[1]).join('+');
  console.log(`MOCK model=${j.model} max_tokens=${j.max_tokens} sys_chars=${sys.length} (~${Math.round(sys.length/4)} tok) msgs=${j.messages.length} sections=[${sections}]`);
  res.writeHead(200,{'Content-Type':'text/event-stream'});
  if(j.model==='empty:free'){res.write('data: {"model":"mock/empty","choices":[{"delta":{"role":"assistant"}}]}\n\n');return res.end('data: [DONE]\n\n')}
  res.write(': OPENROUTER PROCESSING\n\n');
  const chunks=['Short ','mock ','answer.'];
  chunks.forEach((t,i)=>res.write('data: '+JSON.stringify({model:'mock/llama-3.3-70b-instruct:free',choices:[{delta:{content:t}}]})+'\n\n'));
  res.write('data: '+JSON.stringify({model:'mock/llama-3.3-70b-instruct:free',choices:[{delta:{}}],usage:{prompt_tokens:612,completion_tokens:14}})+'\n\n');
  res.end('data: [DONE]\n\n');
});}).listen(4010);
