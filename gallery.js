const galleryItems = [
  {
    src: "images/01-dawn.svg",
    title: "晨光",
    category: "自然",
    meta: "Dawn · 01",
    alt: "橘红晨光映照下的山峦",
  },
  {
    src: "images/02-tide.svg",
    title: "潮汐",
    category: "自然",
    meta: "Tide · 02",
    alt: "深蓝海面与细长白色浪花",
  },
  {
    src: "images/03-corner.svg",
    title: "街角",
    category: "城市",
    meta: "Corner · 03",
    alt: "暖色墙面上的几何窗户",
  },
  {
    src: "images/04-shadow.svg",
    title: "光影",
    category: "建筑",
    meta: "Shadow · 04",
    alt: "现代建筑上的明暗几何光影",
  },
  {
    src: "images/05-bloom.svg",
    title: "花开",
    category: "植物",
    meta: "Bloom · 05",
    alt: "粉色花朵与绿色叶片",
  },
  {
    src: "images/06-silence.svg",
    title: "静默",
    category: "建筑",
    meta: "Silence · 06",
    alt: "极简室内的光线与阴影",
  },
];

const gallery = document.querySelector("#gallery");
const filters = document.querySelector("#filters");
const count = document.querySelector("#gallery-count");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxMeta = document.querySelector("#lightbox-meta");
let activeCategory = "全部";
let currentIndex = 0;

function createFilterButton(category) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter";
  button.textContent = category;
  button.dataset.category = category;
  button.setAttribute("aria-pressed", String(category === activeCategory));
  button.addEventListener("click", () => {
    activeCategory = category;
    renderGallery();
  });
  return button;
}

function renderFilters() {
  const categories = ["全部", ...new Set(galleryItems.map((item) => item.category))];
  filters.replaceChildren(...categories.map(createFilterButton));
}

function visibleItems() {
  return activeCategory === "全部"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);
}

function renderGallery() {
  const items = visibleItems();
  count.textContent = `${String(items.length).padStart(2, "0")} 张作品`;

  filters.querySelectorAll(".filter").forEach((button) => {
    const active = button.dataset.category === activeCategory;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const cards = items.map((item, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "image-button";
    button.setAttribute("aria-label", `查看 ${item.title}`);

    const image = document.createElement("img");
    image.src = item.src;
    image.alt = item.alt;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("figcaption");
    const title = document.createElement("span");
    const meta = document.createElement("span");
    title.textContent = item.title;
    meta.textContent = item.meta;
    caption.append(title, meta);

    button.append(image);
    figure.append(button, caption);
    button.addEventListener("click", () => openLightbox(index));
    return figure;
  });

  gallery.replaceChildren(...cards);
  requestAnimationFrame(() => {
    gallery.querySelectorAll(".gallery-item").forEach((item, index) => {
      setTimeout(() => item.classList.add("visible"), index * 70);
    });
  });
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.showModal();
}

function updateLightbox() {
  const items = visibleItems();
  const item = items[currentIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxTitle.textContent = item.title;
  lightboxMeta.textContent = item.meta;
}

function moveLightbox(direction) {
  const itemCount = visibleItems().length;
  currentIndex = (currentIndex + direction + itemCount) % itemCount;
  updateLightbox();
}

document.querySelector(".lightbox-close").addEventListener("click", () => {
  lightbox.close();
});

document.querySelector(".lightbox-prev").addEventListener("click", () => {
  moveLightbox(-1);
});

document.querySelector(".lightbox-next").addEventListener("click", () => {
  moveLightbox(1);
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});

renderFilters();
renderGallery();
