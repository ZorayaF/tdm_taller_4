export function renderItems(items, tableBody) {
  tableBody.innerHTML = "";
  items.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.description || ""}</td>
            <td>${item.classes}</td>
            <td>${item.difficulty}</td>
            <td>${item.role}</td>
            <td>${item.range}</td>
            <td>${item.resourceType}</td>
            <td>${item.baseMana}</td>

            <td>
                <button class="btn-edit" data-id="${item.id}">Editar</button>
                <button class="btn-delete" data-id="${item.id}">Eliminar</button>
            </td>
        `;
    tableBody.appendChild(row);
  });
}

export function resetForm(form, submitBtn) {
  form.reset();
  if (submitBtn) submitBtn.textContent = "Agregar";
}

export function fillForm(form, item, submitBtn) {
  form.querySelector("#name").value = item.name;
  form.querySelector("#description").value = item.description || "";
  form.querySelector("#classes").value = item.classes;
  form.querySelector("#difficulty").value = item.difficulty;
  form.querySelector("#role").value = item.role;
  form.querySelector("#range").value = item.range;
  form.querySelector("#resourceType").value = item.resourceType;
  form.querySelector("#baseMana").value = item.baseMana;

  if (submitBtn) submitBtn.textContent = "Guardar cambios";
}


export function renderCatalogCards(items, container) {
  container.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("article");
    card.classList.add("card");

    // Solo mostramos nombre y descripción
    card.innerHTML = `
            <div class="card-content">
                <h3 class="card-title">${item.name}</h3>
                <p class="card-description">${item.description}</p>
            </div>
            <button class="btn-detail" data-id="${item.id}">
                Saber más
            </button>
        `;

    container.appendChild(card);
  });
}
