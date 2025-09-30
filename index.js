let bank = [];
let odds = [];
let evens = [];
function add_in_bank(number) {
  if (!isNaN(number)) {
    bank.push(number);
    renderApp();
  }
}
function sort_one() {
  if (bank.length > 0) {
    const num = bank.shift();
    if (num % 2 === 0) evens.push(num);
    else odds.push(num);
    renderApp();
  }
}
function sort_all() {
  while (bank.length > 0) {
    sort_one();
  }
}
function new_form() {
  const form = document.createElement("form");
  const label = document.createElement("label");
  label.textContent = "Add number to the bank: ";
  const input = document.createElement("input");
  input.type = "number";
  input.name = "number";
  label.appendChild(input);
  form.appendChild(label);
  const add_button = document.createElement("button");
  add_button.type = "submit";
  add_button.textContent = "Add number";
  add_button.dataset.action = "add";
  form.appendChild(add_button);
  const sort_one_button = document.createElement("button");
  sort_one_button.type = "submit";
  sort_one_button.textContent = "Sort 1";
  sort_one_button.dataset.action = "sort_one";
  form.appendChild(sort_one_button);
  const sort_all_button = document.createElement("button");
  sort_all_button.type = "submit";
  sort_all_button.textContent = "Sort All";
  sort_all_button.dataset.action = "sort_all";
  form.appendChild(sort_all_button);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const action = e.submitter.dataset.action;
    const value = parseInt(input.value, 10);

    if (action === "add") {
      add_in_bank(value);
      input.value = "";
    } else if (action === "sort_one") {
      sort_one();
    } else if (action === "sort_all") {
      sort_all();
    }
  });
  return form;
}
function createSection(title, arr) {
  const container = document.createElement("div");
  container.className = "section";
  const heading = document.createElement("h2");
  heading.textContent = title;
  container.appendChild(heading);
  const box = document.createElement("input");
  box.type = "text";
  box.readOnly = true;
  box.value = arr.join(" ");
  container.appendChild(box);
  return container;
}
function renderApp() {
  const app = document.getElementById("app");
  app.innerHTML = "";
  const title = document.createElement("h1");
  title.textContent = "Odds and Evens";
  app.appendChild(title);
  app.appendChild(new_form());
  app.appendChild(createSection("Bank", bank));
  app.appendChild(createSection("Odds", odds));
  app.appendChild(createSection("Evens", evens));
}
renderApp();

