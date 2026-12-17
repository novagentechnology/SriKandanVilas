const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const data = require('../client/menu.js');
const source = fs.readFileSync(require('node:path').join(__dirname,'../client/js/menu-source.js'),'utf8');
function setup(fetch) {
 const context = {MENU_DATA:data,location:{href:'https://restaurant.test/menu.html',origin:'https://restaurant.test'},URL,AbortController,setTimeout,clearTimeout,fetch,console:{warn(){}}};
 vm.createContext(context); vm.runInContext(source,context); return context.MenuSource;
}
(async () => {
 const api=setup();
 const row={id:'chicken-standard',name:'Chicken Fried Rice Basmathi',category:'Fried Rice Basmathi',price:'Rs. 1,000.50',portion:'Standard Portion',isVeg:'false',isPopular:'TRUE',isSignature:'false',spiceLevel:'2',tamilName:'தமிழ்',description:'<script>alert(1)</script>',image:'images/ghee_dosa.jpg'};
 const items=api.normalize([row,row,{...row,id:'full',portion:'Full Portion'},{...row,id:'bad',price:'950oops'},null]);
 assert.equal(items.length,2); assert.equal(items[0].price,1000.50); assert.equal(items[0].isVeg,false); assert.equal(items[0].isPopular,true); assert.equal(items[0].category,'fried-rice'); assert.equal(items[0].tamilName,'தமிழ்');
 assert.equal(items[0].image,'https://restaurant.test/images/ghee_dosa.jpg');
 assert.equal(api.image('javascript:alert(1)'),api.fallbackImage);
 assert.equal(api.image('http://external.test/food.jpg'),api.fallbackImage);
 assert.equal(api.image('https://external.test/food.jpg'),'https://external.test/food.jpg');
 assert.ok(!api.escape(row.description).includes('<script>'));
 assert.equal(api.normalize([{...row,id:'',portion:'Standard Portion'}])[0].id,api.normalize([{...row,id:'',portion:'Standard Portion'}])[0].id);
 assert.equal(data.MENU_ITEMS.length,0);
 let calls=0;const live=setup(async(url,options)=>{calls++;assert.equal(url,data.RESTAURANT_CONFIG.publicMenuApiUrl);assert.equal(options.method,'GET');assert.equal(options.cache,'default');return {ok:true,json:async()=>[row]};});
 const [a,b]=await Promise.all([live.load(),live.load()]);assert.equal(calls,1);assert.equal(a,b);assert.equal(a.source,'live');
 let fallbackCalls=0;const fallback=setup(async(url,options)=>{fallbackCalls++;if(url===data.RESTAURANT_CONFIG.publicMenuApiUrl){return {ok:false,status:503};}assert.equal(url,data.RESTAURANT_CONFIG.sheetDbApiUrl);assert.equal(options.cache,'no-store');return {ok:true,json:async()=>[row]};});
 const fbRes=await fallback.load();assert.equal(fallbackCalls,2);assert.equal(fbRes.source,'live');assert.equal(fbRes.items.length,1);
 const empty=await setup(async()=>({ok:true,json:async()=>[]})).load();assert.equal(empty.items.length,0);assert.equal(empty.source,'live');
 const bad=await setup(async()=>({ok:true,json:async()=>[{name:'bad',price:''}]})).load();assert.equal(bad.source,'invalid');assert.equal(bad.items.length,0);
 const failed=await setup(async()=>{throw new Error('offline')}).load();assert.equal(failed.source,'error');assert.equal(failed.items.length,0);
 const http=await setup(async()=>({ok:false,status:500})).load();assert.equal(http.source,'error');
 const timeout=await setup((url,options)=>new Promise((resolve,reject)=>options.signal.addEventListener('abort',()=>reject(new Error('timeout'))))).load();assert.equal(timeout.source,'error');
 console.log('PASS: normalization, decimals, booleans, portions, IDs, duplicates, escaping, image URLs, poster data, request deduplication, live/empty/invalid/HTTP/network/timeout states.');
})().catch(e=>{console.error(e);process.exitCode=1;});
