/* 10k embed v2 — 1 line on client site, config lives on OUR Pages hosting.
   Usage: <script src="https://heyitschien.github.io/10k/embed.js" data-business="auto-pauls"></script>
   The client's 10 answers live at /configs/<id>.json — we edit that file, their site updates instantly. No redeploy on their end. */
(function(){var s=document.currentScript, bid=(s&&s.getAttribute('data-business'))||'auto-pauls';
var host='https://heyitschien.github.io/10k';
var box=document.createElement('div');box.style.cssText='position:fixed;bottom:16px;right:16px;z-index:9999;font-family:system-ui,sans-serif';
box.innerHTML='<button id="k10open" style="background:#111;color:#fff;border:0;border-radius:24px;padding:14px 18px;cursor:pointer">Chat — book in 30s</button><div id="k10p" style="display:none;width:300px;background:#fff;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,.3);overflow:hidden"><div id="k10h" style="background:#111;color:#fff;padding:10px;font-size:14px">Chat</div><div id="k10c" style="height:220px;overflow:auto;padding:10px;font-size:14px"></div><div style="display:flex;border-top:1px solid #ddd"><input id="k10i" placeholder="Type here…" style="flex:1;border:0;padding:10px"><button id="k10s" style="border:0;background:#111;color:#fff;padding:10px 14px">Send</button></div></div>';
document.body.appendChild(box);
var cfg=null;fetch(host+'/configs/'+bid+'.json').then(function(r){return r.json()}).then(function(j){cfg=j;document.getElementById('k10h').textContent=j.business}).catch(function(){cfg={greet:'Hi! How can we help?',rules:[],fallback:'Leave name + phone, we confirm shortly.'};say(cfg.greet)});
function say(t){var d=document.createElement('div');d.style.margin='6px 0';d.textContent=t;document.getElementById('k10c').appendChild(d)}
function ans(q){if(!cfg)return;var l=q.toLowerCase();for(var k=0;k<(cfg.rules||[]).length;k++){if(new RegExp(cfg.rules[k].match,'i').test(l)){say(cfg.rules[k].reply);return}}say(cfg.fallback+(cfg.phone?' Text us: '+cfg.phone:''))}
document.getElementById('k10open').onclick=function(){var p=document.getElementById('k10p');p.style.display=p.style.display==='none'?'block':'none';if(cfg&&document.getElementById('k10c').children.length===0)say(cfg.greet)};
document.getElementById('k10s').onclick=function(){var i=document.getElementById('k10i');if(!i.value.trim())return;say('You: '+i.value);var q=i.value;i.value='';setTimeout(function(){ans(q)},300)};
})();
