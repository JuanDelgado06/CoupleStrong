# CoupleStrong: App de Fitness para Parejas

**CoupleStrong** es una aplicación web creada con Next.js y diseñada para que las parejas puedan alcanzar sus objetivos de fitness juntas. Permite a los usuarios llevar un seguimiento de sus entrenamientos, nutrición y progreso, todo en un entorno compartido y motivador.

Esta aplicación fue desarrollada en colaboración con un asistente de IA en **Firebase Studio**.

## ✨ Características Principales

- **Panel de Control Personalizado:** Vista general del día para cada miembro de la pareja, incluyendo el entrenamiento de hoy y un resumen de macronutrientes.
- **Seguimiento de Nutrición:**
  - **Calculadora de Macros:** Calcula las necesidades calóricas y de macronutrientes según el peso, la altura, el nivel de actividad y los objetivos del usuario.
  - **Generador de Dietas:** Ofrece planes de dieta de ejemplo basados en los macros calculados, con y sin suplementos de proteína.
- **Planes de Entrenamiento:**
  - **Planes de Ejemplo:** Genera planes de entrenamiento estáticos basados en el objetivo de fitness (ganar músculo, perder grasa, mantenimiento) y los días de entrenamiento por semana.
  - **Sugerencias Dinámicas:** Permite al usuario solicitar nuevas rutinas de ejemplo para añadir variedad.
- **Seguimiento de Progreso:**
  - **Barra de Progreso Visual:** Muestra de forma clara el progreso del usuario hacia su peso objetivo.
  - **Actualización Automática:** El gráfico de progreso se actualiza automáticamente cada vez que el usuario introduce un nuevo peso en la calculadora de macros.
- **Calendario Compartido:** Visualiza los entrenamientos programados para ambos miembros de la pareja en un calendario mensual, con indicadores de finalización.
- **Perfiles Conmutables:** Permite cambiar fácilmente entre el perfil del usuario actual y el de su pareja.
- **Gestión de Perfil:** Los usuarios pueden editar su nombre y cambiar su foto de perfil.

## 🚀 Pila Tecnológica

- **Framework:** [Next.js](https://nextjs.org/) (con App Router y Turbopack)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
- **Componentes UI:** [ShadCN](https://ui.shadcn.com/)
- **Funcionalidad IA:** [Genkit (Google AI)](https://firebase.google.com/docs/genkit)
- **Gráficos:** [Recharts](https://recharts.org/)
- **Gestión de Estado:** React Context API
- **Progressive Web App (PWA):** Habilitado con `next-pwa`.

## ⚙️ Cómo Empezar

Sigue estos pasos para configurar y ejecutar el proyecto en tu entorno local.

### Prerrequisitos

- [Node.js](https://nodejs.org/en/) (versión 20.x o superior)
- [npm](https://www.npmjs.com/)

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/couplestrong.git
cd couplestrong
```

### 2. Instalar Dependencias

Ejecuta el siguiente comando para instalar todas las dependencias del proyecto:

```bash
npm install
```

### 3. Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto. Puedes duplicar el archivo de ejemplo `.env.example`:

```bash
cp .env.example .env
```

Abre el archivo `.env` y añade tu clave de API de Google AI Studio. Puedes obtener una en [makersuite.google.com](https://makersuite.google.com/).

```env
# Clave de API para el modelo de Google (Gemini) a través de Genkit
GEMINI_API_KEY="AIzaSy..."
```

### 4. Ejecutar el Servidor de Desarrollo

Una vez completada la instalación, puedes iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:9002`.

### 5. Iniciar el Servidor de Genkit (Opcional)

Para inspeccionar los flujos de IA, puedes ejecutar la UI de desarrollo de Genkit en un terminal separado:

```bash
npm run genkit:dev
```

Esto iniciará el inspector de Genkit, generalmente en `http://localhost:4000`.
