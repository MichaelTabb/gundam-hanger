const eras=[
["Universal Century","Mobile Suit Gundam, Zeta, ZZ, Char’s Counterattack, Unicorn","#4b7bff"],
["Future Century","G Gundam – the world’s fighting tournament","#ffc828"],
["After Colony","Gundam Wing – five pilots, one mission","#9a8cff"],
["Cosmic Era","Gundam SEED and SEED Destiny","#2fcf6a"],
["Anno Domini","Gundam 00 – Celestial Being","#00c2d1"],
["Post Disaster","Iron-Blooded Orphans – gritty and emotional","#ff7a45"],
["Ad Stella","The Witch from Mercury – school duels and corporate drama","#ff4357"]];
document.getElementById("eras").innerHTML=eras.map((e,i)=>`<div class="era" data-i="${i}" style="--c:${e[2]}"><b>${e[0].toUpperCase()}</b><span>${e[1]}</span></div>`).join("");

const pilots=[
["Amuro Ray","Mobile Suit Gundam","RX-78-2 Gundam","#1e4fe0","A teenage civilian who climbs into a prototype mobile suit and becomes the Federation’s top ace.","He’s the original Gundam pilot and the template for countless heroes.","amuro"],
["Char Aznable","Mobile Suit Gundam","MS-06S Zaku / Sazabi","#d81f33","The masked “Red Comet” of Zeon: charismatic, brilliant and Amuro’s greatest rival.","Red suits, masks and a fierce sense of style. Click for a surprise!","char"],
["Kamille Bidan","Zeta Gundam","Zeta Gundam","#7b4bd8","A hot-headed young Newtype who steals a prototype and joins the fight against a corrupt regime.","His transforming Zeta can switch between suit and fighter.","gen"],
["Domon Kasshu","G Gundam","God Gundam","#e8a900","A martial arts master who fights in the Gundam Fight tournament, and his machine copies his moves.","Big on fists, friendship and burning spirit.","domon"],
["Heero Yuy","Gundam Wing","Wing Gundam Zero","#16a8a0","A quiet, intense pilot sent to Earth to fight for the colonies.","Wing Zero’s angelic feathered wings are among the most iconic designs.","gen"],
["Kira Yamato","Gundam SEED","Strike / Freedom","#2f6bff","A gifted Coordinator forced to fight against his own friends in a divided world.","Freedom’s wings and multi-lock firepower made it a fan favourite.","gen"],
["Setsuna F. Seiei","Gundam 00","Exia / 00 Raiser","#ff4357","A former child soldier who joins Celestial Being to end conflict with powerful GN-drive suits.","Trans-AM turns his machine glowing red and much faster. Try it!","setsuna"],
["Mikazuki Augus","Iron-Blooded Orphans","Gundam Barbatos","#c88a2c","A calm, relentless young fighter who protects his found family at any cost.","Barbatos fights with a heavy mace and brutal efficiency.","gen"],
["Suletta Mercury","The Witch from Mercury","Gundam Aerial","#c64bff","A shy transfer student at a school where duels decide everything. The first girl to lead a main Gundam TV series.","Her suit seems oddly alive. Mystery included.","gen"],
["Banagher Links","Gundam Unicorn","Unicorn Gundam","#b8223a","A young student pulled into a struggle over a hidden secret, who ends up piloting the white Unicorn Gundam.","Its horn splits into a V-fin as it shifts from white Unicorn Mode to glowing red Destroy Mode.","ban"]];
const IMG={"Banagher Links":"images/banagher-links-front.webp","Suletta Mercury":"images/suletta-mercury-front.webp","Mikazuki Augus":"images/mikazuki-augus-front.webp","Setsuna F. Seiei":"images/setsuna-f-seiei-front.webp","Kira Yamato":"images/kira-yamato-front.webp","Heero Yuy":"images/heero-yuy-front.webp","Domon Kasshu":"images/domon-kasshu-front.webp","Kamille Bidan":"images/kamille-bidan-front.webp","Char Aznable":"images/char-aznable-front.webp","Amuro Ray":"images/amuro-ray-front.webp"};
const IMGPOS={"Kamille Bidan":"28%","Char Aznable":"16%","Heero Yuy":"15%","Domon Kasshu":"20%","Setsuna F. Seiei":"36%","Kira Yamato":"3%","Banagher Links":"40%","Suletta Mercury":"12%","Mikazuki Augus":"14%"};
const BPOS={"Kamille Bidan":"30%","Setsuna F. Seiei":"80%","Suletta Mercury":"40%"};
const BTOP={"Kamille Bidan":1,"Domon Kasshu":1,"Suletta Mercury":1,"Banagher Links":1};
const FPOS={"Amuro Ray": "50% 15%", "Kamille Bidan": "40% 20%", "Char Aznable": "45% 15%", "Heero Yuy": "60% 10%", "Domon Kasshu": "40% 50%", "Setsuna F. Seiei": "70% 40%", "Kira Yamato": "35% 10%", "Banagher Links": "50% 35%", "Suletta Mercury": "66% 50%", "Mikazuki Augus": "70% 10%"};
const BIMG={"Banagher Links":"images/banagher-links-back.webp","Suletta Mercury":"images/suletta-mercury-back.webp","Mikazuki Augus":"images/mikazuki-augus-back.webp","Setsuna F. Seiei":"images/setsuna-f-seiei-back.webp","Kira Yamato":"images/kira-yamato-back.webp","Heero Yuy":"images/heero-yuy-back.webp","Domon Kasshu":"images/domon-kasshu-back.webp","Kamille Bidan":"images/kamille-bidan-back.webp","Char Aznable":"images/char-aznable-back.webp","Amuro Ray":"images/amuro-ray-back.webp"};
const grid=document.getElementById("pilots-grid");
grid.innerHTML=pilots.map((p,i)=>`<article class="pilot" data-i="${i}" style="--c:${p[3]}"><div class="in"><div class="f${IMG[p[0]]?" img":""}"${IMG[p[0]]?` style="background-image:linear-gradient(180deg,rgba(5,8,22,0) 35%,rgba(5,8,22,.9) 85%),url(${IMG[p[0]]});background-position:${FPOS[p[0]]||"50% 15%"}"`:""}><div class="top">${p[0].split(" ")[0]}<small>${p[2]}</small></div><div class="body"><h3>${p[0]}</h3><div class="ser">${p[1]}</div><p>${p[4]}</p><div class="tap">Tap to flip</div></div></div><div class="b${BIMG[p[0]]?" hasimg":""}${BTOP[p[0]]?" tt":""}">${BIMG[p[0]]?`<img class="bimg" alt="${p[0]}" src="${BIMG[p[0]]}"${BPOS[p[0]]?` style="object-position:${BPOS[p[0]]} top"`:""}>`:""}<h3>${p[0]}</h3><div class="ser">${p[2]}</div><div class="more">${p[5]}</div><div class="tap">Tap to flip back</div></div></div></article>`).join("");

