const menuData = {
  calientes: [
    ["Alguaciles de Trebujena","Corazones de alcachofa con gambas, ajo y jamón.","17,50 €"],
    ["Croquetas caseras","Gambas, jamón ibérico, boletus con pistachos o variadas.","8,00 € / 13,50 €"],
    ["Chipirones encebollados","Chipirones cocinados con cebolla.","6,50 € / 11,00 €"],
    ["Pimientos asados","Con almendras y anchoas de Santoña.","14,00 €"],
    ["Huevos rotos con jamón y pimientos","Una combinación clásica para compartir.","9,50 € / 16,50 €"],
    ["Huevos rotos con picadillo de chorizo","Patatas, huevo y picadillo.","9,50 € / 16,50 €"],
    ["Huevos rotos con queso de Cabrales","Con salsa cremosa de Cabrales.","9,50 € / 16,50 €"],
    ["Lacón a la gallega","Patatas y pimentón dulce y picante.","8,50 € / 14,00 €"],
    ["Secreto ibérico al brandy","Secreto ibérico con salsa al brandy.","10,00 € / 15,50 €"],
    ["Patatas bravas","Con salsa brava de la casa.","6,00 € / 9,00 €"],
    ["Patatas mixtas","Con salsa brava y alioli.","6,00 € / 9,00 €"],
    ["Revuelto de la casa","Setas, ajos, gambas, huevo y piquillos.","8,50 € / 14,00 €"],
    ["Revuelto de morcilla","Morcilla de cebolla, huevo, piñones y piquillos.","8,50 € / 14,00 €"],
    ["Calamares a la romana","Rebozados en tempura.","8,50 € / 14,00 €"],
    ["Chopitos","Elaborados con harina para tempura.","9,00 € / 15,00 €"],
    ["Oreja","Adobo y aliño de ajo y perejil.","14,00 €"],
    ["Magret de pato","Con confitura de manzana.","15,50 €"],
    ["Sepia","Ajo y perejil, ensalada y alioli.","15,00 €"],
    ["Bienmesabe cordobés de mero","Mero adobado al estilo cordobés.","14,00 €"],
    ["Pañuelitos de morcilla y piñones","En pasta brie.","14,00 €"],
    ["Bacalao en tempura","Bacalao con rebozado crujiente.","16,00 €"],
    ["Entrecot trinchado","Corte de entrecot para compartir.","23,00 €"]
  ],
  frias: [
    ["Jamón ibérico","Una clásica ración de ibéricos.","20,00 €"],
    ["Queso curado en aceite","Queso curado conservado en aceite.","14,00 €"],
    ["Surtido de ibéricos","Selección de embutidos ibéricos.","22,00 €"],
    ["Tosta de jamón ibérico","Con tomate natural.","10,50 €"],
    ["Tosta de boletus con gambas","Con nata y queso.","10,00 €"],
    ["Tosta de solomillo","Con cebolla caramelizada.","10,50 €"]
  ],
  ensaladas: [
    ["Ensalada de queso frito","Con frutos secos y frutos rojos.","7,00 € / 11,00 €"],
    ["Ensalada de codorniz escabechada","Con pimientos asados.","8,00 € / 13,00 €"],
    ["Ensalada Taberna Gourmet","Lechuga variada, bacón, pollo, tomate y queso de cabra.","13,00 €"],
    ["Ensalada de langostinos","Con rúcula, mango y aguacate.","13,00 €"]
  ],
  principales: [
    ["Hamburguesa clásica","Lechuga, tomate, cebolla y queso.","10,00 €"],
    ["Hamburguesa especial de ternera · 300 g","Queso de cabra y cebolla caramelizada con reducción de Pedro Ximénez.","12,50 €"],
    ["Suplemento de beicon o huevo","Añade un extra a tu hamburguesa.","1,50 €"],
    ["Rollo de pollo, vegetales y salsa de yogur","Pimiento rojo, yogur, mahonesa, curry y albahaca.","9,00 €"]
  ],
  postres: [
    ["Coulant de chocolate","Coulant de chocolate negro sin gluten según carta publicada.","7,00 €"],
    ["Bizcochos borrachos","Con miel, canela, vino blanco y ron.","5,00 €"],
    ["Tarta de queso","Queso, huevo, nata y azúcar.","6,50 €"],
    ["Postres caseros","Consultar disponibilidad en el establecimiento.","4,50 €"]
  ]
};

const list = document.querySelector("#menu-list");
const tabs = document.querySelectorAll(".tab");
function renderMenu(category) {
  list.innerHTML = menuData[category].map(([name, description, price]) => `
    <article class="menu-item">
      <div class="menu-item-head"><h3>${name}</h3><span class="price">${price}</span></div>
      <p>${description}</p>
    </article>`).join("");
}
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  renderMenu(tab.dataset.filter);
}));
renderMenu("calientes");

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();