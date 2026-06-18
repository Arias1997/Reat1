import styles from "./todoApp.module.css";
import { useState, useEffect} from "react"; // Importa los hooks de React
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

// componente principal del catálogo.
function TodoApp (){
    const [notas, setNotas] = useState([]); // Estado de productos, Guarda todos los productos. inicialmente Vacio
    const [editandoId, setEditandoId] = useState(null); //Estado de editar inicialmente nulo

    //se ejecuta cuando el componente se carga.
    useEffect(() => {
        // Función encargada de obtener los productos desde el servidor.
        const fetchData = async () => {
            try {
                const response = await fetch("http://localhost:3000/notas");
                if (!response.ok) {
                    throw new Error(`Error http: ${response.status}`);
                }

                const data = await response.json(); // Convierte la respuesta en un objeto JavaScript.
                setNotas(data); // Actualiza el estado.
            } catch (error) {
                console.log(error);
            }
        };
        fetchData();
    }, []);

    // Funcion AgregarNota
    const agregarNota = async (nuevoProducto) => {
        try {
            const response = await fetch(
                "http://localhost:3000/notas",
                {
                    method: "POST",
                    headers: {"Content-Type" : "application/json"},
                    body: JSON.stringify(nuevoProducto)
                }
            );

            const data =
                await response.json();
            setNotas([...notas, data]);

        } catch (error) {
            console.error(error);
        }
    };

    // Funcion eliminarNota
    const eliminarNota = async (id) => {
        try {
            await fetch(
                `http://localhost:3000/notas/${id}`,
                {
                    method: "DELETE"
                }
            );
            setNotas(
                notas.filter(nota => nota.id !== id)
            );
        } catch (error) {
            console.error(error);
        }
    };

    // Funcion ActualizarNota
    const actualizarNota = async (
        id,
        productoActualizado
    ) => {

        const producto =
            notas.find(
                nota => nota.id === id
            );

        try {

            const response =
                await fetch(
                    `http://localhost:3000/notas/${id}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type":
                                "application/json"
                        },
                        body: JSON.stringify({
                            ...producto,
                            ...productoActualizado
                        })
                    }
                );

            const data =
                await response.json();

            setNotas(
                notas.map(
                    nota =>
                        nota.id === id
                            ? data
                            : nota
                )
            );

            setEditandoId(null);

        } catch (error) {
            console.error(error);
        }
    };

    //Return de la funcion TodoApp
    return (
        <div className={styles.pageContainer}>

            <h1 className={styles.titulo}>
                TechStore
            </h1>

            <p className={styles.subtitulo}>
                Computadoras y accesorios
            </p>

            <TodoForm agregarNota={agregarNota} />

            <ul className={styles.noteList}>
                {notas.map((nota) => (
                    <TodoItem
                        key={nota.id}
                        nota={nota}
                        eliminarNota={eliminarNota}
                        setEditandoId={setEditandoId}
                        editandoId={editandoId}
                        actualizarNota={actualizarNota}
                    />
                ))}
            </ul>

        </div>
    )
}

export default TodoApp;
