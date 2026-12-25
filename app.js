// Replace with your OAuth Web client ID from Google Cloud Console.
const GOOGLE_CLIENT_ID = "343782696021-adfu052l14jsr8itjkshbcrpolhcs1gi.apps.googleusercontent.com";
const OWNER_EMAIL = "subbarao25@gmail.com";

let projects = [];
let isOwner = false;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";

async function load() {
  try {
    const r = await fetch("data/projects.json", { cache: "no-cache" });
    projects = await r.json();
  } catch { projects = []; }
  render();
}

function render() {
  const pub = projects.filter(p => p.status !== "Draft");
  const hasPub = pub.length > 0;
  document.getElementById("work").hidden = !hasPub;
  document.getElementById("nav-work").hidden = !hasPub;
  document.getElementById("projects").innerHTML = pub.map(p => `
    <div class="card"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
    ${safeUrl(p.url) ? `<a href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener">Open</a>` : ""}</div>`).join("") || "<p>Nothing published yet.</p>";
  const list = document.getElementById("admin-list");
  list.innerHTML = projects.map((p, i) =>
    `<li>${esc(p.title)} (${esc(p.status)})<button data-edit="${i}">Edit</button><button data-del="${i}">Delete</button></li>`).join("");
}

function parseJwt(t) {
  const b = t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(decodeURIComponent(atob(b).split("").map(c => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join("")));
}

function onCredential(resp) {
  const c = parseJwt(resp.credential);
  if (c.email_verified && c.email.toLowerCase() === OWNER_EMAIL && c.aud === GOOGLE_CLIENT_ID) {
    isOwner = true;
    sessionStorage.setItem("cred", resp.credential);
    showOwner(c.email);
  } else {
    alert("This Google account is not authorized to manage the site.");
  }
}

function showOwner(email) {
  document.getElementById("g_signin").hidden = true;
  const who = document.getElementById("who");
  who.textContent = email; who.hidden = false;
  document.getElementById("signout").hidden = false;
  document.getElementById("manage").hidden = false;
}

function signOut() {
  sessionStorage.removeItem("cred");
  google.accounts.id.disableAutoSelect();
  location.reload();
}

function initGoogle() {
  if (!window.google || !google.accounts) { return setTimeout(initGoogle, 300); }
  google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: onCredential });
  google.accounts.id.renderButton(document.getElementById("g_signin"), { theme: "outline", size: "medium" });
  const saved = sessionStorage.getItem("cred");
  if (saved) {
    try {
      const c = parseJwt(saved);
      if (c.exp * 1000 > Date.now() && c.email.toLowerCase() === OWNER_EMAIL) { isOwner = true; showOwner(c.email); }
    } catch { /* ignore */ }
  }
}

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  if (!isOwner) return;
  const item = {
    title: document.getElementById("f-title").value.trim(),
    url: document.getElementById("f-url").value.trim(),
    desc: document.getElementById("f-desc").value.trim(),
    status: document.getElementById("f-status").value
  };
  const i = projects.findIndex(p => p.title === item.title);
  if (i >= 0) projects[i] = item; else projects.push(item);
  e.target.reset(); render();
});

document.getElementById("admin-list").addEventListener("click", e => {
  if (!isOwner) return;
  const d = e.target.dataset;
  if (d.del !== undefined) { projects.splice(+d.del, 1); render(); }
  if (d.edit !== undefined) {
    const p = projects[+d.edit];
    document.getElementById("f-title").value = p.title;
    document.getElementById("f-url").value = p.url || "";
    document.getElementById("f-desc").value = p.desc;
    document.getElementById("f-status").value = p.status;
  }
});

document.getElementById("export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(projects, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "projects.json"; a.click();
});

document.getElementById("signout").addEventListener("click", signOut);
document.getElementById("yr").textContent = new Date().getFullYear();
load(); initGoogle();
