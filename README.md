# Tecno3 CRM

CRM para Tecno3: clientes, ventas, servicio técnico, recontacto y soporte. Multiusuario, con roles y permisos, e instalable como aplicación (PWA).

**Tecnología:** React + Vite (frontend) · Supabase (base de datos, login y permisos) · Vercel (publicación) · GitHub (código).

---

## Lo que vas a necesitar (todo tiene plan gratis)

- Una cuenta en **Supabase** → https://supabase.com
- Una cuenta en **GitHub** → https://github.com
- Una cuenta en **Vercel** → https://vercel.com
- **Node.js 18 o superior** en tu compu (solo para probarlo localmente): https://nodejs.org

> Tu código va en GitHub, la base de datos en Supabase, y Vercel publica la app. Es portable: si algún día querés mudarte, la base es PostgreSQL estándar.

---

## Paso 1 · Crear la base de datos en Supabase

1. Entrá a Supabase → **New project**. Ponele un nombre (ej. `tecno3-crm`) y una contraseña de base de datos (guardala).
2. Cuando el proyecto termine de crearse, andá a **SQL Editor** (menú izquierdo) → **New query**.
3. Abrí el archivo `supabase/schema.sql` de este proyecto, copiá **todo** su contenido, pegalo y apretá **Run**. Esto crea las tablas, los roles y las reglas de seguridad.
4. Andá a **Project Settings → API** y copiá dos datos (los vas a usar enseguida):
   - **Project URL** (algo como `https://xxxx.supabase.co`)
   - **anon public** key

> La **anon key** es pública y segura para el frontend. La **service_role** key es secreta: **nunca** la pongas en el código ni en Vercel.

---

## Paso 2 · Probarlo en tu compu (opcional pero recomendado)

1. Abrí una terminal en la carpeta del proyecto.
2. Copiá el archivo `.env.example` como `.env` y completalo con tus datos de Supabase:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-anon-public-key
   ```
3. Instalá y arrancá:
   ```
   npm install
   npm run dev
   ```
4. Abrí la dirección que te muestra (normalmente `http://localhost:5173`).

---

## Paso 3 · Convertirte en administradora

1. En la app, tocá **Registrate** y creá tu cuenta con tu email.
   - Si Supabase te pide confirmar el email, revisá tu correo. (Podés desactivar esa confirmación en Supabase → **Authentication → Providers → Email**, opción *Confirm email*.)
2. Volvé a Supabase → **SQL Editor** y corré esto (cambiá el email por el tuyo):
   ```sql
   update public.profiles
   set role = 'admin', activo = true
   where email = 'TU_EMAIL_ACA';
   ```
3. En la app, cerrá sesión y volvé a entrar (o tocá "Revisar de nuevo"). Ya sos administradora. ✅

> Esto se hace **una sola vez**, solo para el primer usuario. De ahí en más, a los empleados los activás vos desde la pantalla **Usuarios**.

---

## Paso 4 · Subir el código a GitHub

1. Creá un repositorio nuevo en GitHub (puede ser privado).
2. Desde la carpeta del proyecto:
   ```
   git init
   git add .
   git commit -m "Tecno3 CRM"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/tecno3-crm.git
   git push -u origin main
   ```

> El archivo `.gitignore` ya evita subir `node_modules` y tu `.env` (tus claves no se suben).

---

## Paso 5 · Publicar en Vercel

1. Entrá a Vercel → **Add New → Project** → importá tu repositorio de GitHub.
2. Vercel detecta Vite solo. Antes de desplegar, abrí **Environment Variables** y agregá las dos:
   - `VITE_SUPABASE_URL` → tu Project URL
   - `VITE_SUPABASE_ANON_KEY` → tu anon key
3. Tocá **Deploy**. En un minuto tenés tu app online con una dirección `https://...vercel.app`.
4. Último detalle de seguridad en Supabase: andá a **Authentication → URL Configuration** y agregá tu dirección de Vercel en **Site URL** y **Redirect URLs**.

Cada vez que hagas `git push`, Vercel actualiza la app sola.

---

## Paso 6 · Instalarla como aplicación

- **En el celular (Android/Chrome):** abrí la dirección de Vercel → menú (⋮) → **Instalar app / Agregar a pantalla de inicio**.
- **En iPhone (Safari):** compartir → **Agregar a inicio**.
- **En la compu (Chrome/Edge):** ícono de instalar en la barra de direcciones.

Queda como una app más, con su ícono.

---

## Cómo manejar empleados y permisos

En la pantalla **Usuarios** (solo la ves vos como admin):

- Cuando un empleado se registra, aparece en **Pendientes de activación**. Activá su cuenta con el interruptor **Cuenta activa**.
- Para cada empleado, elegí qué puede usar: **Clientes, Ventas, Soporte, Reportes**.
- Los empleados **nunca** pueden borrar registros: eso queda solo para administradores. Esta regla está protegida en la base de datos, no solo en la pantalla.
- Podés hacer admin a otra persona con **Hacer admin** (usalo con cuidado).

---

## Importar tu Excel

En la pantalla **Importar** (solo admin):

1. Elegí si vas a importar **Clientes** o **Ventas / Servicio técnico**.
2. Subí tu archivo `.xlsx` o `.csv`.
3. Indicá qué columna de tu archivo corresponde a cada dato (nombre, teléfono, monto, etc.).
4. Revisá la vista previa y tocá **Importar**.

Para ventas, la app asocia cada fila a un cliente por el nombre; si no existe, puede crearlo automáticamente.

> Cuando me pases tu Excel real, ajusto este importador a tus columnas exactas para que sea de un solo clic.

---

## Estructura del proyecto

```
tecno3-crm/
├─ supabase/schema.sql      → base de datos, roles y seguridad (RLS)
├─ src/
│  ├─ lib/                  → conexión a Supabase y utilidades
│  ├─ context/              → sesión (Auth) y datos (Data)
│  ├─ components/           → interfaz reutilizable y formularios
│  └─ pages/                → cada pantalla
├─ vite.config.js           → configuración + PWA
└─ README.md                → esta guía
```

---

## Notas de seguridad

- La **anon key** en Vercel/`.env` es segura: la seguridad real está en las reglas (RLS) de Supabase.
- **Nunca** publiques ni subas la **service_role** key.
- No borres las políticas de seguridad del `schema.sql`: son las que hacen que cada empleado solo pueda hacer lo que vos le habilitaste.
