import { Nota } from "./clases/notas";

let listaNotas: Nota[] = [];
// Variable para saber si se edita una nota existente o creando una nueva
let idNotaEditando: number | null = null;

const nombre = document.getElementById("tituloNota") as HTMLInputElement;
const descripcion = document.getElementById(
  "contenidoNota",
) as HTMLInputElement;
const btn = document.getElementById("botonAgregar") as HTMLButtonElement;
const lista = document.getElementById("listaNotas") as HTMLUListElement;

const renderizarNotas = () => {
  lista.innerHTML = "";
  const fragment = document.createDocumentFragment();

  listaNotas.forEach((nota) => {
    const li = document.createElement("li");
    const divTexto = document.createElement("div");
    const t = document.createElement("p");
    const p = document.createElement("p");

    // Contenedor para el checkbox y los botones
    const divAcciones = document.createElement("div");
    const check = document.createElement("input");
    const btnEditar = document.createElement("button");
    const btnEliminar = document.createElement("button");

    // Clases
    li.classList.add("notaItem");
    divTexto.classList.add("contenedorTexto");
    t.classList.add("tituloNota");
    p.classList.add("contenidoNota");
    divAcciones.classList.add("contenedorAcciones");
    btnEditar.classList.add("botonAccion", "botonEditar");
    btnEliminar.classList.add("botonAccion", "botonEliminar");

    // Contenido y atributos
    t.textContent = nota.getTitle();
    p.textContent = nota.getContenido();
    check.type = "checkbox";
    check.checked = nota.getCompleted();
    btnEditar.textContent = "Editar";
    btnEliminar.textContent = "Eliminar";

    if (nota.getCompleted()) {
      li.classList.add("notaCompletada");
    }

    // 1. EVENTO: Marcar realizada o pendiente
    check.addEventListener("change", () => {
      nota.setCompleted(check.checked);
      renderizarNotas();
    });

    // 2. EVENTO: Editar nota 
    btnEditar.addEventListener("click", () => {
      nombre.value = nota.getTitle();
      descripcion.value = nota.getContenido();
      idNotaEditando = nota.getId();
      btn.textContent = "Guardar Cambios";
      nombre.focus();
    });

    // 3. EVENTO: Eliminar nota
    btnEliminar.addEventListener("click", () => {
      listaNotas = listaNotas.filter((item) => item.getId() !== nota.getId());

      if (idNotaEditando === nota.getId()) {
        idNotaEditando = null;
        btn.textContent = "Agregar Nota";
        nombre.value = "";
        descripcion.value = "";
      }
      renderizarNotas();
    });

    divTexto.append(t);
    divTexto.append(p);

    divAcciones.append(check);
    divAcciones.append(btnEditar);
    divAcciones.append(btnEliminar);

    li.append(divTexto);
    li.append(divAcciones);

    fragment.append(li);
  });

  lista.append(fragment);
};

btn.addEventListener("click", () => {
  const titulo = nombre.value.trim();
  const contenido = descripcion.value.trim();

  // Validación rápida para no agregar notas vacías
  if (!titulo || !contenido) return;

  if (idNotaEditando !== null) {
    // MODO EDICIÓN
    const notaEncontrada = listaNotas.find((n) => n.getId() === idNotaEditando);
    if (notaEncontrada) {
      notaEncontrada.setTitle(titulo);
      notaEncontrada.setContenido(contenido);
    }
    // Volvemos al modo normal de creación
    idNotaEditando = null;
    btn.textContent = "Agregar Nota";
  } else {
    // MODO CREACIÓN
    const id: number = Math.floor(Math.random() * 1000) + 1;
    const nota = new Nota(id, titulo, contenido);
    listaNotas.push(nota);
  }

  renderizarNotas();
  nombre.value = "";
  descripcion.value = "";
});
