import { useState } from "react"; // Importa el hook useState para manejar estados
import styles from "./todoForm.module.css";

// Componente encargado de registrar nuevos productos
function TodoForm({ agregarNota }) {

    const [nombre, setNombre] = useState("");  // Estado para guardar el nombre del producto
    const [precio, setPrecio] = useState("");
    const [categoria, setCategoria] = useState("");
    const [imagen, setImagen] = useState("");
    const [disponible, setDisponible] = useState(true);

    // Función que se ejecuta al enviar el formulario
    const handleSubmit = (e) => {e.preventDefault();  // Evita que la página se recargue

        // Crea un objeto con los datos del producto
        const nuevoProducto = {
            nombre,
            precio: Number(precio), // Convierte el precio a número
            categoria,
            imagen,
            disponible
        };

        agregarNota(nuevoProducto); // Envía el producto al componente padre

         // Limpia el formulario después de guardar
        setNombre("");
        setPrecio("");
        setCategoria("");
        setImagen("");
        setDisponible(true); // Reinicia el estado a disponible
    };

    return (
        // Formulario principal
        <form
            className={styles.form}
            onSubmit={handleSubmit}
        >
            {/* Campo para el nombre */}
            <input
                className={styles.input}
                type="text"
                placeholder="Nombre del producto"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)} //React actualiza el estado automáticamente cada letra que ingresa
            />

            {/* Campo para el precio */}
            <input
                className={styles.input}
                type="number"
                placeholder="Precio"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
            />

            {/* Campo para la categoría */}
            <input
                className={styles.input}
                type="text"
                placeholder="Categoría"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
            />

            {/* Campo para la imagen */}
            <input
                className={styles.input}
                type="text"
                placeholder="URL de la imagen"
                value={imagen}
                onChange={(e) => setImagen(e.target.value)}
            />

            {/* Botón para cambiar Disponible/Agotado */}
            <button
                type="button"
                className={disponible ? styles.estadoDisponible : styles.estadoAgotado}
                onClick={() => setDisponible(!disponible)} // Invierte el valor actual.
            >
                {disponible ? "🟢 Disponible" : "🔴 Agotado"}
            </button>

            {/* Botón para guardar el producto */}
            <button
                className={styles.button}
                type="submit"
            >
                Agregar Producto
            </button>
        </form>
    );
}

export default TodoForm;