/* FormCoach — bulut senkronu
   Uygulama kendi alan adında (Cloudflare Workers) çalışırken /api uç noktalarını kullanır.
   Önizleme ortamında /api yoktur: senkron kendiliğinden kapalı kalır, her şey bu tarayıcıda çalışır. */
const Cloud = {
  KEYS:['profile','checkins','analyses','flags','sessions'],
  enabled:false, user:null, timers:{}, lastError:null,
  async api(path, opts={}){
    const r = await fetch('/api'+path, {credentials:'same-origin', ...opts,
      headers:{'content-type':'application/json','x-fc':'1', ...(opts.headers||{})}});
    const ct = r.headers.get('content-type')||'';
    if(!ct.includes('application/json')) throw Object.assign(new Error('API yok'),{noApi:true});
    const data = await r.json();
    if(!r.ok) throw Object.assign(new Error(data.error||'Hata'),{status:r.status});
    return data;
  },
  async init(){
    try{ const d = await this.api('/me'); this.enabled=true; this.user=d.user; if(this.user) return await this.pull(); }
    catch(e){ this.enabled = !e.noApi && this.enabled; }
    return false;
  },
  /* Sunucu ve yerel veriden hangisi yeniyse o kazanır */
  async pull(){
    let changed=false;
    const remote = await this.api('/data');
    for(const k of this.KEYS){
      const r = remote[k], lt = Store.ts(k);
      if(r && r.updated_at > lt){ Store.set(k, r.value, true); Store.setTs(k, r.updated_at); changed=true; }
      else if(lt && (!r || lt > r.updated_at)) this.queue(k, 0);
    }
    return changed;
  },
  queue(k, delay=1200){
    if(!this.user || !this.KEYS.includes(k)) return;
    clearTimeout(this.timers[k]);
    this.timers[k] = setTimeout(()=>this.push(k), delay);
  },
  async push(k){
    try{
      const r = await this.api('/data/'+k, {method:'PUT', body:JSON.stringify({value:Store.get(k, ['checkins','analyses','sessions'].includes(k)?[]:{}), updated_at:Store.ts(k)||Date.now()})});
      Store.setTs(k, r.updated_at); this.lastError=null;
    }catch(e){ this.lastError=e.message; if(typeof onCloudError==='function') onCloudError(e); }
  },
  async auth(kind, email, password, consent){
    const d = await this.api('/'+kind, {method:'POST', body:JSON.stringify({email, password, consent})});
    this.user = d.user;
    const changed = await this.pull();
    return changed;
  },
  async logout(){ try{ await this.api('/logout',{method:'POST'}); }catch(e){} this.user=null; },
  async refreshMe(){ try{ const d=await this.api('/me'); this.user=d.user; }catch(e){} },
  async remove(password){ await this.api('/me',{method:'DELETE', body:JSON.stringify({password})}); this.user=null; }
};

/* Akıllı saat / platform bağlantıları */
const Wear = {
  info:null, data:null, loading:false,
  async load(){
    if(!Cloud.user) return;
    this.loading=true;
    try{ this.info = await Cloud.api('/wearables'); if(this.info.connections.length) this.data = await Cloud.api('/wearables/summary'); }
    catch(e){ this.info = this.info || {providers:{}, connections:[]}; }
    this.loading=false;
  },
  connected(p){ return !!(this.info && this.info.connections.some(c=>c.provider===p)); },
  configured(p){ return !!(this.info && this.info.providers[p]); },
  async disconnect(p){ await Cloud.api('/connect/'+p, {method:'DELETE'}); await this.load(); }
};
