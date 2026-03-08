import { getItems, getItem } from "./services/api.js";
import { renderCatalogCards } from "./ui/ui.js";

// --- 1. SELECCIÓN DE ELEMENTOS ---
const catalogGrid = document.getElementById("catalog-grid");
const modalOverlay = document.getElementById("modal-overlay");
const closeModalBtn = document.getElementById("close-modal");

// Elementos internos del modal
const mName = document.getElementById("modal-name");
const mDesc = document.getElementById("modal-description");
const mRole = document.getElementById("modal-role");
const mClass = document.getElementById("modal-class");
const mRange = document.getElementById("modal-range");
const mDiff = document.getElementById("modal-difficulty");
const mRes = document.getElementById("modal-resource");
const mMana = document.getElementById("modal-mana");

// --- 2. FUNCIONES PRINCIPALES ---

async function loadCatalog() {
  try {
    const items = await getItems();
    renderCatalogCards(items, catalogGrid);
  } catch (err) {
    console.error("Error cargando el catálogo:", err);
    catalogGrid.innerHTML = `<p class="error">No se pudieron cargar los datos.</p>`;
  }
}

/**
 * @param {Object} item 
 */
function mostrarModal(item) {
  mName.textContent = item.name;
  mDesc.textContent = item.description;
  mRole.textContent = item.role;
  mClass.textContent = item.classes;
  mRange.textContent = item.range;
  mDiff.textContent = item.difficulty.replace(/_/g, " ");
  mRes.textContent = item.resourceType;
  mMana.textContent = item.baseMana;

  modalOverlay.classList.add("active");
}

// --- 3. MANEJADORES DE EVENTOS ---

catalogGrid.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-detail");
  if (!btn) return;

  const id = Number(btn.dataset.id);

  try {
    const item = await getItem(id);
    mostrarModal(item);
  } catch (err) {
    console.error("Error obteniendo detalles:", err);
  }
});

// Cerrar el modal (Botón X)
closeModalBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("active");
});

// Cerrar el modal (Clic fuera del contenido)
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove("active");
  }
});

// Cerrar con tecla Escape (Opcional, pero muy buena práctica)
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modalOverlay.classList.remove("active");
  }
});

// --- 4. INICIALIZACIÓN ---
loadCatalog();
