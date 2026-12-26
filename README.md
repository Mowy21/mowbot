# MOWBOT

**Todo tu negocio, en un solo lugar.**

MOWBOT es una plataforma SaaS para centralizar conversaciones, ventas y operaciones de pequeños y medianos negocios, con automatización e inteligencia artificial.

## Estado del proyecto

Primera etapa: base visual del dashboard y estructura inicial de la aplicación. Los datos actuales son demostrativos; todavía no hay autenticación, base de datos ni canales conectados.

## Stack inicial

- Next.js + TypeScript
- Tailwind CSS
- PostgreSQL (por integrar)
- Supabase Auth (por integrar)
- API modular para agentes e integraciones

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Principios de arquitectura

- Multiempresa desde el diseño: cada registro de negocio debe pertenecer a un tenant.
- Aislamiento de datos por tenant en backend y base de datos.
- Integraciones desacopladas mediante adaptadores.
- No almacenar secretos en el frontend.
- No conectar producción ni servicios externos hasta completar la configuración y las pruebas.

## Módulos previstos

Dashboard, agentes IA, conversaciones, clientes/CRM, pedidos, catálogo, automatizaciones, analíticas e integraciones.
