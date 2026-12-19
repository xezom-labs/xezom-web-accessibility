"use strict";

const tabList = document.querySelector("#tabs");
const tabs = Array.from(tabList.querySelectorAll("button"));
let selected = tabs[0];

function moveStop(target) {
  for (const tab of tabs) tab.tabIndex = tab === target ? 0 : -1;
}

function activate(target) {
  selected = target;
  moveStop(target);
  for (const tab of tabs) {
    tab.setAttribute("aria-selected", String(tab === selected));
    document.getElementById(tab.getAttribute("aria-controls")).hidden = tab !== selected;
  }
}

tabList.setAttribute("role", "tablist");
tabList.setAttribute("aria-label", "Bakery information");
tabs.forEach((tab, index) => {
  tab.setAttribute("role", "tab");
  const panel = document.getElementById(tab.getAttribute("aria-controls"));
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;
  tab.addEventListener("click", () => {
    activate(tab);
    tab.focus();
  });
  tab.addEventListener("keydown", event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const step = getComputedStyle(tabList).direction === "rtl" ? -1 : 1;
    const next = new Map([
      ["ArrowRight", index + step], ["ArrowLeft", index - step],
      ["Home", 0], ["End", tabs.length - 1]
    ]).get(event.key);
    if (next === undefined) return;
    event.preventDefault();
    const target = tabs[(next + tabs.length) % tabs.length];
    moveStop(target);
    target.focus();
  });
});
tabList.addEventListener("focusout", event => {
  if (!tabList.contains(event.relatedTarget)) moveStop(selected);
});
activate(selected);
tabList.hidden = false;

const body = document.querySelector("tbody");
const allRows = Array.from(body.rows);
const sort = document.querySelector("#sort");
const button = document.createElement("button");
const query = document.querySelector("#query");
const feedback = document.querySelector("[role=status]");
let rows = allRows;
let ascending = true;
let generation = 0;

function render() {
  sort.setAttribute("aria-sort", ascending ? "ascending" : "descending");
  button.textContent = ascending ? "Time (earliest first)" : "Time (latest first)";
  body.replaceChildren(...(ascending ? rows : rows.slice().reverse()));
}

// A test can replace this local lookup with controlled, out-of-order responses.
async function findClasses(term) {
  return allRows.filter(row => row.cells[1].textContent.toLowerCase().includes(term));
}

async function search() {
  const request = ++generation;
  const pending = setTimeout(() => {
    if (request === generation) feedback.textContent = "Searching…";
  }, 400);
  try {
    const matches = await findClasses(query.value.trim().toLowerCase());
    if (request !== generation) return;
    rows = matches;
    render();
    feedback.textContent = rows.length ? "Classes found: " + rows.length : "No classes found. Try another name.";
  } catch {
    if (request !== generation) return;
    feedback.textContent = "Search failed. Previous results remain. Edit the search or clear it to retry.";
  } finally {
    clearTimeout(pending);
  }
}

button.addEventListener("click", () => {
  ascending = !ascending;
  render();
});
sort.replaceChildren(button);
render();
query.addEventListener("input", search);
document.querySelector("#clear").addEventListener("click", () => {
  query.value = "";
  query.focus();
  search();
});
document.querySelector("#filter").hidden = false;
