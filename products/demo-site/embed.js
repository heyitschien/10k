/* 10k floating chat button — v1 deterministic demo */
(function(){var b=document.currentScript&&document.currentScript.getAttribute('data-business')||'demo';
var f=document.createElement('div');f.style.cssText='position:fixed;bottom:16px;right:16px;z-index:9999';
f.innerHTML='<button style="background:#111;color:#fff;border:0;border-radius:24px;padding:14px 18px;font-size:15px;box-shadow:0 4px 16px rgba(0,0,0,.3);cursor:pointer">Chat — book in 30s</button>';
f.onclick=function(){window.open('https://heyitschien.github.io/10k/','_blank')};
document.body.appendChild(f);})();
