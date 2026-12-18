'use strict';
const $=(s,root=document)=>root.querySelector(s);
const create=(tag,attrs={},...children)=>{
 const e=document.createElement(tag);
 for(const [k,v] of Object.entries(attrs)){if(k==='class')e.className=v;else e.setAttribute(k,v)}
 for(const c of children) if(c!=null)e.append(c); return e;
};
const types={H:'据置機',P:'携帯機',B:'据置・携帯両用',X:'拡張機器',T:'試作機'};
// 発売日欄の「-」は「資料で未発売を確認済み」。空欄（掲載なし）とは区別する。
const NOT_RELEASED='-';
const platforms=platformRows.map(([id,name,alias,maker,type,jp,us,proto,description,ref])=>({id,name,alias,maker,type,jp:jp===NOT_RELEASED?'':jp,us:us===NOT_RELEASED?'':us,notReleased:{jp:jp===NOT_RELEASED,us:us===NOT_RELEASED},proto,description,refs:ref.split(',')}));
const decadeValues=['all',1960,1970,1980,1990,2000,2010,2020];
const state={decade:'all'};
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[^\p{L}\p{N}]+/gu,'');
const chrono=d=>{const [y,m,day]=d.split('-').map(Number);return y*10000+(m||13)*100+(day||32)};
const dateFor=(p,region)=>region==='all'?p.proto||[p.jp,p.us].filter(Boolean).sort((a,b)=>chrono(a)-chrono(b))[0]:p[region];
const dateText=d=>{const [y,m,day]=d.split('-').map(Number);return y+'年'+(m?m+'月':'')+(day?day+'日':'')};
const extra={famicom:'ファミコン Nintendo Family Computer',fds:'ファミコン FDS',pippin:'Pippin Atmark アットマーク', 'super-famicom':'スーファミ SNES', 'brown-box':'Brownbox ブラウン ボックス',switch2:'スイッチ2 スイッチ 2',switch:'スイッチ', 'game-and-watch':'ゲームウォッチ ゲームアンドウォッチ',psp:'PSP',vita:'PS Vita', '3ds':'3DS', '3do':'FZ-1 Panasonic パナソニック 松下', 'pc-engine-cd':'CDROM2 CD-ROM2',nintendo64:'ニンテンドウ64 N64',ps4:'PS4 プレイステーション4',ps5:'PS5 プレイステーション5'};
for(const p of platforms)p.search=normalize([p.name,p.alias,p.maker,p.id,types[p.type],extra[p.id]||''].join(' '));
const ns='http://www.w3.org/2000/svg';
const drawings={
H:[['path',{d:'M7 35 14 21h59l14 14v12H7z',fill:'#ede0ce'}],['path',{d:'M7 35h80v12H7z',fill:'currentColor'}],['path',{d:'M29 28h31m-25 3h20',stroke:'currentColor'}],['circle',{cx:18,cy:41,r:2,fill:'#fff8e9',stroke:'none'}],['circle',{cx:25,cy:41,r:2,fill:'#fff8e9',stroke:'none'}]],
P:[['rect',{x:24,y:6,width:47,height:50,rx:7,fill:'#dae6e8'}],['rect',{x:32,y:13,width:31,height:23,rx:2,fill:'currentColor'}],['path',{d:'M35 44h10m-5-5v10',stroke:'currentColor','stroke-width':3}],['circle',{cx:58,cy:45,r:2.7,fill:'currentColor'}]],
B:[['rect',{x:8,y:16,width:78,height:31,rx:9,fill:'#dbe6e9'}],['rect',{x:24,y:17,width:46,height:29,rx:0,fill:'currentColor'}],['path',{d:'M13 29h7m-3.5-3.5v7m58-3.5h6m-3 7v-14',stroke:'currentColor'}]],
X:[['path',{d:'M13 34h69v15H13zm4-14h59l6 14H13z',fill:'#ecdcc6'}],['path',{d:'M22 42h38m5 0h8m-39-16h22',stroke:'currentColor'}]],
T:[['path',{d:'M6 36l14-14h49L57 36zm51 0 12-14v18L57 52z',fill:'#e8d7b9'}],['path',{d:'M6 36h51v16H6z',fill:'currentColor'}],['circle',{cx:19,cy:44,r:3,fill:'#fff8e9'}],['circle',{cx:39,cy:44,r:3,fill:'#fff8e9'}],['path',{d:'M74 45h16v8H74zm8 0v-9',fill:'#e8d7b9'}]]
};
function icon(type){
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 96 62');svg.setAttribute('class','glyph '+type);svg.setAttribute('aria-hidden','true');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linejoin','round');
 for(const [tag,attrs] of drawings[type]){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);svg.append(n)}
 return svg;
}
function dateLine(p,key,detail=false){
 const label=(key==='jp'?'日本':'米国')+(detail?'での発売':'');
 return create('div',{class:'date-line'},create('span',{class:'region-tag '+key},label),p[key]?create('time',{datetime:p[key]},dateText(p[key])):create('span',{class:'empty-date'},p.proto?'発売なし（試作）':p.notReleased[key]?'未発売':'掲載なし'));
}
function dates(p,big=false){return create('div',{class:big?'detail-dates':'date-pair'},dateLine(p,'jp',big),dateLine(p,'us',big))}
function title(p,tag,id){return create(tag,id?{id}:{},p.name,p.alias?create('span',{class:'alias'},'（'+p.alias+'）'):null)}
const dialog=$('#detail'); let opener=null;
function sourceLink(key){const [name,href]=sources[key];return create('a',{href,target:'_blank',rel:'noopener noreferrer'},name)}
function hardwareSection(p) {
 const details = hardwareDetails[p.id];
 if (!details) return [];
 const museum = p.id === 'brown-box' || p.id === 'odyssey';
 const href = museum ? sources[p.id === 'brown-box' ? 'brown' : 'odyssey'][1]
   : 'https://en.wikipedia.org/wiki/' + encodeURIComponent(details.article.replaceAll(' ', '_'));
 const link = create('a', {href, target:'_blank', rel:'noopener noreferrer'},
   museum ? '実機の写真を見る（スミソニアン博物館）' : '本体の外観を見る（英語版Wikipedia）');
 const fields = [['CPU・制御回路', details.cpu], ['メモリ', details.memory],
   ['ハードウェアの特徴', details.feature], [p.proto ? '試作時の遊び' : '代表的なゲーム', details.games]];
 return [create('p', {}, link), create('h3', {}, '主な仕様とゲーム'),
   create('dl', {class:'hardware'}, ...fields.flatMap(([label, value]) =>
     [create('dt', {}, label), create('dd', {}, value)])), specNote(p)];
}
function specNote(p) {
 const list = (window.specSources || {})[p.id];
 if (!list) return create('p', {class:'spec-source'}, '仕様の出典：英語版Wikipedia（一次資料は確認中）');
 return create('p', {class:'spec-source'}, '仕様の出典：', ...list.flatMap(([name, href], i) =>
   [i ? '／' : '', create('a', {href, target:'_blank', rel:'noopener noreferrer'}, name)]));
}
function show(p,button,update=true){
 opener=button||opener;
 $('#detail-body').replaceChildren(create('span',{class:'chip '+p.type},types[p.type]),title(p,'h2','detail-title'),create('p',{class:'maker'},p.maker),icon(p.type),dates(p,true),create('h3',{},'概要'),create('p',{},p.description),...hardwareSection(p),create('h3',{},'参考資料'),create('ul',{},...p.refs.map(key=>create('li',{},sourceLink(key)))));
 if(!dialog.open)dialog.showModal();
 if(update)history.replaceState(null,'','#機種='+p.id);
}
dialog.addEventListener('close',()=>{
 if(location.hash.startsWith('#'+encodeURIComponent('機種')+'=')||location.hash.startsWith('#機種='))history.replaceState(null,'',location.pathname+location.search);
 if(opener?.isConnected)opener.focus();
 opener=null;
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function card(p){
 const button=create('button',{class:'open',type:'button','aria-label':p.name+'の詳細'},'詳細 →');
 button.addEventListener('click',()=>show(p,button));
 return create('article',{class:'card','data-id':p.id},create('span',{class:'chip '+p.type},types[p.type]),title(p,'h3'),create('p',{class:'tagline'},hardwareDetails[p.id].tagline),create('p',{class:'tagline-note'},hardwareDetails[p.id].taglineNote),create('div',{class:'card-line'},icon(p.type),dates(p)),button);
}
const decadeButtons=new Map();
for(const value of decadeValues){
 const b=create('button',{type:'button','aria-pressed':String(value==='all')},value==='all'?'すべて':value+'年代');
 b.addEventListener('click',()=>{state.decade=value;render()});
 $('#decades').append(b);decadeButtons.set(value,b);
}
function storyButton(item, game) {
 const label = game ? '名作ゲーム' : '歴史の転機';
 const button = create('button', {type:'button', class:game ? 'game-story' : 'event-story'},
   create('small', {}, game ? item.context : label + ' · ' + item.context),
   create('strong', {}, item.title), create('span', {'aria-hidden':'true'}, '›'));
 button.addEventListener('click', () => {
   opener = button;
   const link = create('p', {class:'spec-source'}, '参考資料：',
     create('a', {href:item.source, target:'_blank', rel:'noopener noreferrer'}, item.sourceLabel || (item.source.includes('wikipedia.org') ? '英語版Wikipedia（一次資料は確認中）' : '資料を読む')));
   $('#detail-body').replaceChildren(create('span',{class:'chip'},label),
     create('h2',{id:'detail-title'},item.title), create('p',{class:'maker'},dateText(item.date) + ' · ' + item.context),
     create('p',{class:'story-body'},item.body), link);
   dialog.showModal();
 });
 return button;
}
function render(){
 for(const [v,b] of decadeButtons)b.setAttribute('aria-pressed',String(v===state.decade));
 const region=$('input[name="region"]:checked').value,kind=$('#kind').value;
 const tokens=$('#query').value.trim().split(/\s+/).map(normalize).filter(Boolean);
 const rows=platforms.map(p=>[p,dateFor(p,region)]).filter(([p,date])=>date&&(kind==='all'||p.type===kind)&&tokens.every(t=>p.search.includes(t))&&(state.decade==='all'||Math.floor(Number(date.slice(0,4))/10)*10===state.decade)).sort(([a,x],[b,y])=>chrono(x)-chrono(y)||a.name.localeCompare(b.name,'ja'));
 const summary={all:'日米の早い方',jp:'日本',us:'米国'};
 const groups = new Map();
 function group(date) {
   const year = date.slice(0,4);
   if (!groups.has(year)) groups.set(year, {items:[], games:[]});
   return groups.get(year);
 }
 for (const [platform, date] of rows) group(date).items.push({date, node:card(platform)});
 function matches(item) {
   return kind === 'all' && (state.decade === 'all' || Math.floor(Number(item.date.slice(0,4))/10)*10 === state.decade)
     && tokens.every(token => normalize([item.title,item.context,item.body].join(' ')).includes(token));
 }
 const events = historyEvents.filter(matches), games = featuredGames.filter(matches);
 for (const item of events) group(item.date).items.push({date:item.date,node:storyButton(item,false)});
 for (const game of games) group(game.date).games.push(storyButton(game,true));
 $('#count').textContent = 'ゲーム機 ' + rows.length + ' / ' + platforms.length + '件 · ' + summary[region] + 'の発売順 ｜ 転機 ' + events.length + '件 · 名作 ' + games.length + '本';
 const sections = [...groups.keys()].sort().map(year => {
   const {items,games} = groups.get(year);
   const shelf = games.length ? create('aside',{class:'game-shelf'}, create('h3',{},'名作ゲーム'), ...games) : null;
   return create('section',{class:'year','aria-labelledby':'year-'+year},create('h2',{id:'year-'+year},year),
     create('div',{class:'cards'},...items.sort((a,b)=>chrono(a.date)-chrono(b.date)).map(item=>item.node)),shelf);
 });
 $('#timeline').replaceChildren(...(sections.length ? sections : [create('p',{class:'empty'},'条件に合う項目がありません。')]));

}
$('#query').addEventListener('input',render);$('#kind').addEventListener('change',render);
document.querySelectorAll('input[name="region"]').forEach(e=>e.addEventListener('change',render));
$('#reset').addEventListener('click',()=>{$('#query').value='';$('#kind').value='all';$('input[name="region"][value="all"]').checked=true;state.decade='all';render()});
for(const key of Object.keys(sources))$('#bibliography').append(create('li',{},sourceLink(key)));
function restoreHash(){let hash;try{hash=decodeURIComponent(location.hash)}catch{return}const target=platforms.find(p=>hash==='#機種='+p.id);if(target)show(target,$('[data-id="'+target.id+'"] .open'),false)}
render();restoreHash();window.addEventListener('hashchange',restoreHash);document.body.id='top';
