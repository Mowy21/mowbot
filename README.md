# MOWBOT

**Todo tu negocio, en un solo lugar.**

MowBot es una plataforma SaaS en desarrollo para que negocios configuren asistentes de IA con su propia información y administren conversaciones comerciales desde un solo espacio.

## Visión del producto

- Cada negocio tendrá su propio espacio de trabajo y datos aislados.
- El cliente añadirá información de su negocio para alimentar el asistente.
- La experiencia prioritaria de WhatsApp será **Coexistence**, cuando Meta y el proveedor confirmen que la cuenta es elegible.
- YCloud es el primer proveedor candidato, sujeto a aprobación como Tech Partner y validación de condiciones técnicas y comerciales.
- El asistente tendrá controles de atención humana y reglas para no inventar información.

## Estado actual

La rama `feat/mowbot-mvp-foundation` contiene un prototipo navegable con pantallas de perfil del negocio, base de conocimiento, configuración del asistente, WhatsApp y conversaciones. Las interacciones usan estado temporal del navegador: **no hay persistencia ni servicios conectados**.

También incluye un esquema inicial PostgreSQL con Row Level Security y documentación de seguridad y alcance. El esquema debe probarse y revisarse antes de utilizar datos reales.

## Stack

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS
- PostgreSQL / Supabase (planificado; no conectado)
- YCloud WhatsApp API (pendiente de aprobación)
- Proveedor de IA (pendiente de selección e integración)

## Desarrollo local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Validación

```bash
npm run typecheck
npm run build
```

GitHub Actions ejecuta instalación, verificación TypeScript y build en los cambios de la rama principal y ramas de funcionalidades.

## Seguridad

- Nunca guardes secretos reales en el repositorio.
- Usa `.env.example` como referencia y crea `.env.local` localmente.
- No conectes números reales ni introduzcas información personal en el prototipo.
- Revisa `docs/security-baseline.md`, `docs/mvp-scope.md` y `docs/architecture.md` antes de implementar servicios.
