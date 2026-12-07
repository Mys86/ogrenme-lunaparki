const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'/Users/mys/Desktop/game anything/node_modules/playwright');
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'..'),shots=process.env.QA_DIR||'/tmp/iyilik-sehri-qa';fs.mkdirSync(shots,{recursive:true});
(async()=>{const browser=await chromium.launch({headless:true}),page=await browser.newPage({viewport:{width:1360,height:950},reducedMotion:'reduce'}),errors=[],requests=[];
page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
const url=process.env.GAME_URL||'file://'+root+'/din-kulturu.html';await page.goto(url);await page.screenshot({path:shots+'/map-desktop.png',fullPage:true});
const click=key=>page.locator(`[data-focus="${key}"]`).click();
const overflow=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow');
await overflow();
for(let tier=0;tier<3;tier++)for(let n=0;n<30;n++){
 await page.evaluate(({tier,n})=>{save.tier=tier;start(n,47);},{tier,n});
 await page.getByRole('button',{name:'Anladım, oyunda dene →',exact:true}).click();
 const task=await page.evaluate(()=>JSON.parse(JSON.stringify(m)));
 if(tier===0&&n===0){await click('check');assert(await page.locator('.feedback').isVisible());await click('hint');}
 if(['match','classify'].includes(task.kind))for(let i=0;i<task.items.length;i++){await click('item'+i);await click('target'+task.items[i][1]);}
 else if(task.kind==='select')for(let i=0;i<task.items.length;i++){if(task.items[i][1])await click('item'+i);}
 else if(task.kind==='order'){await click('item0');await click('undo');for(let i=0;i<task.items.length;i++)await click('item'+i);}
 else for(const q of task.items){await click('story'+((q.c+1)%q.a.length));await click('story'+q.c);await click('next-story');}
 if(task.kind!=='story')await click('check');
 if(tier===2){assert(!(await page.evaluate(()=>s.success)));await click('reason'+(1-task.reason[2]));assert(!(await page.evaluate(()=>s.success)));await click('reason'+task.reason[2]);}
 assert(await page.evaluate(()=>s.success));assert(await page.locator('.result').isVisible());
 if(tier===2&&n===29)await page.screenshot({path:shots+'/result.png',fullPage:true});
 await page.getByRole('button',{name:'1 · Öğren',exact:true}).click();assert(await page.locator('.lesson-text').isVisible());
}
// All lessons readable in mobile modal, searchable library, native keyboard activation.
await page.setViewportSize({width:390,height:844});
const ids=await page.evaluate(()=>LESSONS.map(l=>l.id));
for(const id of ids){await page.evaluate(id=>showLesson(id),id);await overflow();assert(await page.locator('#modal .lesson-text').isVisible());if(id==='kunut')await page.screenshot({path:shots+'/lesson-mobile.png',fullPage:true});await page.locator('#close').click();}
await page.locator('#library').click();await page.getByRole('searchbox').fill('merhamet');assert((await page.locator('.lesson-index button').count())>0);await page.getByRole('searchbox').fill('xyznonexistent');assert(await page.getByText('Bu aramayla eşleşen konu bulunamadı. Başka bir kavram dene.').isVisible());await page.locator('#close').click();
await page.evaluate(()=>{save.tier=1;start(0,123);});await page.getByRole('button',{name:'2 · Dene',exact:true}).click();await page.locator('[data-focus="item0"]').focus();await page.keyboard.press('Enter');await click('target0');
const before=await page.evaluate(()=>JSON.stringify(s));await page.reload();await page.getByRole('button',{name:'Kaldığım görev →',exact:true}).click();assert.equal(await page.evaluate(()=>JSON.stringify(s)),before);await overflow();await page.screenshot({path:shots+'/play-mobile.png',fullPage:true});
await page.locator('#sources').click();await overflow();assert.equal(await page.locator('#modal table tr').count(),6);await page.locator('#close').click();
await page.locator('#home').click();await overflow();await page.screenshot({path:shots+'/map-mobile.png',fullPage:true});
assert.deepEqual(errors,[]);if(!process.env.GAME_URL)assert.deepEqual(requests,[]);
console.log('PASS: 90 full UI mission/level runs, wrong/retry/hint/undo, 20 mobile lessons, search, keyboard, reload/resume, sources, no overflow or JS errors.');
await browser.close();})().catch(e=>{console.error(e);process.exit(1);});
