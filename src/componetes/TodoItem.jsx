import EditTodoForm from "./EditTodoForm";
import styles from "./todoItem.module.css";

// Componente que representa un producto
function TodoItem({
    nota, // Objeto producto actual
    eliminarNota, // Función para eliminar un producto
    setEditandoId, // Función para cambiar el estado de edición
    editandoId, // ID del producto que actualmente se está editando
    actualizarNota // Función para actualizar un producto
})
 {
    return (
        // Tarjeta principal del producto
        <li className={styles.noteItem}>
            <img
                className={styles.productImage}
                src={nota.imagen}
                alt={nota.nombre}
            />
            <div className={styles.productInfo}>
                <h3> {nota.nombre} </h3>
                <p> 💰 Bs. {nota.precio} </p>
                <p> 📦 {nota.categoria} </p>
                <p className={nota.disponible ? styles.available : styles.unavailable}>
                    {nota.disponible ? "🟢 Disponible" : "🔴 Agotado"}
                </p>
            </div>
            <div className={styles.actions}>
                <button
                    className={styles.actionButton}
                    onClick={() => setEditandoId(nota.id) }
                > ✏️ </button>

                <button
                    className={styles.actionButton}
                    onClick={() => eliminarNota(nota.id)}
                > 🗑 </button>
            </div>

 {/* Mostrar modal únicamente si este producto está siendo editado */}
            {editandoId === nota.id && (
                <div
                    className={styles.modalOverlay} // Fondo oscuro del modal
                    onClick={() => setEditandoId(null)}  // Cerrar modal al hacer clic fuera
                >
                    <div
                        className={styles.modalContent}  // Ventana del modal
                        onClick={(e) => e.stopPropagation()} // Evita que el modal se cierre al hacer clic dentro
                    >
                        {/*esta renderiza el formulario de edición */}
                        <EditTodoForm
                            nota={nota} // Producto a editar
                            actualizarNota={actualizarNota} // Función para actualizar
                            cancelarEdicion={() => setEditandoId(null)} // Función para cancelar edición
                        />
                    </div>
                </div>
            )}
        </li>
    );
}

// Permite usar este componente en otros archivos
export default TodoItem;