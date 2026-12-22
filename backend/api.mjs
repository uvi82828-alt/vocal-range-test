import {waffoStatus,waffoCheckout} from './waffo.mjs';
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
const cookie=(r,n)=>r.headers.get('Cookie')?.match(new RegExp('(?:^|;\\s*)'+n+'=([^;]+)'))?.[1];
const redirect=(u,status=302)=>Response.redirect(u,status);
const digest=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),b=>b.toString(16).padStart(2,'0')).join('');
const oauthCookieName=state=>'shipsite_oauth_'+state.replace(/-/g,'');
function signInRedirect(request, returnTo){return redirect(new URL('/api/auth/google/start?returnTo='+encodeURIComponent(returnTo),request.url));}
async function session(request,env){const raw=cookie(request,'shipsite_session');if(!raw||!env.DB)return null;let token;try{token=decodeURIComponent(raw)}catch{return null}const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),b=>b.toString(16).padStart(2,'0')).join('');try{return await env.DB.prepare('SELECT s.user_sub,s.user_email,u.name,u.picture FROM shipsite_sessions s LEFT JOIN shipsite_users u ON u.sub=s.user_sub WHERE s.token_hash=? AND s.expires_at>?').bind(hash,new Date().toISOString()).first()}catch{return null}}
const limits={free:{tests_per_month:1000000,saved_results_per_month:0,comparisons_per_month:0},progress:{tests_per_month:1000000,saved_results_per_month:30,comparisons_per_month:1,comparison_basis:'latest_two_saved_results'}};
export async function handleApi(request,env){
 const url=new URL(request.url),path=url.pathname;if(!path.startsWith('/api/'))return null;
 if(path==='/api/auth/config')return json({sign_in_ready:Boolean(env.GOOGLE_CLIENT_ID&&env.GOOGLE_CLIENT_SECRET)});
 if(path==='/api/auth/google/start') {if(!env.GOOGLE_CLIENT_ID||!env.GOOGLE_CLIENT_SECRET)return request.headers.get('accept')?.includes('text/html')?redirect(new URL('/?sign_in=google_auth_not_configured',url)):json({error:'google_auth_not_configured'},409);if(!env.DB)return json({error:'auth_storage_unavailable'},503);const state=crypto.randomUUID(),proof=crypto.randomUUID()+crypto.randomUUID(),to=url.searchParams.get('returnTo')||'/',valid=to.startsWith('/')&&!to.startsWith('//')?to:'/';await env.DB.prepare('INSERT INTO shipsite_oauth_states (state_hash,proof_hash,return_to,expires_at) VALUES (?,?,?,?)').bind(await digest(state),await digest(proof),valid,Date.now()+600000).run();const headers=new Headers({Location:'https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:env.GOOGLE_CLIENT_ID,redirect_uri:new URL('/api/auth/google/callback',url).href,response_type:'code',scope:'openid email profile',state,access_type:'online'})});headers.append('Set-Cookie',`${oauthCookieName(state)}=${proof}; Path=/api/auth/google/callback; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);return new Response(null,{status:302,headers});}
 if(path==='/api/auth/google/callback'){const state=url.searchParams.get('state'),code=url.searchParams.get('code'),proof=cookie(request,oauthCookieName(state||''));if(!code||!state||!proof||!env.DB)return redirect(new URL('/?sign_in=oauth_error',url));const row=await env.DB.prepare('DELETE FROM shipsite_oauth_states WHERE state_hash=? AND proof_hash=? AND expires_at>? RETURNING return_to').bind(await digest(state),await digest(proof),Date.now()).first();if(!row)return redirect(new URL('/?sign_in=oauth_error',url));const returnTo=row.return_to;try{const tokenResponse=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({code,client_id:env.GOOGLE_CLIENT_ID,client_secret:env.GOOGLE_CLIENT_SECRET,redirect_uri:new URL('/api/auth/google/callback',url).href,grant_type:'authorization_code'})});if(!tokenResponse.ok)throw Error();const tokens=await tokenResponse.json();const infoResponse=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:`Bearer ${tokens.access_token}`}});if(!infoResponse.ok)throw Error();const info=await infoResponse.json();if(!info.sub||!info.email||!env.DB)throw Error();await env.DB.prepare('INSERT INTO shipsite_users (sub,email,name,picture) VALUES (?,?,?,?) ON CONFLICT(sub) DO UPDATE SET email=excluded.email,name=excluded.name,picture=excluded.picture').bind(info.sub,info.email,info.name||null,info.picture||null).run();const token=crypto.randomUUID()+crypto.randomUUID(),hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),b=>b.toString(16).padStart(2,'0')).join(''),expires=new Date(Date.now()+30*86400000).toISOString();await env.DB.prepare('INSERT INTO shipsite_sessions (token_hash,user_sub,user_email,expires_at) VALUES (?,?,?,?)').bind(hash,info.sub,info.email,expires).run();const headers=new Headers({Location:new URL(returnTo,url)});headers.append('Set-Cookie',`shipsite_session=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`);headers.append('Set-Cookie','shipsite_session_hint=1; Path=/; Secure; SameSite=Lax; Max-Age=2592000');headers.append('Set-Cookie','shipsite_oauth_state=; Path=/api/auth; Max-Age=0; HttpOnly; Secure; SameSite=Lax');return new Response(null,{status:302,headers})}catch{return redirect(new URL('/?sign_in=oauth_error',url))}}
 if(path==='/api/auth/me'){const s=await session(request,env);if(!s)return json({error:'unauthenticated'},401);const plan=await env.DB.prepare('SELECT tier_id FROM shipsite_entitlements WHERE user_sub=? AND status=?').bind(s.user_sub,'active').first().catch(()=>null);return json({signedIn:true,user:{email:s.user_email,name:s.name||null,picture:s.picture||null},plan:plan?.tier_id||'free',subscription:Boolean(plan)})}
 if(path==='/api/auth/logout'&&request.method==='POST')return new Response(JSON.stringify({ok:true}),{headers:{'Content-Type':'application/json','Set-Cookie':'shipsite_session=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Lax, shipsite_session_hint=; Path=/; Max-Age=0; Secure; SameSite=Lax'}});
 if(path==='/api/pay/plan'){const s=await session(request,env);if(s){const ent=await env.DB.prepare('SELECT tier_id,status FROM shipsite_entitlements WHERE user_sub=? AND status=?').bind(s.user_sub,'active').first().catch(()=>null);return json({paid:Boolean(ent),plan:ent?.tier_id||null,limits:limits[ent?.tier_id]||limits.free,used:{comparisons_per_month:0},plans:limits})}return json({paid:false,plan:null,limits:limits.free,used:{comparisons_per_month:0},plans:limits})}
 if(path==='/api/pay/status')return waffoStatus(env);
 if(path==='/api/pay/checkout'){const s=await session(request,env);if(!s)return request.headers.get('accept')?.includes('text/html')?signInRedirect(request,url.pathname+url.search):json({error:'unauthenticated'},401);const plan=url.searchParams.get('plan');if(plan!=='progress')return json({error:'unknown_plan'},400);try{return redirect(await waffoCheckout(env,plan,s.user_sub,request))}catch{return json({error:'payment_not_connected'},503)}}
 if(path==='/api/pay/portal'){const s=await session(request,env);if(!s)return request.headers.get('accept')?.includes('text/html')?signInRedirect(request,url.pathname+url.search):json({error:'unauthenticated'},401);return request.headers.get('accept')?.includes('text/html')?redirect(new URL('/account/?billing=manage',url)):json({error:'portal_not_available'},503)}
 if(path==='/api/pay/return'){if(url.searchParams.get('success')==='1'&&await session(request,env))return redirect(new URL('/account/?payment=return',url));return redirect(new URL('/pricing/?payment=return',url))}
 if(path==='/api/pay/webhook')return json({error:'webhook_not_implemented'},503);
 if(path==='/api/results'||path.startsWith('/api/results/'))return json({error:'unauthenticated'},401);
 if(path==='/api/contact'&&request.method==='POST'){
  if(!env.DB)return json({error:'storage_unavailable'},503);
  try{
   const body=await request.json();
   const name=typeof body?.name==='string'?body.name.trim().slice(0,200):'';
   const email=typeof body?.email==='string'?body.email.trim().slice(0,320):'';
   const message=typeof body?.message==='string'?body.message.trim().slice(0,10000):'';
   if(!name||!/^\S+@\S+\.\S+$/.test(email)||!message)return json({error:'invalid_message'},400);
   const id=`msg_${Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('')}`;
   await env.DB.prepare('INSERT INTO shipsite_contact_messages (id,path,payload,created_at) VALUES (?,?,?,?)').bind(id,'/contact/',JSON.stringify({name,email,message}),new Date().toISOString()).run();
   return json({ok:true},201);
  }catch{return json({error:'storage_failed'},500)}
 }
 if(path==='/api/_site/events'&&request.method==='POST'){
  if(!env.DB){try{const body=await request.json();if(typeof body?.name!=='string'||!/^[a-z][a-z0-9_]{1,39}$/.test(body.name)||typeof body.path!=='string'||!body.path.startsWith('/'))return json({error:'invalid_event'},400);return json({ok:true,stored:false},202)}catch{return json({error:'invalid_event'},400)}}
  try{
   const body=await request.json();
   const name=typeof body?.name==='string'?body.name:'';
   const eventPath=typeof body?.path==='string'?body.path:'';
   const props=body?.props&&typeof body.props==='object'&&!Array.isArray(body.props)?body.props:{};
   if(!/^[a-z][a-z0-9_]{1,39}$/.test(name)||!eventPath.startsWith('/')||eventPath.length>512)return json({error:'invalid_event'},400);
   const safeProps=JSON.stringify(Object.fromEntries(Object.entries(props).filter(([k,v])=>/^[a-zA-Z0-9_-]{1,64}$/.test(k)&&(typeof v==='string'||typeof v==='number'||typeof v==='boolean')).slice(0,32)));
   const id=`evt_${Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('')}`;
   const sid=typeof body?.sid==='string'&&/^[0-9a-f]{16}$/.test(body.sid)?body.sid:null;
   await env.DB.prepare('INSERT INTO shipsite_events (id,name,path,props,occurred_at,sid) VALUES (?,?,?,?,?,?)').bind(id,name,eventPath,safeProps,new Date().toISOString(),sid).run();
   return json({ok:true,stored:true},202);
  }catch{return json({ok:false,stored:false},202)}
  }
  return json({error:'not_found'},404);
}
