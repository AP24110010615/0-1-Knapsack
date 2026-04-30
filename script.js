let items = [
  { name: "Lipstick", weight: 2, value: 50 },
  { name: "Lip Gloss", weight: 1, value: 30 },
  { name: "Lip Oil", weight: 3, value: 70 },
  { name: "Lip Liner", weight: 1, value: 25 }
];

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function addNewItem() {
  const name = document.getElementById("itemName").value;
  const weight = parseInt(document.getElementById("itemWeight").value);
  const value = parseInt(document.getElementById("itemValue").value);

  if (name && weight > 0 && value > 0) {
    items.push({ name, weight, value });
    renderItems([]); 
    document.querySelectorAll('input').forEach(i => i.value = "");
  }
}

async function solveKnapsack() {
  let W = parseInt(document.getElementById("capacity").value);
  let n = items.length;
  let dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
  
  const logicText = document.getElementById("logicStep");
  const mathDisp = document.getElementById("mathDisplay");

  renderTable(dp, W);

  for (let i = 1; i <= n; i++) {
    let item = items[i-1];
    for (let w = 0; w <= W; w++) {
      const cell = document.getElementById(`cell-${i}-${w}`);
      cell.classList.add("calculating");

      if (item.weight <= w) {
        let inc = item.value + dp[i-1][w - item.weight];
        let exc = dp[i-1][w];
        dp[i][w] = Math.max(inc, exc);
        
        logicText.innerText = `Deciding for ${item.name}: Max(Value + Remaining Cap, Value Above)`;
        mathDisp.innerText = `max(${item.value} + dp[${i-1}][${w-item.weight}], dp[${i-1}][${w}]) = ${dp[i][w]}`;
        
        document.getElementById(`cell-${i-1}-${w}`).classList.add("dependency");
        document.getElementById(`cell-${i-1}-${w-item.weight}`).classList.add("dependency");
      } else {
        dp[i][w] = dp[i-1][w];
        logicText.innerText = `${item.name} is too heavy (Weight ${item.weight} > Capacity ${w}). Carrying over value.`;
        mathDisp.innerText = `dp[${i}][${w}] = dp[${i-1}][${w}] = ${dp[i][w]}`;
        document.getElementById(`cell-${i-1}-${w}`).classList.add("dependency");
      }

      cell.innerHTML = `<strong>${dp[i][w]}</strong>`;
      await sleep(300);

      cell.classList.remove("calculating");
      document.querySelectorAll('.dependency').forEach(el => el.classList.remove('dependency'));
    }
  }

  // Backtracking
  let selected = [];
  let wTemp = W;
  for (let i = n; i > 0 && wTemp > 0; i--) {
    if (dp[i][wTemp] !== dp[i-1][wTemp]) {
      selected.push(items[i-1].name);
      wTemp -= items[i-1].weight;
    }
  }
  renderItems(selected);
  renderResult(selected, dp[n][W]);
}

function renderItems(selectedNames) {
  let html = "<h2>Available Items</h2><div id='itemsSection'>";
  
  items.forEach(item => {
    // Check if this item was part of the optimal solution
    const isSelected = selectedNames.includes(item.name);
    
    html += `
      <div class="item-card ${isSelected ? 'selected' : ''}">
        <strong>${item.name}</strong>
        <span>Wt: ${item.weight} | Val: ${item.value}</span>
      </div>`;
  });
  
  html += "</div>";
  // Update the container
  document.getElementById("itemsSection").parentElement.querySelector('h2')?.remove(); // Clean up old headers
  document.getElementById("itemsSection").outerHTML = html;
}

function renderTable(dp, W) {
  let html = "<h2>DP Table</h2><table><tr><th>Item</th>";
  for (let w = 0; w <= W; w++) html += `<th>${w}</th>`;
  html += "</tr>";
  for (let i = 0; i < dp.length; i++) {
    html += `<tr><th>${i===0 ? '0' : items[i-1].name}</th>`;
    for (let w = 0; w <= W; w++) html += `<td id="cell-${i}-${w}">${dp[i][w]}</td>`;
    html += "</tr>";
  }
  document.getElementById("tableSection").innerHTML = html + "</table>";
}

function renderResult(selected, val) {
  document.getElementById("resultSection").innerHTML = `<h2>Total Value: ${val}</h2><p>Picked: ${selected.join(", ")}</p>`;
}

renderItems([]);