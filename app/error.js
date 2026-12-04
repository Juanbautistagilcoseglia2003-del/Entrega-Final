'use client';
export default function ErrorPage({reset}) { return <div className="container empty-state page-section"><h1>No pudimos cargar esta página.</h1><p>Podés volver a intentarlo.</p><button className="button button-dark" onClick={reset}>Reintentar</button></div>; }
