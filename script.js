function goToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

function toggleNav() {
  let nav = document.getElementById("navLinks");

  nav.classList.toggle("active");
}

let selectedCategory = "all";

function filterMenu(category) {
  selectedCategory = category;
  applyFilters();
}

function searchMenu() {
  applyFilters();
}

function applyFilters() {
  let cards = document.querySelectorAll(".menu-card");

  let searchValue = document.getElementById("menuSearch").value.toLowerCase();

  cards.forEach(function (card) {
    let dishName = card.querySelector("h3").textContent.toLowerCase();

    let matchesCategory =
      selectedCategory === "all" || card.dataset.category === selectedCategory;

    let matchesSearch = dishName.includes(searchValue);

    if (matchesCategory && matchesSearch) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function applyFilters() {
  let cards = document.querySelectorAll(".menu-card");

  let searchValue = document.getElementById("menuSearch").value.toLowerCase();

  let visibleCount = 0;

  cards.forEach(function (card) {
    let dishName = card.querySelector("h3").textContent.toLowerCase();

    let matchesCategory =
      selectedCategory === "all" || card.dataset.category === selectedCategory;

    let matchesSearch = dishName.includes(searchValue);

    if (matchesCategory && matchesSearch) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  let message = document.getElementById("noResults");

  if (visibleCount === 0) {
    message.style.display = "block";
  } else {
    message.style.display = "none";
  }
}
function addReview(event) {
  event.preventDefault();

  let name = document.getElementById("customerName").value;
  let rating = document.getElementById("customerRating").value;
  let review = document.getElementById("customerReview").value;

  let newReview = document.createElement("div");
  newReview.classList.add("review-card");

  let heading = document.createElement("h3");
  heading.textContent = name;

  let stars = document.createElement("div");
  stars.classList.add("stars");
  stars.textContent =
    "★".repeat(Number(rating)) + "☆".repeat(5 - Number(rating));

  let paragraph = document.createElement("p");
  paragraph.textContent = review;

  newReview.appendChild(heading);
  newReview.appendChild(stars);
  newReview.appendChild(paragraph);

  document.querySelector(".review-container").appendChild(newReview);

  document.getElementById("reviewMessage").textContent =
    "Thank you for sharing your review!";

  document.getElementById("reviewForm").reset();
}
function toggleFAQ(button) {
  let answer = button.nextElementSibling;

  answer.classList.toggle("show");

  if (answer.classList.contains("show")) {
    button.textContent = button.textContent.replace("+", "−");
  } else {
    button.textContent = button.textContent.replace("−", "+");
  }
}
