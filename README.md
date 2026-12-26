# MOWBOT

**Todo tu negocio, en un solo lugar.**

MowBot es una plataforma SaaS para que cada negocio configure su propio asistente comercial con IA, gestione conversaciones y conecte canales como WhatsApp Business.

## Estado actual

Estamos construyendo la primera base del producto. El dashboard contiene datos demostrativos; el asistente y la conexión de WhatsApp todavía no procesan clientes reales.

### Probar el prototipo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) y visita [/setup](http://localhost:3000/setup) para probar el asistente de configuración.

**Aviso:** el formulario de configuración guarda un borrador únicamente en el almacenamiento local del navegador. No es autenticación, no es una base de datos y no debe utilizarse para información real de clientes.

## Stack inicial

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS
- PostgreSQL / Supabase (esquema inicial en `supabase/migrations`)
- Contrato de integración de WhatsApp desacoplado del proveedor
- YCloud como primer proveedor candidato, pendiente de aprobación y validación

## Principios de arquitectura

- Multiempresa desde el diseño: cada negocio es un workspace/tenant.
- Aislamiento de datos por tenant en backend y base de datos.
- Roles y permisos comprobados en servidor.
- Integraciones desacopladas mediante adaptadores.
- Credenciales y secretos solo en servidor.
- Webhooks autenticados, idempotentes y auditables.
- Coexistencia de WhatsApp solo cuando el flujo oficial confirme elegibilidad.
- No conectar producción ni servicios externos antes de completar configuración y pruebas.

## Documentación

- [Arquitectura general](docs/architecture.md)
- [Contrato de integración de WhatsApp](docs/whatsapp-provider-contract.md)
- [Estado de implementación y criterios de lanzamiento](docs/implementation-status.md)
- [Configuración de Supabase](supabase/README.md)

## Variables de entorno

Copia `.env.example` a `.env.local` solo cuando se vaya a configurar el backend. Nunca subas credenciales reales a GitHub. La clave service-role de Supabase y las credenciales de YCloud deben permanecer exclusivamente en el servidor.

## Antes de incorporar negocios reales

Faltan autenticación, provisión segura de workspaces, conexión de base de datos, pruebas de aislamiento RLS, motor de conocimiento, integración de IA, aprobación y credenciales de YCloud, webhooks verificados, controles de uso y documentación legal/privacidad.

No se debe tratar esta versión como un servicio de producción.
