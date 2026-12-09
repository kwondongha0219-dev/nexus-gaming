/* Run from repository root: node --test tests/logic.test.cjs
 * Isolates the applications' data and business rules without adding runtime dependencies.
 * Deployment verification is recorded in docs/VALIDATION.md.
 */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const projects=['nexus-gaming'];

function load(project,{stored=null,blocked=false}={}){
  const elements=new Map();
  const element=selector=>{if(!elements.has(selector))elements.set(selector,{value:selector.includes('sort')?'featured':'',textContent:'',innerHTML:'',hidden:false,open:false,disabled:false,style:{},classList:{add(){},remove(){},toggle(){}},setAttribute(){},focus(){},showModal(){this.open=true;},close(){this.open=false;}});return elements.get(selector);};
  const context=vm.createContext({document:{querySelector:element,querySelectorAll:()=>[],activeElement:null},window:{addEventListener(){}},localStorage:{getItem(){if(blocked)throw Error('Storage blocked');return stored;},setItem(){if(blocked)throw Error('Storage blocked');}},setTimeout:()=>0,clearTimeout(){},Intl,Date,console});
  const source=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const marker=project==='frost-pc'?"document.addEventListener('change'":"document.addEventListener('click'";
  assert.ok(source.includes(marker),'Application initialization boundary exists');
  vm.runInContext(source.slice(0,source.indexOf(marker)),context,{filename:project+'/app.js'});
  return{run:expression=>vm.runInContext(expression,context),element};
}
const plain=value=>JSON.parse(JSON.stringify(value));

for(const project of projects){
  test(`${project}: complete JavaScript parses and files are independent`,()=>{
    new vm.Script(fs.readFileSync(path.join(root,'app.js'),'utf8'));
    for(const file of ['index.html','styles.css','app.js','README.md'])assert.ok(fs.statSync(path.join(root,file)).size>0);
    const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);assert.equal(new Set(ids).size,ids.length,'No duplicate static IDs');
    for(const [,ref] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)){
      if(/^(?:https?:|data:|#)/.test(ref))continue;
      assert.ok(!ref.startsWith('../'),'No dependency on sibling project');
      assert.ok(fs.existsSync(path.resolve(root,ref.split('#')[0])),`Local reference exists: ${ref}`);
    }
  });
  test(`${project}: corrupted, primitive and unavailable storage recover safely`,()=>{
    for(const stored of ['{bad json','null','42','"text"','[]'])assert.doesNotThrow(()=>load(project,{stored}));
    assert.doesNotThrow(()=>load(project,{blocked:true}));
  });
}

test('NEXUS: historical sessions stay in date windows and game filters',()=>{
  const app=load('nexus-gaming');
  const result=app.run(`(()=>{chartState.period=7;chartState.game='neon';const baseline=periodData().reduce((sum,row)=>sum+row.xp,0);const yesterday=new Date(history[89].date);yesterday.setDate(yesterday.getDate()-1);sessions.push({game:'neon',win:true,kills:20,deaths:8,xp:250,duration:25,timestamp:yesterday.getTime()},{game:'neon',win:true,kills:16,deaths:7,xp:220,duration:20,timestamp:history[89].date.getTime()},{game:'orbital',win:true,kills:16,deaths:7,xp:300,duration:20,timestamp:yesterday.getTime()});return periodData().reduce((sum,row)=>sum+row.xp,0)-baseline;})()`);
  assert.equal(result,470,'Both retained dates included; other game excluded');
});
test('NEXUS: chart buckets preserve totals across 7/30/90-day aggregation',()=>{
  const app=load('nexus-gaming');for(const [period,count] of [[7,7],[30,6],[90,9]]){app.run(`chartState.period=${period};chartState.metric='xp';chartState.game='all'`);assert.equal(app.run('chartBuckets().length'),count);assert.equal(app.run('chartBuckets().reduce((sum,row)=>sum+row.value,0)'),app.run('periodData().reduce((sum,row)=>sum+row.xp,0)'));}
});
test('NEXUS: sessions update XP, level, season points and Triple Play',()=>{
  const app=load('nexus-gaming');app.run("sessions=Array.from({length:3},()=>({game:'neon',win:true,kills:20,deaths:8,xp:250,duration:20,timestamp:Date.now()}))");assert.equal(app.run('xp()'),42600);assert.equal(app.run('level()'),43);assert.equal(app.run('seasonPoints()'),7795);assert.equal(app.run("achievements().find(item=>item.id==='triple').current"),3);assert.equal(app.run('playerStats().matches'),267);
});
test('NEXUS: profile text escapes HTML and invalid stored values are discarded',()=>{
  const app=load('nexus-gaming',{stored:JSON.stringify({settings:{name:' <b>Nova</b> ',accent:'invalid',compact:'yes'},favorites:['neon','neon','unknown'],sessions:[{game:'neon',win:'true',xp:999999}],installed:['deep','unknown']})});assert.equal(app.run('settings.accent'),'violet');assert.equal(app.run('settings.compact'),false);assert.equal(app.run('sessions.length'),0);assert.deepEqual(plain(app.run('favorites')),['neon']);assert.deepEqual(plain(app.run('installed')),['deep']);assert.equal(app.run("escapeHTML(settings.name)"),'&lt;b&gt;Nova&lt;/b&gt;');
});
test('NEXUS: simulation sequence continues after the retained history reaches 100',()=>{
  const example={game:'neon',win:true,kills:20,deaths:8,xp:250,duration:20,timestamp:Date.now()};
  const app=load('nexus-gaming',{stored:JSON.stringify({sessions:Array(100).fill(example),sessionSequence:100})});
  app.element('#session-mode').value='ranked';
  app.run("refresh=()=>{};simulate('neon');simulate('neon');simulate('neon')");
  assert.equal(app.run('sessions.length'),100);
  assert.equal(app.run('sessionSequence'),103);
  assert.deepEqual(plain(app.run('sessions.slice(-3).map(session=>session.win)')),[false,true,true]);
});

test('NEXUS: bundled artwork is present',()=>{const app=load('nexus-gaming');for(const file of app.run("games.map(item=>item.file+'.svg')"))assert.ok(fs.existsSync(path.join(root,'assets',file)));});
