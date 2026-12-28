const fs=require('fs'),path=require('path'),assert=require('assert');
const dir=__dirname,html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
let pass=0;function t(name,fn){try{fn();pass++;console.log('ok -',name)}catch(e){console.error('FAIL -',name,e.message);process.exitCode=1}}
const files=fs.readdirSync(dir).sort();
t('exactly 9 files',()=>assert.deepStrictEqual(files,['BRANCH-PROTECTION.md','CODEOWNERS','CODE_OF_CONDUCT.md','CONTRIBUTING.md','LICENSE','README.md','icon.webp','index.html','test.js']));
t('title/version/price/author',()=>{for(const s of ['Xgo Stream v1000.0','US$19','By Joel Garland','All Rights Reserved'])assert(html.includes(s),s)});
t('style spec',()=>{for(const s of ['15.5px','font-size:15px','prefers-reduced-motion','class="rail"','watermark','How it works — picture guide'])assert(html.includes(s),s)});
// extract pure logic
const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
const pure=script.split('if(typeof document')[0];
const mod={exports:{}};new Function('module','exports',pure)(mod,mod.exports);
const {CATEGORIES,CHANNELS,CLIPS,LINKS,filterChannels,sortChannels,toggleIn,isSecret,fmtTime,clipTitle,cameraConstraints,cameraErrorMessage,SCENES,SCENE_MOTION,sceneForCategory,wheelPixels,SOUND_TRACKS,soundTrackForCategory,clampVolume}=mod.exports;
t('categories',()=>{assert.strictEqual(CATEGORIES.length,9);assert(CATEGORIES.includes('Just Chatting'))});
t('12 fictional channels unique',()=>{assert.strictEqual(CHANNELS.length,12);assert.strictEqual(new Set(CHANNELS.map(c=>c.id)).size,12);CHANNELS.forEach(c=>assert(CATEGORIES.includes(c.cat)))});
t('filter category',()=>assert(filterChannels(CHANNELS,'FPS','').every(c=>c.cat==='FPS')&&filterChannels(CHANNELS,'FPS','').length===2));
t('filter search',()=>assert(filterChannels(CHANNELS,'All','racing').length>=2));
t('filter no match',()=>assert.strictEqual(filterChannels(CHANNELS,'All','zzzz').length,0));
t('sort followers desc',()=>{const s=sortChannels(CHANNELS,'followers');assert(s[0].followers>=s[1].followers)});
t('sort name',()=>assert.strictEqual(sortChannels(CHANNELS,'name')[0].name,'BeatShed'));
t('toggle follow',()=>{assert.deepStrictEqual(toggleIn(['a'],'b'),['a','b']);assert.deepStrictEqual(toggleIn(['a','b'],'a'),['b'])});
t('secret guard',()=>{assert(isSecret('password: hunter2'));assert(isSecret('stream key = abc'));assert(!isSecret('great play!'))});
t('fmtTime',()=>{assert.strictEqual(fmtTime(0),'00:00');assert.strictEqual(fmtTime(75),'01:15');assert.strictEqual(fmtTime(-5),'00:00')});
t('clip title',()=>assert.strictEqual(clipTitle('NovaOutback',65),'NovaOutback demo clip at 01:05'));
t('clips data',()=>assert.strictEqual(CLIPS.length,6));
t('official twitch links only',()=>{assert.strictEqual(LINKS.length,5);LINKS.forEach(l=>assert(l.url.startsWith('https://www.twitch.tv/')||l.url.startsWith('https://dashboard.twitch.tv/')||l.url.startsWith('https://help.twitch.tv/'),l.url))});
t('no fake live viewer counts',()=>{assert(!/\d[\d,]*\s+viewers/i.test(html));assert(html.includes('no fake live viewer counts'))});
t('honest limits',()=>{for(const s of ['SIMULATED','not a real broadcast','Not affiliated with Twitch','never share it','AI-generated illustration'])assert(html.includes(s),s)});
t('tabs present',()=>{for(const s of ['Following','Live','Clips','2026 Recap'])assert(html.includes(s),s)});
t('pages present',()=>{for(const id of ['home','following','live','clips','browse','channels','chat','studio','recap','help'])assert(html.includes(`id="page-${id}"`),id)});
t('no external scripts/styles',()=>{assert(!/<script[^>]+src=/.test(html));assert(!/<link[^>]+rel="stylesheet"/.test(html))});
t('embedded icon matches icon.webp',()=>{const b64=fs.readFileSync(path.join(dir,'icon.webp')).toString('base64');assert(html.split(b64).length-1>=3)});
t('hero embedded',()=>assert((html.match(/data:image\/webp;base64,/g)||[]).length>=12));
t('unique ids',()=>{const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);assert.strictEqual(ids.length,new Set(ids).size,ids.join(','))});
t('camera preview wired',()=>{for(const x of ['id="cameraPreview"','id="cameraStart"','id="cameraStop"','id="cameraSwitch"','id="cameraMic"','getUserMedia','playsinline','srcObject','getTracks().forEach'])assert(html.includes(x),x)});
t('camera permission/https/fallback explained',()=>{for(const x of ['tap Allow','https://','sandboxed app preview','site settings','local preview only','simulated preview below','never asked for camera permission'])assert(html.includes(x),x)});
t('camera constraints',()=>{assert.strictEqual(cameraConstraints('user',false).video.facingMode,'user');assert.strictEqual(cameraConstraints('environment',true).video.facingMode,'environment');assert.strictEqual(cameraConstraints('user',true).audio,true);assert.strictEqual(cameraConstraints('bogus',false).video.facingMode,'user')});
t('camera error messages',()=>{assert(/https/.test(cameraErrorMessage('NotAllowedError',false)));assert(/Allow/.test(cameraErrorMessage('NotAllowedError',true)));assert(/No usable camera/.test(cameraErrorMessage('NotFoundError',true)));assert(/busy/.test(cameraErrorMessage('NotReadableError',true)))});
t('scrolling icon rail',()=>{for(const x of ['id="railButtons"','id="railUp"','id="railDown"','overflow-y:auto','scrollBy','scrollIntoView','-webkit-overflow-scrolling:touch'])assert(html.includes(x),x)});

