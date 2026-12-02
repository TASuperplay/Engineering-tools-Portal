const STORAGE='pwaPortalToolsV2';
const DEFAULT_TOOLS=[
{id:'membrane-area',name:'中空糸膜 面積計算機',category:'膜・モジュール設計',description:'容器内径、充填率、有効長から中空糸本数、膜面積、総膜長さを計算。',version:'v1.1.0',url:'',icon:'calc'},
{id:'co2-process',name:'CO₂膜分離プロセスシミュレーター',category:'プロセスシミュレーション',description:'二段膜プロセスのCO₂純度、回収率、膜面積、物質収支を探索。',version:'PWA',url:'',icon:'process'},
{id:'unit-converter',name:'流量・単位換算',category:'ユーティリティ',description:'NmL/min、Nm³/h、kmol/h、MMSCFDなどを相互換算。',version:'PWA',url:'',icon:'convert'}];
const $=id=>document.getElementById(id);let tools=load(),selected='すべて';
function refresh(){drawFilters();draw()}
window.addEventListener('storage',e=>{if(e.key===STORAGE){tools=load();selected='すべて';refresh()}});
function load(){try{return JSON.parse(localStorage.getItem(STORAGE))||structuredClone(DEFAULT_TOOLS)}catch{return structuredClone(DEFAULT_TOOLS)}}
function persist(){localStorage.setItem(STORAGE,JSON.stringify(tools))}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function validUrl(s){try{const u=new URL(s);return ['http:','https:'].includes(u.protocol)}catch{return false}}
function drawFilters(){const cats=['すべて',...new Set(tools.map(t=>t.category||'未分類'))];$('filters').innerHTML=cats.map(c=>`<button class="${c===selected?'active':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');$('filters').querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=b.dataset.c;drawFilters();draw()})}
const icons={calc:'∑',process:'≋',convert:'⇄',tool:'◇'};
function draw(){const q=$('search').value.trim().toLowerCase();const list=tools.filter(t=>(selected==='すべて'||(t.category||'未分類')===selected)&&`${t.name} ${t.description||''}`.toLowerCase().includes(q));$('cards').innerHTML=list.length?list.map(t=>{const usable=validUrl(t.url);return `<article class="card"><div class="top"><span class="tool-icon">${icons[t.icon]||'◇'}</span><div><button class="mini edit" data-id="${esc(t.id)}">編集</button><button class="mini delete" data-id="${esc(t.id)}">削除</button></div></div><small>${esc(t.category||'未分類')}</small><h2>${esc(t.name)}</h2><p>${esc(t.description||'')}</p><div class="bottom"><span>${esc(t.version||'')}</span>${usable?`<a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">開く ↗</a>`:`<button class="set-url edit" data-id="${esc(t.id)}">URLを設定</button>`}</div></article>`}).join(''):'<p class="empty">該当するツールがありません。</p>';
document.querySelectorAll('.edit').forEach(b=>b.onclick=()=>openForm(tools.find(t=>t.id===b.dataset.id)));document.querySelectorAll('.delete').forEach(b=>b.onclick=()=>removeTool(b.dataset.id));}
function openForm(t){$('toolForm').reset();$('formError').textContent='';$('modalTitle').textContent=t?'ツールを編集':'ツールを追加';$('toolId').value=t?.id||'';for(const k of ['name','url','category','version','description','icon'])$(k).value=t?.[k]|| (k==='icon'?'calc':'');$('modal').classList.remove('hidden')}
function closeForm(){$('modal').classList.add('hidden')}
function removeTool(id){if(confirm('このツールをポータルから削除しますか？')){tools=tools.filter(t=>t.id!==id);persist();refresh()}}
$('toolForm').onsubmit=e=>{e.preventDefault();const data={id:$('toolId').value||`tool-${Date.now()}`,name:$('name').value.trim(),url:$('url').value.trim(),category:$('category').value.trim()||'未分類',version:$('version').value.trim(),description:$('description').value.trim(),icon:$('icon').value};if(!data.name||!validUrl(data.url)){$('formError').textContent='ツール名と、http:// または https:// で始まる有効なURLを入力してください。';return}const i=tools.findIndex(t=>t.id===data.id);if(i>=0)tools[i]=data;else tools.push(data);persist();closeForm();refresh()};
$('addBtn').onclick=()=>openForm();$('closeBtn').onclick=closeForm;$('modal').onclick=e=>{if(e.target===$('modal'))closeForm()};$('search').oninput=draw;
$('exportBtn').onclick=()=>{const blob=new Blob([JSON.stringify(tools,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='pwa-portal-tools.json';a.click();URL.revokeObjectURL(a.href)};
$('importInput').onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(!Array.isArray(data))throw 0;tools=data;persist();selected='すべて';refresh()}catch{alert('有効な設定JSONではありません。')}e.target.value=''};
$('resetBtn').onclick=()=>{if(confirm('登録内容を初期状態に戻しますか？')){tools=structuredClone(DEFAULT_TOOLS);persist();selected='すべて';refresh()}};
refresh();if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));
