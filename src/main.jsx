import { createRoot } from 'react-dom/client' // Importa createRoot, que permite renderizar la aplicación React dentro de un elemento HTML.
import './index.css' // Importa los estilos globales de la aplicación.
import App from './App.jsx' // Importa el componente principal App.

// Busca en el index.html el elemento con id="root" y crea la raíz de React dentro de ese elemento.
createRoot(document.getElementById('root')).render(<App />) // Renderiza (muestra) el componente App dentro de la raíz creada.
