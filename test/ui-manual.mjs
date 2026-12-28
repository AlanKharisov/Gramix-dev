import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = process.env.PLAYWRIGHT_MODULE ? await import(process.env.PLAYWRIGHT_MODULE) : require('playwright');
const browser = await chromium.launch({ headless: true, ...(process.env.TEST_CHROME_PATH ? { executablePath: process.env.TEST_CHROME_PATH } : {}) });
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:5181';
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  if (process.env.TEST_AUTO) { const morning=new Date();morning.setHours(6,0,0,0);await page.clock.install({time:morning}); }
  const errors = [], sent = []; page.on('pageerror', e => errors.push(e.message));
  await page.route('**/src/pages/firebase-config*', route => route.fulfill({ contentType: 'text/javascript', body: `
    const user = { uid:'activity-test', email:${JSON.stringify(process.env.TEST_PERSONAL_EMAIL || 'test@example.invalid')}, emailVerified:true, providerData:[{providerId:'google.com'}], getIdToken:async()=>'test' };
    export const auth = { currentUser:user, authStateReady:async()=>{}, onAuthStateChanged(fn) { let active=true;queueMicrotask(()=>{if(active)fn(user)});return()=>{active=false}; } };
    export const db = {};
  ` }));
  await page.route('**/src/services/steps*', route => route.fulfill({ contentType: 'text/javascript', body: `
    const date = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
    const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
    let history=[{date:date(yesterday),steps:8000,baseGoal:1979,extra:127,activeKcal:203,source:'health_connect',partial:false,updatedAt:1}];
    export const stepsAvailable=${!process.env.TEST_WEB};
    export const readSteps=async(uid,method)=>({status:method==='disconnect'?'disabled':'ready',enabled:method!=='disconnect',healthAvailable:true,date:date(new Date()),timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone,steps:${process.env.TEST_BIKE?'0':'window.__steps||10000'},activeEnergyGranted:${!!process.env.TEST_BIKE},activeEnergyKcal:${process.env.TEST_BIKE?'500':'null'},source:'health_connect',partial:false});
    export const watchSteps=async()=>({remove(){}});
    export const pauseSteps=async()=>{};
    export const loadStepHistory=async()=>({days:history});
    export const saveStepDay=async(uid,day)=>{history=[...history.filter(d=>d.date!==day.date),{...day,updatedAt:Date.now()}];return{days:history};};
  ` }));
  const profile={personalAccrualEnabled:!!process.env.TEST_AUTO,profileCompleted:true,emailVerified:true,language:process.env.TEST_LANG || 'ru',weight:70,height:175,age:30,gender:'male',goal:'maintain',activityLevel:'sedentary',dailyNorm:{calories:1979,proteins:124,fats:55,carbs:247}};
  const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
  const meals=[{id:'today',data:{date:new Date().toISOString(),name:'Today',calories:1500,ingredients:[]}},
    {id:'yesterday',data:{date:yesterday.toISOString(),name:'Yesterday',calories:2500,ingredients:[]}}];
  const dayKey=date=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  const imported={connected:!!process.env.TEST_HEALTH,lastSync:process.env.TEST_HEALTH?Date.now():null,timezone:Intl.DateTimeFormat().resolvedOptions().timeZone,days:process.env.TEST_HEALTH?[{day:dayKey(new Date()),active:400,resting:500,complete:0,synced_at:Date.now()},{day:dayKey(yesterday),active:500,resting:1600,complete:1,synced_at:Date.now()}]:[]};
  await page.route('**/api/**', route=>{
    const url=new URL(route.request().url()), target=url.searchParams.get('path')||'';
    if(url.pathname.endsWith('/health-connection'))return route.fulfill({contentType:'application/json',body:JSON.stringify(route.request().method()==='POST'?{token:'gxhealth_'+'a'.repeat(64),url:base+'/api/health-import'}:imported)});
    if (url.pathname.endsWith('/document') && route.request().method()==='PUT') Object.assign(profile,route.request().postDataJSON().data);
    const data=url.pathname.endsWith('/account')?{publicId:'0000001'}:
      url.pathname.endsWith('/collection')?{documents:target.endsWith('/meals')?meals:[]}:
      {exists:true,data:target.includes('normHistory')?{effectiveFrom:'1970-01-01',...profile.dailyNorm}:profile};
    return route.fulfill({contentType:'application/json',body:JSON.stringify(data)});
  });
  // What is left of the goal, from the two numbers in the ring.
  await page.addInitScript(()=>{window.__left=()=>{
    const [goal,eaten]=['limit','eaten'].map(name=>document.querySelector('.gx-calorie-'+name)?.textContent.replace(/\D/g,''));
    return goal&&eaten?String(Math.abs(goal-eaten)):'';
  };});
  const uid='activity-test',draft='gramix_manual_draft_'+uid;
  await page.route('**/api/analyze', route=>{sent.push(route.request().postDataJSON());return route.fulfill({contentType:'application/json',body:JSON.stringify({dish_name:'Omelette',total_weight_g:270,calories:300,protein:20,fat:20,carbs:5,ingredients:[{name:'Egg',weight_g:120,calories:180,protein:15,fat:12,carbs:1}]})});});
  // Drafts stored before the dish name was dropped must still open, in grams.
  await page.goto(base+'/main');
  await page.evaluate(k=>localStorage.setItem(k,JSON.stringify({dishName:'Soup',ingredients:[{name:'Rice',weight:'100'}]})),draft);
  await page.goto(base+'/manual-entry');
  const names=page.locator('.me-text-input'), amounts=page.locator('.me-amount-field input');
  await names.first().waitFor();
  assert.equal(await names.count(),1); assert.equal(await names.first().inputValue(),'Rice');
  assert.equal(await amounts.nth(0).inputValue(),''); assert.equal(await amounts.nth(1).inputValue(),'100');
  // One amount per ingredient: pieces clear grams and the other way round.
  await names.first().fill('Egg'); await amounts.nth(0).fill('2'); assert.equal(await amounts.nth(1).inputValue(),'');
  await page.locator('.me-add-ingredient-btn').click();
  await names.nth(1).fill('Milk'); await amounts.nth(3).fill('150');
  await page.reload(); await names.nth(1).waitFor();
  assert.equal(await amounts.nth(0).inputValue(),'2'); assert.equal(await amounts.nth(3).inputValue(),'150');
  if(process.env.SHOT)for(const width of [320,390,1200]){await page.setViewportSize({width,height:width===320?568:844});await page.waitForTimeout(300);await page.screenshot({path:process.env.SHOT+width+'.png'});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
  await page.setViewportSize({width:390,height:844});
  await page.locator('.me-submit-btn').click();
  await page.waitForURL('**/main'); await page.getByText('Omelette').first().waitFor();
  assert.equal(sent[0].text,'Egg 2 pcs, Milk 150g');
  // Nothing is sent without an amount above zero.
  await page.evaluate(k=>localStorage.removeItem(k),draft);
  await page.goto(base+'/manual-entry'); await names.first().fill('Egg'); await amounts.nth(1).fill('0');
  await page.locator('.me-submit-btn').click(); await page.locator('.me-validation-error').waitFor();
  assert.equal(sent.length,1); assert.deepEqual(errors,[]);
  console.log(JSON.stringify({passed:true,manual:true}));
} finally { await browser.close(); }
