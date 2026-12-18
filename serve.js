const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||'site'),port=+process.argv[3]||3100;
const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.mp3':'audio/mpeg','.mp4':'video/mp4','.json':'application/json','.ics':'text/calendar'};
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';
 let p=path.join(root,u);if(!p.startsWith(root)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){p=path.join(root,'index.html');if(u.startsWith('/_next')){r.writeHead(404);return r.end()}}
 r.writeHead(200,{'content-type':types[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(r)}).listen(port,()=>console.log('up',port));
