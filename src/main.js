import {
  agregarTarea,
  listarTareas,
  buscarTareaPorId,
  actualizarEstadoTarea,
  eliminarTarea,
  filtrarPorEstado,
  obtenerResumen,
  hayTareasPendientes,
  estanTodasCompletadas,
  ordenarTareasPorTitulo,
  obtenerTitulos
} from "./tareas.js";

// Colección inicial con los tres estados solicitados.
let tareas = [
  { id: 1, titulo: "Estudiar JavaScript", estado: "pendiente" },
  { id: 2, titulo: "Realizar actividad SENA", estado: "en_progreso" },
  { id: 3, titulo: "Entregar proyecto", estado: "completada" }
];

console.log("=== GESTOR DE TAREAS ===");

// RF-01: Agregar tarea.
tareas = agregarTarea(tareas, "Practicar funciones");
console.log("\\n1. AGREGAR TAREA");
console.table(tareas);

// RF-02: Listar tareas.
console.log("\\n2. LISTAR TAREAS");
console.table(listarTareas(tareas));

// RF-03: Buscar tarea por ID.
console.log("\\n3. BUSCAR TAREA POR ID");
console.log(buscarTareaPorId(tareas, 2));

// RF-04: Actualizar estado.
tareas = actualizarEstadoTarea(tareas, 1, "completada");
console.log("\\n4. ACTUALIZAR ESTADO");
console.table(tareas);

// RF-05: Eliminar tarea.
tareas = eliminarTarea(tareas, 4);
console.log("\\n5. ELIMINAR TAREA (ID 4)");
console.table(tareas);

// RF-06: Filtrar por estado.
console.log("\\n6. FILTRAR POR ESTADO: PENDIENTE");
console.table(filtrarPorEstado(tareas, "pendiente"));

// RF-07: Obtener resumen.
console.log("\\n7. RESUMEN DE TAREAS");
console.table(obtenerResumen(tareas));

// RF-08: Comprobar tareas pendientes.
console.log("\\n8. ¿HAY TAREAS PENDIENTES?");
console.log(hayTareasPendientes(tareas));

// RF-09: Comprobar si todas están completadas.
console.log("\\n9. ¿ESTÁN TODAS COMPLETADAS?");
console.log(estanTodasCompletadas(tareas));

// RF-10: Ordenar por título.
console.log("\\n10. ORDENAR POR TÍTULO");
console.table(ordenarTareasPorTitulo(tareas));

// RF-11: Obtener títulos.
console.log("\\n11. OBTENER TÍTULOS");
console.log(obtenerTitulos(tareas));
