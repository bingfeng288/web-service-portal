const fs=require('fs'),path=require('path');
const SRC=path.join(__dirname,'src'),DIST=path.join(__dirname,'dist');
const SITE_URL=(process.env.SITE_URL||'').replace(/\/+$/,'');
const ICONS={
 layout:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
 search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 spark:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
 code:'<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
 flask:'<path d="M10 2v7.31"/><path d="M14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.58 16.5h12.85"/>',
 phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
 mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 message:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
 clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 check:'<polyline points="20 6 9 17 4 12"/>',
 copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'
};
function icon(n){const p=ICONS[n];if(!p)throw new Error('missing icon: '+n);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+p+'</svg>';}
let html=fs.readFileSync(path.join(SRC,'index.html'),'utf8');
let css=fs.readFileSync(path.join(SRC,'styles.css'),'utf8');
const fontsCssPath=path.join(SRC,'fonts.css');
if(fs.existsSync(fontsCssPath)) css=fs.readFileSync(fontsCssPath,'utf8')+css;
const js=fs.readFileSync(path.join(SRC,'app.js'),'utf8');
html=html.replace('{{CSS}}',()=>css).replace('{{JS}}',()=>js);
html=html.replace(/\{\{ICON:([a-z]+)\}\}/g,(m,n)=>icon(n));
html=html.split('{{SITE_URL}}').join(SITE_URL);
fs.mkdirSync(DIST,{recursive:true});
fs.writeFileSync(path.join(DIST,'index.html'),html);
['favicon.svg','llms.txt','llms-full.txt','manifest.webmanifest','og-image.png'].forEach(f=>{
  const s=path.join(SRC,f); if(fs.existsSync(s)) fs.copyFileSync(s,path.join(DIST,f));
});
const fontsDir=path.join(SRC,'fonts');
if(fs.existsSync(fontsDir)) fs.cpSync(fontsDir,path.join(DIST,'fonts'),{recursive:true});
const today=new Date().toISOString().slice(0,10);
fs.writeFileSync(path.join(DIST,'robots.txt'),fs.readFileSync(path.join(SRC,'robots.txt'),'utf8').split('{{SITE_URL}}').join(SITE_URL));
fs.writeFileSync(path.join(DIST,'sitemap.xml'),fs.readFileSync(path.join(SRC,'sitemap.xml'),'utf8').split('{{SITE_URL}}').join(SITE_URL).split('{{BUILD_DATE}}').join(today));
console.log('[build] dist ready | site_url='+(SITE_URL||'(relative)'));
