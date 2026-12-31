const test=require('node:test'),assert=require('node:assert/strict');const {launch,openPage}=require('./helpers.cjs');
let b;test.before(async()=>{b=await launch()});test.after(()=>b.close());
const run=async(meta,mime,kind='video')=>{const p=await openPage(b);const r=await p.evaluate(async([meta,mime,kind])=>{fetch=async()=>response(mime,null,'abc',200);let thrown=null;try{downloads[kind]('https://web.telegram.org/k/stream/'+encodeURIComponent(JSON.stringify(meta)))}catch(e){thrown=e.message}await settle();return{name:saved[0]?.name,thrown}},[meta,mime,kind]);await p.close();return r};
const cases=[
 ['program with made-up video type',{fileName:'clip.exe'},'video/x-foo','clip.bin'],
 ['web page with made-up type',{fileName:'clip.html'},'video/x-foo','clip.bin'],
 ['double extension',{fileName:'a.mp4.scr'},'video/x-foo','a.mp4.bin'],
 ['reversed text',{fileName:'photo\u202egpj.exe'},'image/x-foo','photogpj.bin','image'],
 ['reversed text, known type',{fileName:'x\u202e4pm.mp4'},'video/mp4','x4pm.mp4'],
 ['hidden char in extension',{fileName:'a.e\u200bxe'},'video/x-foo','a.bin'],
 ['scriptable svg',{fileName:'pic.svg'},'image/svg+xml','pic.bin','image'],
 ['Windows device name',{fileName:'CON.mp4'},'video/mp4','_CON.mp4'],
 ['device name with tail',{fileName:'nul.x.mp4'},'video/mp4','_nul.x.mp4'],
 ['path traversal',{fileName:'../../a/b.mp4'},'video/mp4','_.._a_b.mp4'],
 ['hidden dotfile',{fileName:'.bashrc.mp4'},'video/mp4','bashrc.mp4'],
 ['prototype key as type',{fileName:'ok.mp4',mimeType:'constructor'},'video/mp4','ok.mp4'],
 ['number as type',{fileName:'ok.mp4',mimeType:5},'video/mp4','ok.mp4'],
 ['Bangla name kept',{fileName:'আমার ভিডিও.mp4'},'video/mp4','আমার ভিডিও.mp4'],
 ['real 3gp kept',{fileName:'old.3gp'},'video/3gpp','old.3gp'],
];
for(const[n,m,t,e,k]of cases)test(n,async()=>{const r=await run(m,t,k);assert.deepEqual(r,{name:e,thrown:null})});
test('very long names are cut',async()=>{const r=await run({fileName:'ভ'.repeat(500)+'.mp4'},'video/mp4');assert(Buffer.byteLength(r.name||'')<=184&&/\.mp4$/.test(r.name),r.name?.length+' chars')});
test('other sites are never contacted',async()=>{const p=await openPage(b);const r=await p.evaluate(async()=>{for(const u of['https://evil.example/a.mp4','http://web.telegram.org/a.mp4','file:///etc/passwd','//evil.example/x','blob:https://evil.example/1'])downloads.video(u);await settle();return requests.length});await p.close();assert.equal(r,0)});
test('blob and data media still work',async()=>{const p=await openPage(b);const r=await p.evaluate(async()=>{downloads.video('blob:https://web.telegram.org/1');downloads.video('data:video/mp4;base64,AAAA');await settle();return requests.length});await p.close();assert.equal(r,2)});
test('second copy does nothing',async()=>{const p=await openPage(b);await require('./helpers.cjs').installScript(p);assert.equal(await p.locator('#tel-downloader-progress-bar-container').count(),1);await p.close()});
