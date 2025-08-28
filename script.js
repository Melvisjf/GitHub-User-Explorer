const API = "https://api.github.com";
const PER_PAGE = 20;
const WAIT = 450; 


let mode = "browse"; 
let sinceId = 0; 
let q = ""; 
let page = 1; 


const list = document.getElementById("user-list");
const btn = document.getElementById("load-more");
const search = document.getElementById("search");
const listErr = document.getElementById("list-error");
const detailErr = document.getElementById("detail-error");


const placeholder = document.getElementById("placeholder");
const profile = document.getElementById("profile");


const avatar = document.getElementById("profile-avatar");
const nameEl = document.getElementById("profile-name");
const loginEl = document.getElementById("profile-login");
const bioEl = document.getElementById("profile-bio");
const locEl = document.getElementById("profile-location");
const companyEl = document.getElementById("profile-company");
const followersEl = document.getElementById("profile-followers");
const followingEl = document.getElementById("profile-following");
const reposEl = document.getElementById("profile-repos");
const linkEl = document.getElementById("profile-link");


function debounce(fn, ms) {
let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}


function clearList() { list.innerHTML = ""; }
function showListError(m="") { listErr.textContent = m; }
function showDetailError(m="") { detailErr.textContent = m; }


function renderUsers(arr, append=false) {
if (!append) clearList();
arr.forEach((u, i) => {
const li = document.createElement("li");
li.className = "user-item";
li.style.animationDelay = (i * 40) + "ms"; 
li.innerHTML = `
<img class="user-avatar" src="${u.avatar_url}" alt="${u.login}">
<div><strong>${u.login}</strong><div>ID ${u.id}</div></div>
`;
li.onclick = () => loadProfile(u.login);
list.appendChild(li);
});
}


async function getJSON(url) {
const r = await fetch(url);
if (!r.ok) {
if (r.status === 403) throw new Error("Rate limit. Try again soon.");
throw new Error("Request failed: " + r.status);
}
return r.json();
}


loadBrowse(false);