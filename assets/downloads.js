'use strict';
(() => {
  const root=document.getElementById('download-list'), catalogue=document.getElementById('direct-app-list');
  if(!root&&!catalogue)return;
  const host='BeastLabX/downloads', labels={official:'Official Release',beta:'Beta',prototype:'Prototype','coming-soon':'Coming Soon'}, adLabels={none:'Free — No ads',ads:'Free — Contains ads',rewarded:'Free — Optional rewarded ads'};
  const el=(tag,value,cls)=>{const n=document.createElement(tag);if(value!==undefined)n.textContent=value;if(cls)n.className=cls;return n;};
  const local=v=>typeof v==='string'&&/^[A-Za-z0-9][A-Za-z0-9_./-]*$/.test(v)&&!v.includes('..');
  const slug=v=>typeof v==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(v);
  const scan=v=>{try{const u=new URL(v);return u.protocol==='https:'&&['virustotal.com','www.virustotal.com'].includes(u.hostname)?u.href:null;}catch{return null;}};
  const validRelease=r=>r&&slug(r.tag)&&slug(r.asset)&&/\.apk$/i.test(r.asset)&&typeof r.version==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&Number.isFinite(r.sizeBytes)&&r.sizeBytes>0&&scan(r.virusTotal)&&Array.isArray(r.notes);
  const validApp=a=>a&&typeof a.id==='string'&&/^[a-z0-9-]+$/.test(a.id)&&typeof a.name==='string'&&Object.hasOwn(labels,a.status)&&typeof a.description==='string'&&Array.isArray(a.releases);
  const ready=a=>a.status!=='coming-soon'&&a.signed===true&&local(a.privacy)&&local(a.terms)&&typeof a.minAndroid==='string'&&a.minAndroid.trim()&&validRelease(a.releases[0]);
  const url=r=>'https://github.com/'+host+'/releases/download/'+encodeURIComponent(r.tag)+'/'+encodeURIComponent(r.asset);
  const link=(label,href,cls)=>{const n=el('a',label,cls);n.href=href;return n;};
  const size=n=>(n/1000000).toLocaleString(undefined,{maximumFractionDigits:1})+' MB';
  const meta=(grid,label,value)=>{const d=el('div'),v=el('dd',value);d.append(el('dt',label),v);grid.append(d);return v;};
  const cache=new Map();
  function release(tag){
    if(!cache.has(tag))cache.set(tag,fetch('https://api.github.com/repos/'+host+'/releases/tags/'+encodeURIComponent(tag),{headers:{Accept:'application/vnd.github+json'},credentials:'omit'}).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json();}));
    return cache.get(tag);
  }
  function header(a){const h=el('header');if(local(a.icon)){const img=el('img');img.src=a.icon;img.alt='';img.loading='lazy';h.append(img);}else{const icon=el('span',a.name.split(/\s+/).filter(w=>/[A-Za-z]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase(),'download-icon');icon.setAttribute('aria-hidden','true');h.append(icon);}const t=el('div');t.append(el('h2',a.name),el('span',labels[a.status],'release-label '+a.status));h.append(t);return h;}
  function card(a){
    const n=el('article',undefined,'download-card');n.id=a.id;n.append(header(a),el('p',a.description));
    if(a.status==='coming-soon')return n;
    n.append(el('p',adLabels[a.ads]||'Free','download-notice'));
    if(a.status!=='official')n.append(el('p','Testing release: bugs, incomplete features or data loss are possible.','download-notice'));
    if(!ready(a)){n.append(el('p','APK pending publication. Version, compatibility and security information will be added before downloading is enabled.','download-notice'));const b=el('button','Download not available yet','button pending');b.type='button';b.disabled=true;n.append(b);return n;}
    const r=a.releases[0],g=el('dl',undefined,'download-meta');meta(g,'Version',r.version);meta(g,'Released',r.date);const sz=meta(g,'APK size',size(r.sizeBytes));meta(g,'Android',a.minAndroid+' or later');const count=meta(g,'Downloads (this version)','Checking…');n.append(g);
    const b=el('button','Checking download…','button pending');b.type='button';b.disabled=true;n.append(b);
    const links=el('div',undefined,'download-links');links.append(link('VirusTotal report',scan(r.virusTotal)),link('Privacy policy',a.privacy),link('Terms',a.terms),link('Install guide','#install'));n.append(links,el('p','Release APK signed by BeastLabX. Scan results do not guarantee safety.','download-notice'));
    const notes=el('details'),ul=el('ul');notes.append(el('summary','Release notes'));r.notes.forEach(x=>ul.append(el('li',String(x))));notes.append(ul);n.append(notes);
    const older=a.releases.slice(1,4).filter(validRelease);if(older.length){const d=el('details'),list=el('ul');d.append(el('summary','Previous versions'),el('p','Older versions may be unsupported or incompatible with saved data.'));older.forEach(o=>{const li=el('li');li.append(link(o.version+' · '+o.date+' · '+size(o.sizeBytes),url(o)),document.createTextNode(' · '),link('Security report',scan(o.virusTotal)));if(o.notes.length){const u=el('ul');o.notes.forEach(x=>u.append(el('li',String(x))));li.append(u);}list.append(li);});d.append(list);n.append(d);}
    // The manifest is the source of publication approval. The API supplies live counts.
    b.replaceWith(link('Download APK',url(r),'button primary'));
    release(r.tag).then(data=>{const asset=data.assets?.find(x=>x.name===r.asset);if(!asset)throw Error('Missing asset');count.textContent=Number.isFinite(asset.download_count)?asset.download_count.toLocaleString():'Unavailable';if(Number.isFinite(asset.size)&&asset.size>0)sz.textContent=size(asset.size);}).catch(()=>{count.textContent='Unavailable';});
    return n;
  }
  function preview(a){const n=el('article',undefined,'download-card');n.append(header(a),el('p',a.description));if(a.status!=='coming-soon')n.append(link(ready(a)?'View download':'View release information','downloads.html#'+a.id,'button secondary'));return n;}
  fetch('assets/downloads.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json();}).then(data=>{if(!Array.isArray(data.apps))throw Error('Invalid catalogue');const apps=data.apps.filter(validApp);if(root)root.replaceChildren(...(apps.length?apps.map(card):[el('p','No direct releases available yet.')]));if(catalogue)catalogue.replaceChildren(...(apps.length?apps.map(preview):[el('p','No direct releases available yet.')]));}).catch(()=>{for(const target of [root,catalogue])if(target)target.replaceChildren(el('p','The release catalogue is temporarily unavailable. Please try again or contact support.'));});
})();
