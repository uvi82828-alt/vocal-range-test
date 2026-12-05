const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function handleApi(request,env){
 const url=new URL(request.url),path=url.pathname;
 if(!path.startsWith('/api/')) return null;
 if(path==='/api/contact' && request.method==='POST'){
  let body; try {body=await request.json()}catch{return json({error:'invalid_request'},400)}
  if(typeof body.email!=='string'||!/^\S+@\S+\.\S+$/.test(body.email)||typeof body.message!=='string'||!body.message.trim()||body.message.length>10000) return json({error:'invalid_request'},400);
  if(!env.DB)return json({error:'service_unavailable'},503);
  try{const id='msg_'+Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join(''); await env.DB.prepare('INSERT INTO shipsite_contact_messages (id,path,payload,created_at) VALUES (?,?,?,?)').bind(id,'/contact/',JSON.stringify({email:body.email,message:body.message,name:typeof body.name==='string'?body.name:''}),new Date().toISOString()).run();return json({ok:true,id})}catch{return json({error:'service_unavailable'},503)}
 }
 if(path==='/api/auth/config') return json({sign_in_ready:false});
 if(path==='/api/auth/google/start') return request.headers.get('accept')?.includes('text/html')?Response.redirect(new URL('/',request.url),302):json({error:'google_auth_not_configured'},409);
 if(path==='/api/results'||path.startsWith('/api/results/'))return json({error:'unauthenticated'},401);
 if(path==='/api/pay/plan')return json({plan:'free',plans:{free:{comparison_limit:2},progress:{comparison_limit:12}}});
 if(path==='/api/pay/status')return json({keysBound:false,mode:'test'});
 if(path==='/api/pay/checkout'||path==='/api/pay/portal'||path==='/api/pay/return')return Response.redirect(new URL('/pricing/',request.url),302);
 if(path==='/api/pay/webhook')return json({error:'payment_not_connected'},503);
 return json({error:'not_found'},404);
}
