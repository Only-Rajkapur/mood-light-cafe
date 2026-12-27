const menuData = {
  coffee: {
    image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a0c?auto=format&fit=crop&w=1000&q=85",
    label: "Signature coffee",
    items: [
      ["Mood Light Latte", "Velvety espresso, milk and a touch of vanilla", "₹210"],
      ["Classic Cappuccino", "Rich espresso finished with cloud-soft foam", "₹180"],
      ["Hazelnut Cold Brew", "Slow-brewed coffee with hazelnut cream", "₹240"],
      ["Cafe Mocha", "Dark chocolate, espresso and steamed milk", "₹220"]
    ]
  },
  comfort: {
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1000&q=85",
    label: "All-day comfort",
    items: [
      ["Peri Peri Pasta", "Creamy pasta, roast peppers and peri peri spice", "₹320"],
      ["Loaded Garden Sandwich", "Fresh vegetables, cheese and house pesto", "₹260"],
      ["Mood Light Burger", "Grilled patty, cheese, crispy onions and special sauce", "₹340"],
      ["Pesto Paneer Bowl", "Paneer, grains, greens and basil pesto", "₹300"]
    ]
  },
  dessert: {
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85",
    label: "Sweet endings",
    items: [
      ["Baked Chocolate Cake", "Warm dark chocolate cake with ganache", "₹240"],
      ["Classic Tiramisu", "Coffee-soaked sponge and mascarpone cream", "₹280"],
      ["Belgian Waffle", "Golden waffle, chocolate and seasonal fruit", "₹250"],
      ["Lotus Biscoff Cheesecake", "Creamy cheesecake with caramelised biscuit", "₹290"]
    ]
  }
};

const menuList = document.getElementById("menu-list");
const menuImage = document.getElementById("menu-image");
const menuPhotoLabel = document.getElementById("menu-photo-label");

function renderMenu(category) {
  const data = menuData[category];
  menuImage.style.opacity = "0";
  setTimeout(() => {
    menuImage.src = data.image;
    menuPhotoLabel.textContent = data.label;
    menuImage.style.opacity = "1";
  }, 180);
  menuList.innerHTML = data.items.map(item => `
    <article class="menu-item">
      <div><h3>${item[0]}</h3><p>${item[1]}</p></div>
      <strong>${item[2]}</strong>
    </article>
  `).join("");
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelector(".tab.active").classList.remove("active");
    tab.classList.add("active");
    renderMenu(tab.dataset.category);
  });
});

renderMenu("coffee");

const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

window.addEventListener("load", () => {
  setTimeout(() => document.querySelector(".loader").classList.add("loaded"), 500);
});

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const reserveForm = document.getElementById("reserve-form");
reserveForm.addEventListener("submit", event => {
  event.preventDefault();
  const status = document.getElementById("form-status");
  const name = new FormData(reserveForm).get("name");
  status.textContent = `Thank you, ${name}! Your table request has been received.`;
  reserveForm.reset();
});

const dateInput = reserveForm.querySelector('input[type="date"]');
dateInput.min = new Date().toISOString().split("T")[0];
