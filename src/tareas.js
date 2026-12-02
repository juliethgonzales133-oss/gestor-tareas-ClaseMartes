// Estados permitidos para las tareas.
const estadosPermitidos = ["pendiente", "en_progreso", "completada"];

// RF-01: Agregar una tarea.
export function agregarTarea(tareas, titulo) {
  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new Error("El título no puede estar vacío");
  }

  const nuevoId = tareas.length === 0
    ? 1
    : Math.max(...tareas.map((tarea) => tarea.id)) + 1;

  const nuevaTarea = {
    id: nuevoId,
    titulo: titulo.trim(),
    estado: "pendiente"
  };

  return [...tareas, nuevaTarea];
}

// RF-02: Listar tareas sin modificar el arreglo original.
export function listarTareas(tareas) {
  return [...tareas];
}

// RF-03: Buscar una tarea por su ID.
export function buscarTareaPorId(tareas, id) {
  return tareas.find((tarea) => tarea.id === id) || null;
}

// RF-04: Actualizar el estado de una tarea.
export function actualizarEstadoTarea(tareas, id, estado) {
  if (!estadosPermitidos.includes(estado)) {
    throw new Error("Estado no permitido");
  }

  if (!tareas.some((tarea) => tarea.id === id)) {
    throw new Error("La tarea no existe");
  }

  return tareas.map((tarea) =>
    tarea.id === id
      ? { ...tarea, estado: estado }
      : tarea
  );
}

// RF-05: Eliminar una tarea por su ID.
export function eliminarTarea(tareas, id) {
  return tareas.filter((tarea) => tarea.id !== id);
}

// RF-06: Filtrar tareas por estado.
export function filtrarPorEstado(tareas, estado) {
  if (!estadosPermitidos.includes(estado)) {
    throw new Error("Estado no permitido");
  }

  return tareas.filter((tarea) => tarea.estado === estado);
}

// RF-07: Obtener la cantidad de tareas en cada estado.
export function obtenerResumen(tareas) {
  return tareas.reduce((resumen, tarea) => {
    resumen[tarea.estado]++;
    return resumen;
  }, {
    pendiente: 0,
    en_progreso: 0,
    completada: 0
  });
}

// RF-08: Comprobar si existe al menos una tarea pendiente.
export function hayTareasPendientes(tareas) {
  return tareas.some((tarea) => tarea.estado === "pendiente");
}

// RF-09: Comprobar si hay tareas y todas están completadas.
export function estanTodasCompletadas(tareas) {
  return tareas.length > 0 &&
    tareas.every((tarea) => tarea.estado === "completada");
}

// RF-10: Ordenar alfabéticamente sin modificar el arreglo original.
export function ordenarTareasPorTitulo(tareas) {
  return [...tareas].sort((a, b) =>
    a.titulo.localeCompare(b.titulo)
  );
}

// RF-11: Obtener los títulos respetando el orden recibido.
export function obtenerTitulos(tareas) {
  return tareas.map((tarea) => tarea.titulo);
}
