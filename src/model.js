export const brands=Object.freeze({pagarpix:{label:'PagarPix',color:'#0c776b'},pixbrasil:{label:'PixBrasil',color:'#136c43'},nexpay:{label:'NexPay',color:'#3c52a4'},atlaspay:{label:'AtlasPay',color:'#0d6e78'}});
export function parseToken(search,hash) {
  // Fragment avoids transmitting the capability in page-server query logs.
  const token=new URLSearchParams(hash.replace(/^#/, '')).get('token') ?? new URLSearchParams(search).get('token');
  if(!token || !/^chk_[a-f0-9]{64}$/.test(token)) throw new Error('Link de cobrança inválido ou incompleto.');
  return token;
}
export function session(value) {
  if(!value || typeof value!=='object' || !(typeof value.brandSlug==='string' && Object.hasOwn(brands,value.brandSlug)) || value.mode!=='sandbox' || value.currency!=='BRL' || !Number.isSafeInteger(value.amountMinor) || value.amountMinor<=0 || value.amountMinor>1e12 || !['pending','paid','expired','cancelled','failed','refunded'].includes(value.status) || value.paymentCode!==null) throw new Error('A resposta do motor não é compatível com este checkout sandbox.');
  return value;
}
export const statuses=Object.freeze({pending:'Aguardando confirmação',paid:'Pagamento simulado confirmado',expired:'Cobrança expirada',cancelled:'Cobrança cancelada',failed:'Falha na cobrança',refunded:'Reembolso simulado confirmado'});
export const money=value=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(value/100);