const toast=document.getElementById("toast");let tt;
function say(m,h){if(h)toast.innerHTML=m;else toast.textContent=m;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove("on"),h?7000:3200)}
function restart(el,c){el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
function haro(){restart(document.getElementById("haro"),"go");say("Haro! Haro! Hello friend!")}

grid.addEventListener("click",e=>{
  const c=e.target.closest(".pilot");if(!c)return;
  c.classList.toggle("open");
  const t=pilots[c.dataset.i][6];
  if(t==="char"){restart(document.getElementById("comet"),"go");say("Three times faster! The Red Comet streaks by.")}
  else if(t==="setsuna"){document.body.classList.toggle("trans");say(document.body.classList.contains("trans")?"TRANS-AM! The whole site glows red.":"Trans-AM finished. Back to normal.")}
  else if(t==="amuro"){say("RX-78-2 online. Weapons ready, go Amuro!")}
  else if(t==="ban"){say("Destroy Mode! The Unicorn’s horn splits into a V-fin.")}
  else if(t==="domon"){say("My hand glows with a roar! Fighting spirit at maximum!")}
  else if(PF[pilots[c.dataset.i][0]]){say(PF[pilots[c.dataset.i][0]])}
});

let n=0,lt=0;
document.getElementById("logo").addEventListener("click",()=>{
  const now=Date.now();n=now-lt<900?n+1:1;lt=now;
  if(n>=5){n=0;haro()}
});

const code=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];let k=0;
addEventListener("keydown",e=>{
  k=(e.key===code[k]||e.key.toLowerCase()===code[k])?k+1:(e.key===code[0]?1:0);
  if(k===code.length){k=0;document.body.classList.remove("nt");void document.body.offsetWidth;document.body.classList.add("nt");say("Newtype awakening… you sensed the secret code!")}
});
const CL={B:["Blue","#1e4fe0"],G:["Green","#1f9a4a"],R:["Red","#d81f33"],W:["White","#8a8fa8"],P:["Purple","#7a3dbd"]};
const decks=[
["ST01","Heroic Beginnings","BW","Mobile Suit Gundam and The Witch from Mercury. Amuro and Suletta lead a balanced deck."],
["ST02","Wings of Advance","BG","Gundam Wing, with Heero’s Wing Gundam and the other pilots."],
["ST03","Zeon’s Rush","GR","Zeon’s Zaku family and veteran aces charge in fast."],
["ST04","SEED Strike","RW","Gundam SEED, built around Kira and the Strike Gundam."],
["ST05","Iron Bloom","PW","Iron-Blooded Orphans. This deck brought the Purple colour into the game."],
["ST06","Clan Unity","GR","Mobile Suit Gundam GQuuuuuuX."],
["ST07","Celestial Drive","GP","Gundam 00 and the Celestial Being pilots."],
["ST08","Flash of Radiance","BR","Mobile Suit Gundam: Hathaway’s Flash."],
["ST09","Destiny Ignition","P","Gundam SEED Destiny. Mostly Purple, in a bigger “Ultimate Deck” box."],
["ST10","Generation Pulse","BW","SD Gundam G Generation Eternal."]];
document.getElementById("decks-grid").innerHTML=decks.map(d=>{const cs=d[2].split("").map(x=>CL[x]);return `<div class="deck" style="--c:${cs[0][1]}"><small>${d[0]}</small><h4>${d[1]}</h4><p>${d[3]}</p><div class="chips">${cs.map(c=>`<span class="chip" style="background:${c[1]}">${c[0]}</span>`).join("")}</div></div>`}).join("");
const PF={"Kamille Bidan":"Zeta transforms in mid-air. Your phone can’t even do that.","Heero Yuy":"Heero accepts your mission. He won’t say thank you.","Kira Yamato":"Freedom is airborne. Multi-lock engaged!","Mikazuki Augus":"Barbatos is ready. Nobody asks him to stop.","Suletta Mercury":"Suletta says: move forward and you gain two."};
const EJ=["Universal Century: one family argument starts a war that lasts decades.","Future Century: countries settle everything with a robot fighting tournament. Efficient!","After Colony: five teenagers, five secret missions, zero small talk.","Cosmic Era: peace talks, but with beam rifles.","Anno Domini: Celestial Being fixes wars by turning up uninvited.","Post Disaster: found family, big hammers, no time to rest.","Ad Stella: the only school where homework is a robot duel."];
const CJ={Red:"Red is three times faster. Allegedly.",Blue:"Blue: calm, cool and slightly smug.",Green:"Green: grow big, then stomp.",White:"White: very Federation. Very shiny.",Purple:"Purple: sneakier than it looks."};
const FJ={"Gunpla":"Step one of any Gunpla build: don’t lose the tiny pieces.","Real robots":"Real robots: still waiting for the real ones to turn up.","Newtypes":"You felt that tap before it happened, didn’t you?"};
function taps(el,n,fn){let c=0,t=0;el.addEventListener("click",()=>{const now=Date.now();c=now-t<900?c+1:1;t=now;if(c>=n){c=0;fn()}})}
function nt(){document.body.classList.remove("nt");void document.body.offsetWidth;document.body.classList.add("nt")}
const h1=document.querySelector(".hero h1");
h1.addEventListener("click",()=>say("Tip: tap the logo five times, or tap the sky to fire beams."));
taps(h1,3,()=>{restart(h1,"shake");say("It’s a Gunpla, not a toy! Please handle with care.")});
document.getElementById("eras").addEventListener("click",e=>{const c=e.target.closest(".era");if(c)say(EJ[c.dataset.i])});
document.addEventListener("click",e=>{const c=e.target.closest(".chip");if(c&&CJ[c.textContent])say(CJ[c.textContent])});
document.querySelectorAll(".fact").forEach(f=>{const q=Object.keys(FJ).find(x=>f.textContent.startsWith(x));if(q)f.addEventListener("click",()=>say(FJ[q]));if(f.textContent.startsWith("Haro"))f.addEventListener("click",haro)});
taps(document.querySelector("#game h2"),3,()=>{document.querySelectorAll(".pilot").forEach(p=>restart(p,"wob"));say('Shields up! <a href="https://www.gundam-gcg.com/en/" target="_blank" rel="noopener">Visit the official Card Game site</a>',1)});
taps(document.querySelector("footer b"),3,()=>{nt();say("Newtype awakening! You felt a tingle.")});
let hf=0;
document.querySelectorAll(".hh").forEach(h=>h.addEventListener("click",e=>{e.stopPropagation();if(h.classList.contains("on"))return;h.classList.add("on");hf++;if(hf<3){say("You found a hidden Haro! ("+hf+" of 3)")}else{restart(document.getElementById("haro"),"go");nt();say("All 3 Haros found! Newtype awakening!")}}));
let bc=0;
document.querySelector(".hero").addEventListener("click",e=>{if(e.target.closest("a,h1,.hh"))return;const r=e.currentTarget.getBoundingClientRect(),b=document.createElement("div");b.className="beam";b.style.top=(e.clientY-r.top)+"px";b.style.color=bc%2?"#4dffb0":"#ff5ec8";e.currentTarget.appendChild(b);setTimeout(()=>b.remove(),900);bc++;if(bc===12){bc=0;say("Easy there, pilot! You’ll run out of energy.")}});
