const API_URL = "/items";

const form = document.getElementById("candyForm");
const candyList = document.getElementById("candyList");

// Add candy
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const candy = {
    name: document.getElementById("name").value,
    description: document.getElementById("description").value,
    price: Number(document.getElementById("price").value),
    quantity: Number(document.getElementById("quantity").value),
  };

  try {
    await axios.post(API_URL, candy);
    form.reset();
    loadCandies();
  } catch (err) {
    alert(err.response?.data?.error || err.message);
  }
});

// Retrieve all candies
async function loadCandies() {
  try {
    const response = await axios.get(API_URL);
    candyList.innerHTML = "";

    response.data.forEach(displayCandy);
  } catch (err) {
    alert("Unable to load candies");
  }
}

// Display candy
function displayCandy(candy) {
  const card = document.createElement("div");
  card.className = "candy-card";

  const name = document.createElement("h3");
  name.textContent = candy.name;

  const description = document.createElement("p");
  description.textContent = candy.description;

  const price = document.createElement("p");
  price.textContent = `Price: ₹${candy.price}`;

  const quantity = document.createElement("p");
  quantity.textContent = `Quantity: ${candy.quantity}`;

  card.append(name, description, price, quantity);

  if (candy.quantity < 10) {
    const warning = document.createElement("p");
    warning.className = "low-stock";
    warning.textContent = candy.quantity === 0 ? "Out of stock" : "Low stock";
    card.appendChild(warning);
  }

  for (let amount = 1; amount <= 3; amount++) {
    const button = document.createElement("button");
    button.textContent = `Buy ${amount}`;
    button.disabled = candy.quantity < amount;

    button.onclick = () => buyCandy(candy.id, amount);

    card.appendChild(button);
  }

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete-btn";
  deleteButton.onclick = () => deleteCandy(candy.id);

  card.appendChild(deleteButton);
  candyList.appendChild(card);
}

// Buy candy
async function buyCandy(id, amount) {
  try {
    await axios.put(`${API_URL}/${id}`, { amount });
    loadCandies();
  } catch (err) {
    alert(err.response?.data?.error || err.message);
  }
}

// Delete candy
async function deleteCandy(id) {
  if (!confirm("Are you sure you want to delete this item?")) {
    return;
  }

  try {
    await axios.delete(`${API_URL}/${id}`);
    loadCandies();
  } catch (err) {
    alert(err.response?.data?.error || err.message);
  }
}

// Load candies when page opens
loadCandies();
