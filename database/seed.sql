-- Datos ficticios, creados para demostrar el funcionamiento de la aplicación.
INSERT INTO developers (name,initials,specialty,bio,tags,color) VALUES
('Lucía Méndez','LM','Frontend & diseño web','Diseño experiencias claras y sitios rápidos para marcas que están dando su próximo paso.','React,Next.js,UI/UX','lavender'),
('Mateo Fernández','MF','Desarrollo full stack','Transformo ideas en aplicaciones web, desde la interfaz hasta la base de datos.','Node.js,SQL,React','mint'),
('Sofía Torres','ST','E-commerce & negocios','Ayudo a pequeños negocios a vender online con tiendas fáciles de administrar.','E-commerce,Next.js,CSS','peach');
INSERT INTO projects (name,client,client_email,domain,plan,status,developer_id) VALUES
('Estudio Forma','Forma Arquitectura','hola@forma.example','forma.example','profesional','activo',1),
('Botánica','Botánica Tienda','hola@botanica.example','botanica.example','escala','activo',3),
('Café Origen','Origen Café','hola@origen.example','origen.example','esencial','desarrollo',2),
('Portfolio de Ana','Ana Ruiz','ana@portfolio.example','ana.example','esencial','pausado',1);
