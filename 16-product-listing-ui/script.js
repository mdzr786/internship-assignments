const products = [
    { name: "Laptop", category: "electronics" },
    { name: "Phone", category: "electronics" },
    { name: "Shirt", category: "clothing" },
    { name: "Jeans", category: "clothing" }
];

const container = document.getElementById("products");
const filter = document.getElementById("filter");

function displayProducts(items) {
    container.innerHTML = "";

    items.forEach(p => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `<h3>${p.name}</h3><p>${p.category}</p>`;
        container.appendChild(div);
    });
}

filter.addEventListener("change", () => {
    const value = filter.value;

    if (value === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === value);
        displayProducts(filtered);
    }
});

// initial load
displayProducts(products);