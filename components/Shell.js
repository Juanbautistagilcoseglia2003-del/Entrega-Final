'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Brand, Icon } from './Icons';
const links = [['/', 'Inicio'], ['/planes', 'Planes'], ['/desarrolladores', 'Desarrolladores'], ['/contacto', 'Contacto']];
export function Header() {
  const pathname = usePathname(); const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container nav-row"><Link href="/" aria-label="Nexo, inicio" onClick={() => setOpen(false)}><Brand /></Link><button className="icon-button mobile-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="navegacion" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button><nav id="navegacion" className={open ? 'navigation open' : 'navigation'} aria-label="Principal">{links.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}<Link className="nav-panel" href="/panel" aria-current={pathname === '/panel' ? 'page' : undefined} onClick={() => setOpen(false)}><Icon name="box" size={17}/> Mi panel</Link></nav></div></header>;
}
export function Footer() {
  return <footer className="site-footer"><div className="container footer-main"><div><Link href="/" aria-label="Nexo, inicio"><Brand /></Link><p>Una buena conexión.<br/>Muchas posibilidades.</p></div><div><h2>Explorá Nexo</h2><Link href="/planes">Nuestros planes</Link><Link href="/desarrolladores">Encontrá un desarrollador</Link><Link href="/contacto">Hablemos de tu proyecto</Link></div><div><h2>Tu espacio</h2><Link href="/panel">Administrar proyectos</Link><Link href="/contacto?asunto=Quiero%20sumarme%20como%20desarrollador">Sumate a la red</Link><span>Hecho para conectar ideas.</span></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Nexo.</span><span>Proyecto académico · Datos y precios de demostración</span></div></footer>;
}
