'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Icon } from './Icons';
export default function ContactForm() {
 const [form, setForm] = useState({name:'',email:'',subject:'',message:'',website:''});
 const [busy, setBusy] = useState(false); const [notice, setNotice] = useState(null); const [mode, setMode] = useState('');
 useEffect(() => {
   const params = new URLSearchParams(window.location.search);
   const subject = params.get('asunto') || (params.get('plan') ? `Consulta por el plan ${params.get('plan')}` : params.get('desarrollador') ? `Quiero trabajar con ${params.get('desarrollador')}` : '');
   setForm(f => ({...f,subject:subject.slice(0,150)}));
   api('/health').then(d => setMode(d.mailMode)).catch(() => {});
 }, []);
 const change = e => setForm({...form,[e.target.name]:e.target.value});
 async function submit(e) { e.preventDefault(); setBusy(true); setNotice(null);
   try { const r = await api('/contact',{method:'POST',body:JSON.stringify(form)}); setNotice({type:r.delivery==='sent'?'success':'info',text:r.message}); setForm({...form,message:''}); }
   catch(e) { setNotice({type:'error',text:e.message}); } finally { setBusy(false); }
 }
 return <form className="contact-form" onSubmit={submit}><h2>Contanos tu idea</h2><p>Completá tus datos y dejá tu consulta.</p>{mode === 'preview' && <div className="notice info"><Icon name="mail" size={19}/><span>Modo demostración: el correo se guarda como vista previa. El envío real requiere configurar SMTP.</span></div>}<div className="form-grid"><label>Tu nombre<input autoComplete="name" required minLength={2} maxLength={100} name="name" value={form.name} onChange={change} placeholder="¿Cómo te llamás?"/></label><label>Tu email<input autoComplete="email" type="email" required maxLength={254} name="email" value={form.email} onChange={change} placeholder="vos@ejemplo.com"/></label></div><label>Asunto<input required minLength={3} maxLength={150} name="subject" value={form.subject} onChange={change} placeholder="¿En qué podemos ayudarte?"/></label><label>Tu mensaje<textarea required minLength={15} maxLength={3000} rows={6} name="message" value={form.message} onChange={change} placeholder="La idea, el proyecto, las dudas. Te leemos."/></label><div className="honeypot" aria-hidden="true"><label>Dejá vacío este campo<input tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={change}/></label></div>{notice && <div role={notice.type==='error'?'alert':'status'} className={`notice ${notice.type}`}>{notice.text}</div>}<button className="button button-dark full" disabled={busy}>{busy?'Procesando consulta…':'Enviar consulta'}</button><p className="form-footnote">Tus datos se usan para responder esta consulta. No incluyas contraseñas ni información sensible.</p></form>;
}
