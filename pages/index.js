import dynamic from 'next/dynamic';

// Deshabilita SSR para evitar errores de hidratación.
// La app usa useState, fechas y animaciones que solo funcionan en el cliente.
const App = dynamic(() => import('../src/App'), { ssr: false });

export default function Home() {
  return <App />;
}
