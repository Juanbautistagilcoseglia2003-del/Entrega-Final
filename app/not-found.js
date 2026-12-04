import Link from 'next/link';
export default function NotFound() { return <div className="container empty-state page-section"><span className="eyebrow">404 · ESTA CONEXIÓN NO EXISTE</span><h1>Busquemos otro camino.</h1><p>La página que buscás no está disponible.</p><Link href="/" className="button button-dark">Volver al inicio</Link></div>; }
