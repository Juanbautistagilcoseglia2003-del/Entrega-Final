import Link from 'next/link';
import { Icon } from './Icons';
export const plans = [
 { id: 'esencial', name: 'Esencial', price: 8, intro: 'Tu primer lugar en la web.', features: ['1 sitio web', '5 GB de almacenamiento', 'Certificado SSL', 'Copias de seguridad semanales', 'Soporte por email'] },
 { id: 'profesional', name: 'Profesional', price: 16, intro: 'Más espacio para crecer.', features: ['Hasta 3 sitios web', '20 GB de almacenamiento', 'Certificado SSL', 'Copias de seguridad diarias', 'Soporte prioritario'], featured: true },
 { id: 'escala', name: 'Escala', price: 29, intro: 'Para ideas que van más lejos.', features: ['Hasta 10 sitios web', '50 GB de almacenamiento', 'Certificado SSL', 'Copias diarias y restauración', 'Acompañamiento personalizado'] }
];
export default function Plans() {
 return <div className="plans-grid">{plans.map(p => <article key={p.id} className={`plan-card ${p.featured ? 'featured' : ''}`}>{p.featured && <div className="plan-ribbon">EL PUNTO JUSTO PARA CRECER</div>}<div className="plan-card-top"><span className="plan-symbol"><Icon name={p.featured ? 'spark' : p.id === 'escala' ? 'layers' : 'box'} size={25}/></span><h2>{p.name}</h2><p>{p.intro}</p><div className="price"><span className="currency">USD</span><strong>{p.price}</strong><span>/ mes</span></div><Link className={`button ${p.featured ? 'button-lime' : 'button-outline'} full`} href={`/contacto?plan=${p.id}`}>Elegir {p.name}</Link></div><ul className="feature-list">{p.features.map(f => <li key={f}><Icon name="check" size={17}/>{f}</li>)}</ul></article>)}</div>;
}
