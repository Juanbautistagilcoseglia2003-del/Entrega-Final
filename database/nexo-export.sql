-- Nexo: exportación SQLite sin usuarios, sesiones ni consultas privadas.
PRAGMA foreign_keys=ON;
BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS admins (
 id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash TEXT PRIMARY KEY, admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
 expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS developers (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, initials TEXT NOT NULL,
 specialty TEXT NOT NULL, bio TEXT NOT NULL, tags TEXT NOT NULL, color TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS projects (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL CHECK(length(name) BETWEEN 2 AND 100),
 client TEXT NOT NULL, client_email TEXT NOT NULL, domain TEXT NOT NULL UNIQUE,
 plan TEXT NOT NULL CHECK(plan IN ('esencial','profesional','escala')),
 status TEXT NOT NULL CHECK(status IN ('activo','desarrollo','pausado')),
 developer_id INTEGER NOT NULL REFERENCES developers(id),
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE IF NOT EXISTS contacts (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL,
 subject TEXT NOT NULL, message TEXT NOT NULL,
 delivery_status TEXT NOT NULL CHECK(delivery_status IN ('pending','sent','preview','failed')),
 message_id TEXT, created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_sessions_expiration ON sessions(expires_at);

INSERT INTO settings (key, value) VALUES ('seed_version', '1');
INSERT INTO developers (id, name, initials, specialty, bio, tags, color) VALUES (1, 'Lucía Méndez', 'LM', 'Frontend & diseño web', 'Diseño experiencias claras y sitios rápidos para marcas que están dando su próximo paso.', 'React,Next.js,UI/UX', 'lavender');
INSERT INTO developers (id, name, initials, specialty, bio, tags, color) VALUES (2, 'Mateo Fernández', 'MF', 'Desarrollo full stack', 'Transformo ideas en aplicaciones web, desde la interfaz hasta la base de datos.', 'Node.js,SQL,React', 'mint');
INSERT INTO developers (id, name, initials, specialty, bio, tags, color) VALUES (3, 'Sofía Torres', 'ST', 'E-commerce & negocios', 'Ayudo a pequeños negocios a vender online con tiendas fáciles de administrar.', 'E-commerce,Next.js,CSS', 'peach');
INSERT INTO projects (id, name, client, client_email, domain, plan, status, developer_id, created_at, updated_at) VALUES (1, 'Estudio Forma', 'Forma Arquitectura', 'hola@forma.example', 'forma.example', 'profesional', 'activo', 1, '2026-12-04T08:07:08.997Z', '2026-12-04T08:07:08.997Z');
INSERT INTO projects (id, name, client, client_email, domain, plan, status, developer_id, created_at, updated_at) VALUES (2, 'Botánica', 'Botánica Tienda', 'hola@botanica.example', 'botanica.example', 'escala', 'activo', 3, '2026-12-04T08:07:08.997Z', '2026-12-04T08:07:08.997Z');
INSERT INTO projects (id, name, client, client_email, domain, plan, status, developer_id, created_at, updated_at) VALUES (3, 'Café Origen', 'Origen Café', 'hola@origen.example', 'origen.example', 'esencial', 'desarrollo', 2, '2026-12-04T08:07:08.997Z', '2026-12-04T08:07:08.997Z');
INSERT INTO projects (id, name, client, client_email, domain, plan, status, developer_id, created_at, updated_at) VALUES (4, 'Portfolio de Ana', 'Ana Ruiz', 'ana@portfolio.example', 'ana.example', 'esencial', 'pausado', 1, '2026-12-04T08:07:08.997Z', '2026-12-04T08:07:08.997Z');
COMMIT;
