const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
const enc=new TextEncoder();
async function sign(secret,data){const k=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);const s=await crypto.subtle.sign('HMAC',k,enc.encode(data));return [...new Uint8Array(s)].map(b=>b.toString(16).padStart(2,'0')).join('')}
async function mk(env){const exp=Date.now()+12*3600*1000;return exp+'.'+await sign(env.ADMIN_PASSWORD,'t'+exp)}
async function ok(env,req){if(!env.ADMIN_PASSWORD)return false;const t=(req.headers.get('Authorization')||'').replace('Bearer ','');const [e,s]=t.split('.');if(!e||!s||+e<Date.now())return false;return s===await sign(env.ADMIN_PASSWORD,'t'+e)}
async function init(db){await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS works(id INTEGER PRIMARY KEY AUTOINCREMENT,title_en TEXT,title_ar TEXT,desc_en TEXT,desc_ar TEXT,tag_en TEXT,tag_ar TEXT,url TEXT,sort INTEGER DEFAULT 10,published INTEGER DEFAULT 1)"),db.prepare("CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,contact TEXT,message TEXT,lang TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP)")])}
const t=(v,n)=>String(v==null?'':v).slice(0,n);
export async function onRequest({request,env}){
 const u=new URL(request.url),p=u.pathname.replace(/^\/api\/?/,''),m=request.method;
 if(!env.DB)return J({error:'db'},500);
 try{await init(env.DB);
 if(p==='works'&&m==='GET'){const r=await env.DB.prepare('SELECT * FROM works WHERE published=1 ORDER BY sort,id').all();return J(r.results.map(w=>({...w,published:true})))}
 if(p==='contact'&&m==='POST'){const b=await request.json();const n=t(b.name,120).trim(),c=t(b.contact,160).trim(),g=t(b.message,3000).trim();if(!n||!c||!g)return J({error:'invalid'},400);await env.DB.prepare('INSERT INTO messages(name,contact,message,lang) VALUES(?,?,?,?)').bind(n,c,g,t(b.lang,4)).run();return J({ok:true})}
 if(p==='login'&&m==='POST'){const b=await request.json();if(env.ADMIN_PASSWORD&&b.password===env.ADMIN_PASSWORD)return J({access_token:await mk(env)});return J({error:'denied'},401)}
 if(p.startsWith('admin/')){if(!await ok(env,request))return J({error:'auth'},401);const id=+u.searchParams.get('id');
  if(p==='admin/works'){
   if(m==='GET'){const r=await env.DB.prepare('SELECT * FROM works ORDER BY sort,id').all();return J(r.results.map(w=>({...w,published:!!w.published})))}
   if(m==='DELETE'){await env.DB.prepare('DELETE FROM works WHERE id=?').bind(id).run();return J({ok:true})}
   if(m==='POST'||m==='PUT'){const b=await request.json();const v=[t(b.title_en,200),t(b.title_ar,200),t(b.desc_en,1000),t(b.desc_ar,1000),t(b.tag_en,40),t(b.tag_ar,40),/^https?:\/\//i.test(b.url)?t(b.url,500):'',+b.sort||10,b.published?1:0];
    if(m==='POST')await env.DB.prepare('INSERT INTO works(title_en,title_ar,desc_en,desc_ar,tag_en,tag_ar,url,sort,published) VALUES(?,?,?,?,?,?,?,?,?)').bind(...v).run();
    else await env.DB.prepare('UPDATE works SET title_en=?,title_ar=?,desc_en=?,desc_ar=?,tag_en=?,tag_ar=?,url=?,sort=?,published=? WHERE id=?').bind(...v,id).run();return J({ok:true})}}
  if(p==='admin/messages'){
   if(m==='GET'){const r=await env.DB.prepare('SELECT * FROM messages ORDER BY id DESC LIMIT 200').all();return J(r.results)}
   if(m==='DELETE'){await env.DB.prepare('DELETE FROM messages WHERE id=?').bind(id).run();return J({ok:true})}}}
 return J({error:'not found'},404)}catch(e){return J({error:'server'},500)}}
