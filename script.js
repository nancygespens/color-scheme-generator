// State management
let currentColor = "#FF5A5A";
let currentScheme = "monochrome";
let isDropdownOpen = false;

// DOM elements
const colorPicker = document.getElementById("colorPicker");
const dropdownBtn = document.getElementById("dropdownBtn");
const dropdownMenu = document.getElementById("dropdownMenu");
const dropdownArrow = document.getElementById("dropdownArrow");
const selectedScheme = document.getElementById("selectedScheme");
const generateBtn = document.getElementById("generateBtn");
const colorsContainer = document.getElementById("colorsContainer");

// Initialize app
init();

function init() {
  setupEventListeners();
  fetchColorScheme();
}

// Event listeners setup
function setupEventListeners() {
  // Color picker change
  colorPicker.addEventListener("input", (e) => {
    currentColor = e.target.value;
  });

  // Dropdown toggle
  dropdownBtn.addEventListener("click", toggleDropdown);

  // Dropdown items click
  const dropdownItems = document.querySelectorAll(".dropdown-item");
  dropdownItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      selectScheme(e.currentTarget);
    });
  });

  // Generate button click
  generateBtn.addEventListener("click", fetchColorScheme);

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
      closeDropdown();
    }
  });
}

// Toggle dropdown open/close
function toggleDropdown() {
  isDropdownOpen = !isDropdownOpen;
  dropdownMenu.classList.toggle("open", isDropdownOpen);
  dropdownArrow.classList.toggle("open", isDropdownOpen);
}

// Close dropdown
function closeDropdown() {
  isDropdownOpen = false;
  dropdownMenu.classList.remove("open");
  dropdownArrow.classList.remove("open");
}

// Select scheme from dropdown
function selectScheme(item) {
  // Remove active class from all items
  document.querySelectorAll(".dropdown-item").forEach((i) => {
    i.classList.remove("active");
  });

  // Add active class to selected item
  item.classList.add("active");

  // Update current scheme
  currentScheme = item.dataset.value;
  selectedScheme.textContent = item.textContent.trim();

  // Close dropdown
  closeDropdown();
}

// Fetch color scheme from API
async function fetchColorScheme() {
  const hexColor = currentColor.replace("#", "");
  const apiUrl = `https://www.thecolorapi.com/scheme?hex=${hexColor}&mode=${currentScheme}&count=5`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    displayColors(data.colors);
  } catch (error) {
    console.error("Error fetching color scheme:", error);
  }
}

// Display colors in the UI
function displayColors(colors) {
  // Clear previous colors
  colorsContainer.innerHTML = "";

  // Create color cards (swatch + hex together)
  colors.forEach((color, index) => {
    createColorCard(color, index);
  });
}

// Create color card (combines swatch and hex value)
function createColorCard(color, index) {
  // Create card container
  const card = document.createElement("div");
  card.className = "color-card";

  // Create color swatch
  const swatch = document.createElement("div");
  swatch.className = "color-swatch";
  swatch.style.backgroundColor = color.hex.value;

  // Copy icon SVG
  swatch.innerHTML = `
    <svg class="copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  `;

  swatch.addEventListener("click", () =>
    copyToClipboard(color.hex.value, index)
  );

  // Create hex value button
  const hexButton = document.createElement("button");
  hexButton.className = "hex-value";
  hexButton.textContent = color.hex.value;

  const copiedMessage = document.createElement("span");
  copiedMessage.className = "copied-message";
  copiedMessage.textContent = "Copied!";
  hexButton.appendChild(copiedMessage);

  hexButton.addEventListener("click", () =>
    copyToClipboard(color.hex.value, index)
  );

  // Append to card
  card.appendChild(swatch);
  card.appendChild(hexButton);

  // Append card to container
  colorsContainer.appendChild(card);
}

// Copy color to clipboard
function copyToClipboard(hex, index) {
  navigator.clipboard
    .writeText(hex)
    .then(() => {
      showCopiedMessage(index);
    })
    .catch((err) => {
      console.error("Failed to copy:", err);
    });
}

// Show "Copied!" message
function showCopiedMessage(index) {
  const colorCards = document.querySelectorAll(".color-card");
  const copiedMessage = colorCards[index].querySelector(".copied-message");

  copiedMessage.classList.add("show");

  setTimeout(() => {
    copiedMessage.classList.remove("show");
  }, 2000);
}
