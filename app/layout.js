import './globals.css';
import { Header, Footer } from '@/components/Shell';
export const metadata = { title: { default: 'Nexo | Tu web, en buenas manos', template: '%s | Nexo' }, description: 'Hosting simple y una red de desarrolladores para dar el próximo paso con tu proyecto.' };
export default function RootLayout({ children }) {
  return <html lang="es"><body><a className="skip-link" href="#contenido">Saltar al contenido</a><Header /><main id="contenido">{children}</main><Footer /></body></html>;
}
