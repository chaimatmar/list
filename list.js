
function Card(title, price, features) {
    const card = document.createElement("div");
    card.classList.add("pricing-card");

    const cardTitle = document.createElement("h2");
    cardTitle.classList.add("title");
    cardTitle.textContent = title;

    const cardPrice = document.createElement("p");
    cardPrice.classList.add("price");
    cardPrice.textContent = price;

    const featuresList = document.createElement("ul");
    featuresList.classList.add("features");

    features.forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        featuresList.appendChild(li);
    });

    const btn = document.createElement("button");
    btn.classList.add("btn");
    btn.textContent = "Start Trial";

    card.appendChild(cardTitle);
    card.appendChild(cardPrice);
    card.appendChild(featuresList);
    card.appendChild(btn);

    return card;
}


const pricingContainer = document.getElementById("pricing-container");

pricingContainer.appendChild(Card("Basic Plan", "$9.99 /month", ["1 GB Storage", "Basic Support", "All Core Features"]));
pricingContainer.appendChild(Card("Pro Plan", "$19.99 /month", ["10 GB Storage", "Priority Support", "All Core Features"]));
pricingContainer.appendChild(Card("Premium Plan", "$29.99 /month", ["100 GB Storage", "24/7 Support", "All Features"]));
