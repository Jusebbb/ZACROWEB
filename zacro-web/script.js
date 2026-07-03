// Cambia este link cuando tengas lista tu tienda de Shopify.
// Ejemplos:
// const SHOPIFY_URL = "https://zacro.com.co";
// const SHOPIFY_URL = "https://zacro.myshopify.com";
const SHOPIFY_URL = "#";

const scenes = {
  intro: document.querySelector('[data-scene="intro"]'),
  flash: document.querySelector('[data-scene="flash"]'),
  menu: document.querySelector('[data-scene="menu"]'),
  panel: document.querySelector('[data-scene="panel"]'),
};

const sectionCopy = {
  artistas: {
    kicker: "ZACRO / COMMUNITY",
    title: "ARTISTAS",
    text: "Un archivo visual de las personas que construyen la estética de ZACRO. Aquí puedes poner perfiles, videos, colaboraciones o una galería editorial.",
  },
  fotos: {
    kicker: "ZACRO / ARCHIVE",
    title: "FOTOS",
    text: "Galería para campañas, backstage, drops y contenido de comunidad. La idea es que se sienta como un archivo encontrado dentro de una pantalla vieja.",
  },
  "sobre-nosotros": {
    kicker: "ZACRO / ABOUT",
    title: "SOBRE NOSOTROS",
    text: "ZACRO nace como una marca conceptual alrededor de botas, comunidad, fútbol, música y estética retro. Este espacio puede contar la historia y visión de la marca.",
  },
};

const startBtn = document.getElementById("startBtn");
const backBtn = document.getElementById("backBtn");
const panelKicker = document.getElementById("panelKicker");
const panelTitle = document.getElementById("panelTitle");
const panelText = document.getElementById("panelText");
const menuCards = document.querySelectorAll(".menu-card");

function setScene(sceneName) {
  Object.entries(scenes).forEach(([name, element]) => {
    const isActive = name === sceneName;
    element.classList.toggle("is-active", isActive);
    element.setAttribute("aria-hidden", String(!isActive));
  });
}

function startExperience() {
  setScene("flash");
  window.setTimeout(() => {
    setScene("menu");
  }, 760);
}

function openPanel(sectionName) {
  const content = sectionCopy[sectionName];
  if (!content) return;

  panelKicker.textContent = content.kicker;
  panelTitle.textContent = content.title;
  panelText.textContent = content.text;
  setScene("panel");
}

startBtn.addEventListener("click", startExperience);

backBtn.addEventListener("click", () => {
  setScene("menu");
});

menuCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    menuCards.forEach((item) => item.classList.remove("is-selected"));
    card.classList.add("is-selected");
  });

  card.addEventListener("click", () => {
    const action = card.dataset.action;
    const section = card.dataset.section;

    if (action === "shop") {
      if (SHOPIFY_URL === "#") {
        alert("Reemplaza SHOPIFY_URL en script.js por el link de tu Shopify.");
        return;
      }

      window.location.href = SHOPIFY_URL;
      return;
    }

    openPanel(section);
  });
});

document.addEventListener("keydown", (event) => {
  const activeScene = Object.entries(scenes).find(([, element]) =>
    element.classList.contains("is-active")
  )?.[0];

  if (activeScene === "intro" && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    startExperience();
  }

  if (event.key === "Escape" && activeScene === "panel") {
    setScene("menu");
  }
});
