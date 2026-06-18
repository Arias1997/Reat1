import { useState } from "react";
import styles from "./editTodoForm.module.css";

function EditTodoForm({
    nota,
    actualizarNota,
    cancelarEdicion
}) {
    const [nombre, setNombre] = useState(nota.nombre);
    const [precio, setPrecio] = useState(nota.precio);
    const [categoria, setCategoria] = useState(nota.categoria);
    const [imagen, setImagen] = useState(nota.imagen);
    const [disponible, setDisponible] = useState(nota.disponible);

    const handleSubmit = (e) => {e.preventDefault();

        actualizarNota(
            nota.id,
            {
                nombre,
                precio: Number(precio),
                categoria,
                imagen,
                disponible
            }
        );
    };

    return (
        <form className={styles.editForm} onSubmit={handleSubmit}>
            <input
                className={styles.editInput}
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />

            <input
                className={styles.editInput}
                type="number"
                placeholder="Precio"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
            />

            <input
                className={styles.editInput}
                type="text"
                placeholder="Categoría"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
            />

            <input
                className={styles.editInput}
                type="text"
                placeholder="URL Imagen"
                value={imagen}
                onChange={(e) => setImagen(e.target.value)}
            />

            <button
                type="button"
                className={disponible ? styles.estadoDisponible : styles.estadoAgotado}
                onClick={() => setDisponible(!disponible)}
            >
                {disponible ? "🟢 Disponible" : "🔴 Agotado"}
            </button>

            <div className={styles.botones}>
                <button className={styles.saveBtn} type="submit"> Guardar </button>

                <button
                    className={styles.cancelBtn}
                    type="button"
                    onClick={cancelarEdicion}
                >
                    Cancelar
                </button>
            </div>

        </form>
    );
}

export default EditTodoForm;