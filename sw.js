// Keeps the whole game on the device, so it also opens without internet.
// A new version is fetched quietly in the background and used the next time the game is opened.
const GAME='firefly-gem-82e6474e',FILES=["./","voice.mp3?82e6474e","fx.mp3?82e6474e","say-farm.mp3?82e6474e","say-mill.mp3?82e6474e","say-woods.mp3?82e6474e","say-garden.mp3?82e6474e","say-castle.mp3?82e6474e","say-kitchen.mp3?82e6474e","say-ice.mp3?82e6474e","say-library.mp3?82e6474e","say-tower.mp3?82e6474e","town.mp3?82e6474e","castle.mp3?82e6474e","fight.mp3?82e6474e","boss.mp3?82e6474e","party.mp3?82e6474e","farm.mp3?82e6474e","mill.mp3?82e6474e","woods.mp3?82e6474e","garden.mp3?82e6474e","kitchen.mp3?82e6474e","ice.mp3?82e6474e","library.mp3?82e6474e","tower.mp3?82e6474e"],
  FONTS="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=DynaPuff:wght@500;700&display=swap";
addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(GAME);
  await c.addAll(FILES.map(f=>new Request(f,{cache:f==='./'?'reload':'default'})));
  if(!(await (await c.match('./')).text()).includes('?82e6474e'))throw Error('the old page came back, try again at the next visit');
  try{
    const css=await fetch(FONTS),text=await css.clone().text();await c.put(FONTS,css);
    await c.addAll([...new Set(text.split('@font-face').filter(f=>!f.includes('unicode-range')||f.includes('U+0000-00FF')).flatMap(f=>f.match(/https:[^)]+/)||[]))]);
  }catch{} // without them the game uses the device's own letters
})()));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith('firefly-gem-')&&k!==GAME).map(k=>caches.delete(k))))));
addEventListener('fetch',e=>{
  if(e.request.method==='GET')e.respondWith(caches.open(GAME).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)));
});
