import {brands,parseToken,session,statuses,money} from './model.js';
import {apiOrigin} from './config.js';
const $=id=>document.getElementById(id);
let token, timer, stopped=false;
const retry=$('retry');
function failure(message) {$('status').textContent='Sessão indisponível';$('message').textContent=message;retry.hidden=false;}
async function refresh() {
  if(stopped || document.hidden) return;
  retry.hidden=true;
  try {
    const response=await fetch(`${apiOrigin}/api/checkouts/${encodeURIComponent(token)}`,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(10000)});
    if(!response.ok) throw new Error(response.status===404?'Esta cobrança não foi encontrada ou está indisponível.':'Não foi possível consultar a cobrança. Tente novamente.');
    const value=session(await response.json()), brand=brands[value.brandSlug];
    $('brand').textContent=brand.label; document.title=`${brand.label} · Checkout sandbox`; document.documentElement.style.setProperty('--accent',brand.color);
    $('amount').textContent=money(value.amountMinor);$('status').textContent=statuses[value.status];
    $('message').textContent=value.status==='pending'?'Cobrança de demonstração. Nenhum código PIX real foi emitido.':'Estado recebido do motor no ambiente de testes.';
    if(value.status!=='pending') {stopped=true;clearInterval(timer);}
  } catch(error) {failure(error instanceof Error?error.message:'Não foi possível consultar a cobrança.');}
}
try {
  token=parseToken(location.search,location.hash);
  // Remove query capability from browser address/history after accepting legacy query links.
  if(location.search) history.replaceState(null,'',`${location.pathname}#token=${token}`);
  await refresh(); if(!stopped) timer=setInterval(refresh,5000);
} catch(error) {failure(error.message);retry.hidden=true;}
retry.addEventListener('click',refresh);
document.addEventListener('visibilitychange',()=>{if(!document.hidden && token) void refresh();});
window.addEventListener('pagehide',()=>clearInterval(timer));
