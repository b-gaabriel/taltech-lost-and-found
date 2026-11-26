const items = [
  { name: "AirPods", category: "Electronics", location: "U06", icon: "bi-ear" },
  { name: "Estonian ID card", category: "Documents & Cards", location: "U02", icon: "bi-credit-card" },
  { name: "Keys", category: "Keys", location: "U03", icon: "bi-key" },
  { name: "Hoodie", category: "Clothing & Accessories", location: "U04", icon: "bi-person" },
  { name: "Backpack", category: "Bags & Backpacks", location: "U05", icon: "bi-bag" },
  { name: "Notebook", category: "Books & Study Materials", location: "U06", icon: "bi-journal-text" },
  { name: "Water bottle", category: "Bottles & Containers", location: "GEO", icon: "bi-cup-straw" },
  { name: "Watch", category: "Jewellery & Watches", location: "STU", icon: "bi-watch" },
  { name: "Basketball", category: "Sports Equipment", location: "NRG", icon: "bi-trophy" },
  { name: "Umbrella", category: "Other", location: "LIB", icon: "bi-umbrella" },
  { name: "Phone charger", category: "Electronics", location: "SOC", icon: "bi-plug" },
  { name: "Student card", category: "Documents & Cards", location: "SCI", icon: "bi-credit-card" },
  { name: "Keychain", category: "Keys", location: "ICT", icon: "bi-key-fill" },
  { name: "Scarf", category: "Clothing & Accessories", location: "ICO", icon: "bi-person" },
  { name: "Gym bag", category: "Bags & Backpacks", location: "HOS", icon: "bi-briefcase" },
  { name: "Textbook", category: "Books & Study Materials", location: "CON", icon: "bi-book-half" },
  { name: "Travel mug", category: "Bottles & Containers", location: "CYB", icon: "bi-cup-hot" },
  { name: "Earrings", category: "Jewellery & Watches", location: "MEK", icon: "bi-ear" },
  { name: "Tennis racket", category: "Sports Equipment", location: "TIM", icon: "bi-trophy" },
  { name: "Lunch box", category: "Other", location: "TEST", icon: "bi-box" },
  { name: "Headphones", category: "Electronics", location: "U01", icon: "bi-headphones" },
  { name: "Musical instrument", category: "Other", location: "SOC", icon: "bi-music-note" }
];

const searchForm = document.querySelector("#item-search-form");
const itemGrid = document.querySelector("#item-grid");
const noResultsMessage = document.querySelector("#no-results-message");
const savedItemsKey = "taltech-found-items";

function createItemCard(item) {
  const column = document.createElement("div");
  column.className = "col-12";

  const card = document.createElement("article");
  card.className = "item-card";
  card.dataset.itemCard = "";
  card.dataset.name = item.name;
  card.dataset.category = item.category;
  card.dataset.location = item.location;

  const thumbnail = document.createElement("span");
  thumbnail.className = "item-thumbnail";
  thumbnail.setAttribute("aria-hidden", "true");

  if (item.photo) {
    const photo = document.createElement("img");
    photo.className = "item-thumbnail-photo";
    photo.src = item.photo;
    photo.alt = "";
    thumbnail.append(photo);
  } else {
    const icon = document.createElement("i");
    icon.className = `bi ${item.icon || "bi-box"}`;
    thumbnail.append(icon);
  }

  const details = document.createElement("span");
  details.className = "item-details";

  const name = document.createElement("span");
  name.className = "item-name";
  name.textContent = item.name;

  const category = document.createElement("span");
  category.className = "item-category";
  category.textContent = item.category;
  details.append(name, category);

  const location = document.createElement("span");
  location.className = "item-location";
  location.textContent = item.location;
  location.setAttribute("aria-label", `Building ${item.location}`);

  card.append(thumbnail, details, location);
  column.append(card);
  return column;
}

if (itemGrid) {
  let savedItems = [];
  try {
    const storedItems = localStorage.getItem(savedItemsKey);
    if (storedItems) {
      const parsedItems = JSON.parse(storedItems);
      if (!Array.isArray(parsedItems)) {
        throw new TypeError("Saved found items must be a list.");
      }
      savedItems = parsedItems.filter((item) => item
        && typeof item.name === "string"
        && typeof item.category === "string"
        && typeof item.location === "string")
        .map((item) => ({ ...item, icon: "bi-box" }));
    }
  } catch (error) {
    console.error("Could not load locally saved found items.", error);
  }

  itemGrid.replaceChildren(...[...items, ...savedItems].map(createItemCard));
}

if (searchForm && itemGrid && noResultsMessage) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(searchForm);
    const keyword = String(formData.get("keyword") || "").trim().toLowerCase();
    const location = String(formData.get("location") || "").trim().toLowerCase();
    const category = String(formData.get("category") || "").trim().toLowerCase();
    const cards = [...itemGrid.querySelectorAll("[data-item-card]")];
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = card.dataset.name.toLowerCase().includes(keyword)
        && (!location || card.dataset.location.toLowerCase() === location)
        && (!category || card.dataset.category.toLowerCase() === category);

      card.closest(".col-12").hidden = !matches;
      if (matches) {
        visibleCount += 1;
      }
    });

    noResultsMessage.hidden = visibleCount > 0;
    document.querySelector("#recently-found-items")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
