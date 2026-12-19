// Firebase setup: paste your project's web app config into firebaseConfig below.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};
const configured = !Object.values(firebaseConfig).some(v => v.startsWith("PASTE_"));
let auth = null, db = null, currentUser = null, demo = false;
if (configured) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app); db = getFirestore(app);
}

const quests = [
  ["Movement break","Take a comfortable walk, stretch, or enjoy another movement activity."],
  ["Strength basics","Try a gentle, beginner-friendly bodyweight session with comfortable breaks."],
  ["Recovery mission","Make time for rest, water, and a relaxing activity."]
];
let state = { xp: 0, completed: [] };
const $ = id => document.getElementById(id);
const show = (id, yes) => $(id).classList.toggle("hidden", !yes);

function render() {
  const level = Math.floor(state.xp / 100) + 1;
  $("level").textContent = `LEVEL ${level}`;
  $("levelSmall").textContent = level;
  $("xpText").textContent = `${state.xp % 100} / 100 XP`;
  $("xpBar").style.width = `${state.xp % 100}%`;
  $("totalXp").textContent = state.xp;
  $("questCount").textContent = state.completed.length;
  $("rank").textContent = level < 3 ? "E-RANK" : level < 6 ? "D-RANK" : "C-RANK";
  $("recordText").textContent = state.completed.length
    ? `${state.completed.length} quest(s) cleared. Every small step counts.`
    : "Your completed quests will appear here.";
  $("questList").innerHTML = "";
  quests.forEach(([name, desc], i) => {
    const done = state.completed.includes(i);
    const card = document.createElement("article");
    card.className = "quest";
    const top = document.createElement("div"); top.className = "quest-top";
    const h = document.createElement("h3"); h.textContent = name;
    const reward = document.createElement("span"); reward.className = "reward"; reward.textContent = "+25 XP";
    top.append(h,reward);
    const p = document.createElement("p"); p.textContent = desc;
    const btn = document.createElement("button"); btn.disabled = done;
    btn.textContent = done ? "QUEST CLEARED ✓" : "MARK AS COMPLETE";
    btn.addEventListener("click", () => completeQuest(i));
    card.append(top,p,btn); $("questList").append(card);
  });
}

async function loadProgress(user) {
  const snap = await getDoc(doc(db,"players",user.uid));
  state = snap.exists() ? { xp: snap.data().xp || 0, completed: snap.data().completed || [] } : {xp:0,completed:[]};
  await saveProgress();
}
async function saveProgress() {
  if (currentUser && db) await setDoc(doc(db,"players",currentUser.uid), {
    xp: state.xp, completed: state.completed, updatedAt: Date.now()
  }, {merge:true});
}
async function completeQuest(i) {
  if (state.completed.includes(i)) return;
  state.completed.push(i); state.xp += 25; render();
  try { await saveProgress(); } catch(e) { $("authMessage").textContent = "Cloud sync failed. Check your connection."; }
}

$("loginBtn").onclick = async () => {
  $("authMessage").textContent = "";
  if (!configured) { $("authMessage").textContent = "Firebase is not configured yet. Use demo mode or complete the setup in README."; return; }
  try { await signInWithEmailAndPassword(auth,$("email").value.trim(),$("password").value); }
  catch(e) { $("authMessage").textContent = e.message; }
};
$("registerBtn").onclick = async () => {
  $("authMessage").textContent = "";
  if (!configured) { $("authMessage").textContent = "Firebase is not configured yet. Complete the setup in README."; return; }
  try { await createUserWithEmailAndPassword(auth,$("email").value.trim(),$("password").value); }
  catch(e) { $("authMessage").textContent = e.message; }
};
$("demoBtn").onclick = () => {
  demo = true; currentUser = null; state = {xp:0,completed:[]};
  $("playerName").textContent = "ROOKIE HUNTER"; show("authPanel",false); show("appPanel",true); render();
};
$("signOutBtn").onclick = async () => {
  if (auth && currentUser) await signOut(auth);
  currentUser = null; demo = false; state = {xp:0,completed:[]};
  show("appPanel",false); show("authPanel",true); show("signOutBtn",false);
};
if (auth) onAuthStateChanged(auth, async user => {
  currentUser = user;
  if (user) {
    try { await loadProgress(user); } catch(e) { state = {xp:0,completed:[]}; }
    $("playerName").textContent = (user.email || "HUNTER").split("@")[0].toUpperCase();
    show("authPanel",false); show("appPanel",true); show("signOutBtn",true); render();
  } else if (!demo) {
    show("authPanel",true); show("appPanel",false); show("signOutBtn",false);
  }
});
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
