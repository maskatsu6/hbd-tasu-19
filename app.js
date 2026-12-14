// HBD Tasu 19 — personalize the 19 notes and letter below.
const messages = [
"Your smile can make an ordinary day feel beautiful.",
"I love the way you make little moments special.",
"Thank you for being part of my story.",
"Your happiness will always matter to me.",
"I hope you never stop believing in yourself.",
"You deserve every beautiful thing life can offer.",
"Even quiet moments feel special with you.",
"I am grateful for every memory we have made.",
"Your eyes hold a thousand little stories.",
"I love hearing you laugh.",
"May Allah keep your heart peaceful and happy.",
"You make distance feel a little smaller.",
"I will always cheer for your dreams.",
"Thank you for all the little things you do.",
"Your presence is a gift I never take for granted.",
"I hope this year brings you closer to every dream.",
"Please take care of that beautiful smile.",
"Whatever comes, I wish you strength and peace.",
"And the nineteenth thing: I choose you, again and again. ♡"
];

const $ = (s) => document.querySelector(s);
const sections = ["intro","welcome","birthdaydate","memories","littlethings","letter","song","final"];
function show(id){sections.forEach(x=>$("#"+x).classList.toggle("hidden",x!==id));window.scrollTo({top:0,behavior:"smooth"});}
let surpriseStarted = false;
function start(){
  $("#openEnvelope").classList.add("open");
  if (!surpriseStarted) {
    surpriseStarted = true;
    const audio = $("#audio");
    audio.volume = 0.75;
    audio.play().catch(() => {
      // Some browsers may still require a second tap on the visible play control.
      $("#play").textContent = "▶";
    });
  }
  setTimeout(()=>show("welcome"),650);
}
$("#begin").addEventListener("click",start);
$("#openEnvelope").addEventListener("click",start);
$("#openEnvelope").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();start();}});
document.querySelectorAll(".next").forEach(b=>b.addEventListener("click",()=>show(b.dataset.next)));
$("#restart").addEventListener("click",()=>show("intro"));

messages.forEach((msg,i)=>{
  const b=document.createElement("button"); b.className="mini-env"; b.textContent="✉"; b.setAttribute("aria-label",`Open message ${i+1}`);
  b.addEventListener("click",()=>{$("#messageText").textContent=msg;$("#messageModal").classList.remove("hidden");});
  $("#envelopes").appendChild(b);
});
$("#closeModal").addEventListener("click",()=>$("#messageModal").classList.add("hidden"));
$("#messageModal").addEventListener("click",e=>{if(e.target.id==="messageModal")$("#messageModal").classList.add("hidden");});

$("#photoInput").addEventListener("change",e=>{
  const grid=$("#photoGrid"); grid.innerHTML="";
  [...e.target.files].forEach(file=>{if(!file.type.startsWith("image/"))return;const img=document.createElement("img");img.alt="A memory";img.src=URL.createObjectURL(file);grid.appendChild(img);});
});
$("#play").addEventListener("click",()=>{
  const a=$("#audio");
  if(a.paused) a.play().catch(()=>{});
  else a.pause();
});
$("#audio").addEventListener("play",()=>$("#play").textContent="Ⅱ");
$("#audio").addEventListener("pause",()=>$("#play").textContent="▶");


// Persistent background music control (available on every section).
const musicToggle = $("#musicToggle");
$("#audio").addEventListener("play", () => {
  $("#play").textContent = "Ⅱ";
  musicToggle.textContent = "Ⅱ";
  document.body.classList.add("music-playing");
});
$("#audio").addEventListener("pause", () => {
  $("#play").textContent = "▶";
  musicToggle.textContent = "♫";
  document.body.classList.remove("music-playing");
});
musicToggle.addEventListener("click", () => {
  const audio = $("#audio");
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
});
