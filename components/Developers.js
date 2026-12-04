'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Icon } from './Icons';
export default function Developers() {
 const [developers, setDevelopers] = useState([]); const [search, setSearch] = useState(''); const [error, setError] = useState(''); const [loading, setLoading] = useState(true);
 const load = () => { setLoading(true); setError(''); api('/developers').then(setDevelopers).catch(e => setError(e.message)).finally(() => setLoading(false)); };
 useEffect(() => { load(); }, []);
 const filtered = developers.filter(d => `${d.name} ${d.specialty} ${d.tags}`.toLocaleLowerCase('es').includes(search.toLocaleLowerCase('es')));
 return <><div className="directory-toolbar"><span>{loading ? 'Cargando perfiles…' : `${filtered.length} perfiles disponibles`}</span><label className="search-field"><Icon name="search"/><input aria-label="Buscar desarrolladores por nombre o tecnología" placeholder="Buscá por nombre o tecnología" value={search} onChange={e => setSearch(e.target.value)}/></label></div>{error && <div role="alert" className="notice error">{error} <button className="text-link" onClick={load}>Reintentar</button></div>}{loading && <div role="status" className="empty-state">Cargando la red de desarrolladores…</div>}<div className="developer-grid">{filtered.map(d => <article className="developer-card" key={d.id}><div className="developer-top"><span className={`avatar ${d.color}`}>{d.initials}</span><Icon name="code" size={23}/></div><h2>{d.name}</h2><span className="specialty">{d.specialty}</span><p>{d.bio}</p><div className="tag-list">{d.tags.split(',').map(t => <span key={t}>{t}</span>)}</div><Link className="button button-outline full" href={`/contacto?desarrollador=${encodeURIComponent(d.name)}`}>Consultar por este perfil</Link></article>)}</div>{!loading && !error && !filtered.length && <div className="empty-state"><Icon name="search" size={30}/><h2>No encontramos coincidencias</h2><p>Probá con otro nombre o tecnología.</p><button className="button button-outline" onClick={() => setSearch('')}>Limpiar búsqueda</button></div>}<p className="plan-disclaimer">Los perfiles de esta red son ficticios y forman parte de la demostración académica.</p></>;
}
