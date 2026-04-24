class IRepository {

  // GET
obtenerPorId(id) {
    throw new Error("Método 'obtenerPorId()' no implementado");
}

obtenerTodos() {
    throw new Error("Método 'obtenerTodos()' no implementado");
}

buscarPorAtributo(atributo, valor) {
    throw new Error("Método 'buscarPorAtributo()' no implementado");
}

obtenerMayoresDe30() {
    throw new Error("Método 'obtenerMayoresDe30()' no implementado");
}

  //  CREATE
crear(datos) {
    throw new Error("Método 'crear()' no implementado");
}

  //  UPDATE
actualizar(id, datos) {
    throw new Error("Método 'actualizar()' no implementado");
}

  //  DELETE
eliminarPorId(id) {
    throw new Error("Método 'eliminarPorId()' no implementado");
}

eliminarPorNombre(nombre) {
    throw new Error("Método 'eliminarPorNombre()' no implementado");
}
}

export default IRepository;