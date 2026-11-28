const C = TITAN, $ = s => document.querySelector(s);
const ip = C.SERVER_IP + (C.SERVER_PORT == 25565 ? "" : ":" + C.SERVER_PORT);
const toast = m => { const t = document.createElement("div"); t.className = "toast"; t.textContent = m; $("#toasts").append(t); setTimeout(() => t.remove(), 2800); };
const copy = async () => { try { await navigator.clipboard.writeText(ip); } catch (e) { const t = document.createElement("textarea"); t.value = ip; document.body.append(t); t.select(); try { document.execCommand("copy"); } catch (e2) {} t.remove(); } toast("Server IP copied: " + ip); };
const link = (url, name) => url && url !== "#" ? window.open(url, "_blank", "noopener") : toast("Set " + name + " in config.js");
document.querySelectorAll("[data-ip]").forEach(e => e.textContent = ip);
$("#ver").textContent = C.SERVER_VERSION;
$("#copy").onclick = copy;
$("#bip").textContent = C.BEDROCK_IP; $("#bport").textContent = C.BEDROCK_PORT;
$("#bcopy").onclick = async () => { try { await navigator.clipboard.writeText(C.BEDROCK_IP); } catch (e) { const t = document.createElement("textarea"); t.value = C.BEDROCK_IP; document.body.append(t); t.select(); try { document.execCommand("copy"); } catch (e2) {} t.remove(); } toast("Bedrock IP copied: " + C.BEDROCK_IP + " (port " + C.BEDROCK_PORT + ")"); }; $("#play").onclick = () => { copy(); toast("Paste it in Multiplayer > Add Server"); };
$("#burger").onclick = () => $("nav").classList.toggle("open"); document.querySelectorAll("nav a").forEach(a => a.onclick = () => $("nav").classList.remove("open"));
$("#dbtn").onclick = () => link(C.DISCORD_URL, "DISCORD_URL");
$("#about-chips").innerHTML = C.about.map(a => `<span class="chip">${a}</span>`).join("");
$("#feat").innerHTML = C.features.map(f => `<div class="card rv"><div class="ic">${f[0]}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join("");
$("#rules").innerHTML = C.rules.map(r => `<li class="rv">${r}</li>`).join("");
$("#staff").innerHTML = C.staff.map(s => `<div class="card rv"><div class="ic">🛡️</div><h3>${s[1]}</h3><p>${s[0]}</p></div>`).join("");
$("#faq").innerHTML = C.faq.map(f => `<details class="rv"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");
/* store */
let cat = "All", q = "";
const cats = ["All", ...new Set(C.store.map(s => s[0]))];
$("#cats").innerHTML = cats.map(c => `<button class="chip${c == "All" ? " act" : ""}" data-c="${c}">${c}</button>`).join("");
const drawStore = () => { $("#shop").innerHTML = C.store.filter(s => (cat == "All" || s[0] == cat) && s[1].toLowerCase().includes(q)).map(s => `<div class="card"><div class="ic">${s[4]}</div><h3>${s[1]}</h3><p>${s[2]}</p><div class="price">${s[3]}</div><button class="btn buy">Buy</button></div>`).join("") || "<p class='note'>No items found.</p>"; };
$("#cats").onclick = e => { if (e.target.dataset.c) { cat = e.target.dataset.c; document.querySelectorAll("#cats .chip").forEach(b => b.classList.toggle("act", b == e.target)); drawStore(); } };
$("#q").oninput = e => { q = e.target.value.toLowerCase(); drawStore(); };
$("#shop").onclick = e => { if (e.target.classList.contains("buy")) link(C.STORE_URL, "STORE_URL"); };
drawStore();
/* leaderboard */
let lb = [], tab = "kills";
const drawLb = () => { const rows = [...lb].sort((a, b) => (parseFloat(b[tab]) || 0) - (parseFloat(a[tab]) || 0)); $("#lb tbody").innerHTML = rows.map((r, i) => `<tr><td>#${i + 1}</td><td>${r.player}</td><td>${r.kills}</td><td>${r.deaths}</td><td>$${Number(r.money).toLocaleString()}</td><td>${r.playtime}</td></tr>`).join(""); };
$("#tabs").onclick = e => { if (e.target.dataset.t) { tab = e.target.dataset.t; document.querySelectorAll("#tabs .chip").forEach(b => b.classList.toggle("act", b == e.target)); drawLb(); } };
API.leaderboard().then(r => { lb = r.data; $("#lbnote").textContent = r.sample ? "Sample data. Set LEADERBOARD_API in config.js to show real stats." : ""; drawLb(); });
/* status + discord */
const setStatus = async () => { const s = await API.status(), p = $("#status");
  if (!s) { p.className = "pill"; $("#st").textContent = "STATUS UNAVAILABLE"; $("#pl").textContent = "- / " + C.MAX_PLAYERS; return; }
  p.className = "pill " + (s.online ? "on" : "off"); $("#st").textContent = s.online ? "ONLINE" : "OFFLINE"; $("#pl").textContent = s.online ? s.players + " / " + s.max + " players" : "0 / " + C.MAX_PLAYERS; };
setStatus(); setInterval(setStatus, 60000);
API.discord().then(n => $("#dm").textContent = n == null ? "Join to see members online" : n + " members online");
/* effects */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .12 });
const observe = () => document.querySelectorAll(".rv:not(.in)").forEach(e => io.observe(e)); observe(); document.querySelectorAll("section h2,section .sub").forEach(e => e.classList.add("rv")); observe();
addEventListener("load", () => setTimeout(() => $("#loader").classList.add("off"), 600));
const cv = $("#fx"), x = cv.getContext("2d"); let ps = [];
const sz = () => { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; }; sz(); addEventListener("resize", sz);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let i = 0; i < 55; i++) ps.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, s: 1 + Math.random() * 3, v: .2 + Math.random() * .6, c: Math.random() > .5 ? "139,92,246" : "56,189,248" });
  (function f() { x.clearRect(0, 0, cv.width, cv.height); ps.forEach(p => { p.y -= p.v; if (p.y < -5) { p.y = cv.height + 5; p.x = Math.random() * cv.width; } x.fillStyle = `rgba(${p.c},.7)`; x.fillRect(p.x, p.y, p.s, p.s); }); requestAnimationFrame(f); })();
}
