const cfg=window.MENU_CONFIG;
const configured=Boolean(cfg && /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.supabaseUrl) && !cfg.supabaseUrl.includes('YOUR-PROJECT') && cfg.supabaseKey && !cfg.supabaseKey.startsWith('YOUR-'));
const db=configured && window.supabase ? window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey):null;
const categories=['Breakfast','Lunch','Dinner','Drinks','Snacks','Dessert'];
const $=id=>document.getElementById(id);
const money=n=>'Rs. '+Number(n).toLocaleString('en-LK',{maximumFractionDigits:2});
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function btn(text,fn,cls){const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
function photo(item){if(item.image_path&&db){const img=el('img');img.alt=item.name;img.loading='lazy';img.src=db.storage.from('menu-photos').getPublicUrl(item.image_path).data.publicUrl;img.onerror=()=>img.replaceWith(placeholder());return img;}return placeholder();}
function placeholder(){const p=el('div','♨','food-placeholder');p.setAttribute('aria-label','Food photo not yet added');return p;}
