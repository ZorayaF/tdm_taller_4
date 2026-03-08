import { getItems, getItem, createItem, updateItem, deleteItem } from "./services/api.js";
import { renderItems, resetForm, fillForm } from "./ui/ui.js";

const form = document.getElementById("itemForm");
const tableBody = document.getElementById("itemsTable");
const submitBtn = document.getElementById("submitBtn");
let editingId = null;

// Eventos de tabla (delegación)
tableBody.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const id = Number(btn.dataset.id);

  if (btn.classList.contains("btn-delete")) {
    try {
      await deleteItem(id);
      loadItems();
    } catch (err) {
      console.error("Error eliminando:", err);
      alert("No se pudo eliminar el item.");
    }
  } else if (btn.classList.contains("btn-edit")) {
    try {
      if (editingId === id) {
        resetForm(form, submitBtn);
        editingId = null;
        return;
      }
      const item = await getItem(id);
      fillForm(form, item, submitBtn);
      editingId = id;
    } catch (err) {
      console.error("Error cargando item:", err);
      alert("No se pudo cargar el item para edición.");
    }
  }
});

// Envío del form
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = form.querySelector("#name").value;
  const description = form.querySelector("#description").value;
  const classes = form.querySelector("#classes").value;
  const difficulty = form.querySelector("#difficulty").value;
  const role = form.querySelector("#role").value;
  const range = form.querySelector("#range").value;
  const resourceType = form.querySelector("#resourceType").value;
  const baseMana = form.querySelector("#baseMana").value;

  if (!name) {
    alert("El campo nombre es obligatorio");
    return;
  }

  try {
    if (editingId) {
      await updateItem(editingId, { name, description, classes, difficulty, role, range, resourceType, baseMana });
      editingId = null;
    } else {
      await createItem({ name, description, classes, difficulty, role, range, resourceType, baseMana });
    }

    resetForm(form, submitBtn);
    loadItems();
  } catch (err) {
    console.error("Error guardando item:", err);
    alert("No se pudo guardar el item.");
  }
});

// Cargar al inicio
async function loadItems() {
  try {
    const items = await getItems();
    renderItems(items, tableBody);
  } catch (err) {
    console.error("Error cargando lista:", err);
    alert("No se pudieron cargar los items.");
  }
}

loadItems();
