---
description: Cómo desplegar AuraNat de forma SEGURA en Internet
---

> [!IMPORTANT]
> **SEGURIDAD PRIMERO**: Tu archivo `.env.local` **NUNCA** se subirá a GitHub por seguridad. Está configurado para ser ignorado. Las contraseñas y llaves de API las pondrás manualmente en el panel de Vercel para que nadie más pueda verlas.

### 1. Preparar el Código en GitHub
1. Crea una cuenta en [GitHub](https://github.com) si no tienes una.
2. Crea un nuevo repositorio y **márcalo como "Private"** (Privado). Esto garantiza que solo tú puedas ver el código.
3. Sube tu código:
   ```bash
   git init
   git add .
   git commit -m "Versión lista para producción"
   git remote add origin https://github.com/tu-usuario/nombre-del-repo.git
   git push -u origin main
   ```

### 2. Desplegar en Vercel
1. Crea una cuenta en [Vercel](https://vercel.com) (usa tu cuenta de GitHub para entrar).
2. Haz clic en **"Add New"** > **"Project"**.
3. Importa tu repositorio de GitHub.
4. **IMPORTANTE: Variables de Entorno**:
   Antes de darle a "Deploy", abre la sección de **Environment Variables** y añade todas las que tenemos en el archivo `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `RESEND_API_KEY`
   - `NEXT_PUBLIC_ADMIN_PASSWORD`

### 3. Ajustes de Producción
1. **Stripe**: Deberás cambiar las llaves de "Test" por las "Live" en el panel de Stripe cuando quieras aceptar pagos reales.
2. **Resend**: Para que los emails no lleguen como "onboarding@resend.dev", tendrás que verificar un dominio propio en Resend.
3. **Supabase**: Verifica que tus tablas y políticas funcionan igual en producción.

### 4. Dominio Personalizado
En Vercel, dentro de la pestaña **Settings > Domains**, puedes conectar tu propio dominio (ej. `www.auranat.com`). Vercel te dará los datos DNS para configurar con tu proveedor de dominios.
