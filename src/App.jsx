import './index.css'
import TodoApp from './componetes/TodoApp'; // Importa el componente TodoApp.

// <> </> se conoce como Fragment en React y permite agrupar elementos sin crear etiquetas extras en el HTML
// Componente principal App.
function App() {
  return (
    // Contenedor principal de la aplicación.
    <section className='conteinerTodoApp'> 
      <TodoApp></TodoApp> {/* Renderiza el componente TodoApp */}
    </section>
  );
}

// Exporta el componente App para que pueda ser utilizado
export default App
