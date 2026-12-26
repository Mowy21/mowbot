# Desarrollo local

## Requisitos
- Node.js 20 o superior.
- npm.

## Ejecutar
```bash
npm install
npm run dev
```
Abre http://localhost:3000.

## Estado de esta versión
El dashboard contiene interacciones de demostración en memoria del navegador. No hay persistencia, autenticación, conexión de IA ni conexión con WhatsApp. No introduzcas información personal o comercial real.

## Próximas integraciones
1. Crear un proyecto Supabase gratuito y aplicar la migración de `supabase/migrations/0001_initial_schema.sql` tras revisarla.
2. Implementar autenticación y creación de workspace en el servidor.
3. Conectar la interfaz a servicios con autorización por membresía y RLS.
4. Integrar YCloud solo después de recibir aprobación y validar sus condiciones para SaaS, coexistencia, canales y webhooks.
