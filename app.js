const KEY='pwaPortalTools';
const LEGACY=['pwaPortalToolsV2','pwaPortalToolsV1'];
const DEFAULT=[
{id:'membrane-area',name:'中空糸膜 面積計算機',category:'膜・モジュール設計',description:'容器内径、充填率、有効長から中空糸本数、膜面積、総膜長さを計算。',version:'v1.1.0',url:'',icon:'calc'},
{id:'co2-process',name:'CO₂膜分離プロセスシミュレーター',category:'プロセスシミュレーション',description:'二段膜プロセスのCO₂純度、回収率、膜面積、物質収支を探索。',version:'PWA',url:'',icon:'process'},
{id:'unit-converter',name:'流量・単位換算',category:'ユーティリティ',description:'NmL/min、Nm³/h、kmol/h、MMSCFDなどを相互換算。',version:'PWA',url:'',icon:'convert'}];
const $=x=>document.getElementById(x), clone=x=>JSON.parse(JSON.stringify(x)); let tools=[],selected='すべて';
function normalize(a){return Array.isArray(a)?a.filter(Boolean).map((t,i)=>({id:String(t.id||`tool-${Date.now()}-${i}`),name:String(t.name||'名称未設定'),category:String(t.category||'未分類'),description:String(t.description||''),version:String(t.version||''),url:String(t.url||''),icon:['calc','process','convert','tool'].includes(t.icon)?t.icon:({calculator:'calc',wind:'process',repeat:'convert'}[t.icon]||'tool')})):[]}
function load(){for(const k of [KEY,...LEGACY]){try{const raw=localStorage.getItem(k);if(raw){const a=normalize(JSON.parse(raw));if(a.length){localStorage.setItem(KEY,JSON.stringify(a));return a}}}catch{}}return clone(DEFAULT)}
function save(){localStorage.setItem(KEY,JSON.stringify(tools))}
function validUrl(s){try{let u=new URL(s);return u.protocol==='https:'||u.protocol==='http:'}catch{return false}}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const glyph={calc:'∑',process:'≋',convert:'⇄',tool:'◇'};
function refresh(){drawFilters();drawCards()}
function drawFilters(){const cats=['すべて',...new Set(tools.map(t=>t.category))];if(!cats.includes(selected))selected='すべて';$('filters').innerHTML=cats.map(c=>`<button data-cat="${esc(c)}" class="${c===selected?'on':''}">${esc(c)}</button>`).join('');$('filters').querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=b.dataset.cat;refresh()})}
function drawCards(){const q=$('search').value.trim().toLowerCase();const a=tools.filter(t=>(selected==='すべて'||t.category===selected)&&`${t.name} ${t.description}`.toLowerCase().includes(q));$('cards').innerHTML=a.length?a.map(t=>`<article><div class="top"><i>${glyph[t.icon]||'◇'}</i><span><button data-edit="${esc(t.id)}">編集</button><button class="del" data-del="${esc(t.id)}">削除</button></span></div><small>${esc(t.category)}</small><h2>${esc(t.name)}</h2><p>${esc(t.description)}</p><div class="bottom"><em>${esc(t.version)}</em>${validUrl(t.url)?`<a href="${esc(t.url)}" target="_blank" rel="noopener">開く ↗</a>`:`<button data-edit="${esc(t.id)}">URLを設定</button>`}</div></article>`).join(''):'<p>該当するツールがありません。</p>';document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>openModal(tools.find(t=>t.id===b.dataset.edit)));document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(confirm('削除しますか？')){tools=tools.filter(t=>t.id!==b.dataset.del);save();refresh()}})}
function openModal(t){$('form').reset();$('error').textContent='';$('title').textContent=t?'ツールを編集':'ツールを追加';$('id').value=t?.id||'';for(const k of ['name','url','category','version','description','icon'])$(k).value=t?.[k]||(k==='icon'?'tool':'');$('modal').classList.remove('hidden')}
function closeModal(){$('modal').classList.add('hidden')}
$('form').onsubmit=e=>{e.preventDefault();const t={id:$('id').value||`tool-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name:$('name').value.trim(),url:$('url').value.trim(),category:$('category').value.trim()||'未分類',version:$('version').value.trim(),description:$('description').value.trim(),icon:$('icon').value};if(!t.name||!validUrl(t.url)){$('error').textContent='ツール名と有効なURLを入力してください。';return}const i=tools.findIndex(x=>x.id===t.id);if(i>=0)tools.splice(i,1,t);else tools.push(t);save();closeModal();selected='すべて';refresh()};
$('add').onclick=()=>openModal();$('close').onclick=closeModal;$('modal').onclick=e=>{if(e.target===$('modal'))closeModal()};$('search').oninput=drawCards;
$('export').onclick=()=>{const b=new Blob([JSON.stringify(tools,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='pwa-portal-tools.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const a=normalize(JSON.parse(await f.text()));if(!a.length)throw Error();tools=a;save();selected='すべて';refresh()}catch{alert('有効な設定JSONではありません。')}e.target.value=''};
$('reset').onclick=()=>{if(confirm('初期状態に戻しますか？')){tools=clone(DEFAULT);save();selected='すべて';refresh()}};
window.addEventListener('storage',e=>{if(e.key===KEY){tools=load();selected='すべて';refresh()}});
window.addEventListener('pageshow',()=>{tools=load();refresh()});
tools=load();save();refresh();
if('serviceWorker'in navigator)window.addEventListener('load',async()=>{const r=await navigator.serviceWorker.register('./sw.js');r.update()});
