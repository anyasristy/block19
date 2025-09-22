let bank= [];
let odds =[];
let evens= [];
function renderApp() {
  const app=document.getElementById("app");
  app.innerHTML = "";
  const title=document.createElement("h1");
  title.textContent="Odds and Events";
  app.appendChild(title);
  const form = document.createElement("div");
  form.className ="form";
  const label=document.createElement("label");
  label.textContent = "Add a number to the bank ";
  form.appendChild(label);
  const input=document.createElement("input");
  input.type="number";
  input.id="numberInput";
  form.appendChild(input);
  const add_button = document.createElement("button");
  add_button.textContent = "Add number";
  add_button.addEventListener("click", () => {
    const val = parseInt(input.value, 10);
  });
  form.appendChild(add_button);
  const sort_one = document.createElement("button");
  sort_one.textContent = "Sort 1";
  sort_one.addEventListener("click", () => {
    if (bank.length > 0) {
      const num = bank.shift();
      if (num % 2 === 0) {
        evens.push(num);
      } else {
        odds.push(num);
      }
      renderApp();
    }
  });
  form.appendChild(sort_one);
  const sort_all = document.createElement("button");
  sort_all.textContent="Sort All";
  sort_all.addEventListener("click",()=>{
    while (bank.length>0){
      const num = bank.shift();
      if (num%2===0){
        evens.push(num);
      } else {
        odds.push(num);
      }
    }
    renderApp();
  });
  form.appendChild(sort_all);
  app.appendChild(form);
  app.appendChild(renderSection("Bank", bank));
  app.appendChild(renderSection("Odds", odds));
  app.appendChild(renderSection("Evens", evens));
}
function renderSection(title, arr) {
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
renderApp();
