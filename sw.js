// Keeps the whole game on the device, so it also opens without internet.
// A new version is fetched quietly in the background and used the next time the game is opened.
const GAME='firefly-gem-95f6d338',FILES=["./","voice.mp3?95f6d338","fx.mp3?95f6d338","town.mp3?95f6d338","castle.mp3?95f6d338","fight.mp3?95f6d338","boss.mp3?95f6d338","party.mp3?95f6d338"],
  FONTS="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=DynaPuff:wght@500;700&display=swap";
addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(GAME);
  await c.addAll(FILES.map(f=>new Request(f,{cache:f==='./'?'reload':'default'})));
  if(!(await (await c.match('./')).text()).includes('?95f6d338'))throw Error('the old page came back, try again at the next visit');
  try{
    const css=await fetch(FONTS),text=await css.clone().text();await c.put(FONTS,css);
    await c.addAll([...new Set(text.split('@font-face').filter(f=>!f.includes('unicode-range')||f.includes('U+0000-00FF')).flatMap(f=>f.match(/https:[^)]+/)||[]))]);
  }catch{} // without them the game uses the device's own letters
})()));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith('firefly-gem-')&&k!==GAME).map(k=>caches.delete(k))))));
addEventListener('fetch',e=>{
  if(e.request.method==='GET')e.respondWith(caches.open(GAME).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)));
});