t('realistic generated scene per category',()=>{const cats=CATEGORIES.slice(1);assert.deepStrictEqual(Object.keys(SCENES).sort(),[...cats].sort());cats.forEach(c=>{assert(SCENES[c].startsWith('data:image/webp;base64,'),c);assert(SCENES[c].length>20000,c);assert.strictEqual(sceneForCategory(c),SCENES[c]);assert(SCENE_MOTION[c],c)});assert.strictEqual(new Set(Object.values(SCENES)).size,8);assert.strictEqual(sceneForCategory('Unknown'),SCENES.FPS)});
t('realistic thumbnails labelled simulated',()=>{for(const x of ['AI-generated simulated ${c.cat} stream thumbnail','AI-generated simulated thumbnail — not a real broadcast','AI-generated simulated ${cat} clip thumbnail','● SIMULATED','thumbCat','thumbPlay'])assert(html.includes(x),x)});
t('animated category scenes in player',()=>{for(const x of ['sceneImgs','drawImage(im','drawCategoryMotion(current.cat)','moving crosshair','speed lines','rising bubbles','voice bars','animated equaliser','brush trail','scanlines','wave arcs','reducedMotion'])assert(html.includes(x),x)});
t('all icons scroll wheel',()=>{for(const x of ['addWheelScroll($("#rail"),$("#railButtons"),"y")','addWheelScroll($(".tabs"),$(".tabs"),"x")','addWheelScroll($("#chips"),$("#chips"),"x")','addEventListener("wheel"','{passive:false}','Scroll icon buttons with mouse wheel'])assert(html.includes(x),x);assert.strictEqual(wheelPixels(10,0,600),10);assert.strictEqual(wheelPixels(2,1,600),32);assert.strictEqual(wheelPixels(1,2,600),600);assert.strictEqual(wheelPixels('x',0,600),0)});
t('synthesized sound track per category',()=>{const cats=CATEGORIES.slice(1);assert.deepStrictEqual(Object.keys(SOUND_TRACKS).sort(),[...cats].sort());cats.forEach(c=>{const x=soundTrackForCategory(c);assert(x.notes.length===8&&x.bass.length===4,c);assert(x.tempo>=260&&x.tempo<=560,c)});assert.strictEqual(soundTrackForCategory('Unknown'),SOUND_TRACKS.FPS);assert.strictEqual(clampVolume(150),100);assert.strictEqual(clampVolume(-1),0);assert.strictEqual(clampVolume('x'),70)});
t('mute on/off + volume wired',()=>{for(const s of ['id="muteBtn"','id="volume"','aria-pressed','🔇 Sound off','🔊 Sound on','function setSound','function startMusic','function stopMusic','AudioContext','synthesized live in your browser','xgoStreamSound','visibilitychange','addWheelScroll($(".controls"),$(".controls"),"x")','aria-current'])assert(html.includes(s),s)});
t('categorized icon scroll wheel groups',()=>{for(const s of ['class="railGroup"','data-category="${p[3]}"','"Watch"','"Discover"','"Chat & Create"','"Your Space"','"Support"'])assert(html.includes(s),s)});

t('PC phone PlayStation gamepad',()=>{for(const s of ['PC / phone / PlayStation browser + gamepad','@media(min-width:1024px)','@media(max-width:480px)','@media(pointer:coarse)','viewport-fit=cover','navigator.getGamepads','gamepadconnected','PlayStation','moveFocus','cyclePage','ArrowLeft','deviceBar',':focus-visible'])assert(html.includes(s),s)});
console.log(`\n${pass} passed${process.exitCode?' (with failures)':''}`);
