# 01 - LLM APIs

# Introducción

La Inteligencia Artificial Generativa ha transformado la forma en que interactuamos con el software. Actualmente es posible construir aplicaciones capaces de responder preguntas, generar contenido, analizar documentos y ejecutar tareas complejas utilizando modelos de lenguaje conocidos como LLMs.

Antes de construir sistemas más avanzados como RAG, Agentes o MCP, es necesario comprender cómo funcionan los modelos de lenguaje y cómo interactuar con ellos mediante APIs.

---

# ¿Qué es un LLM?

LLM significa Large Language Model.

Un LLM es un modelo de inteligencia artificial entrenado sobre enormes cantidades de texto para comprender y generar lenguaje natural.

Su funcionamiento se basa en predecir cuál es el siguiente token más probable dentro de una secuencia de texto.

Ejemplos de LLMs modernos:

- GPT
- Claude
- Gemini
- Llama
- Qwen
- Mistral

---

# ¿Qué significa Large?

La palabra Large hace referencia a:

- Miles de millones de parámetros.
- Grandes cantidades de datos de entrenamiento.
- Amplia capacidad para representar patrones lingüísticos.

Los modelos modernos pueden contener desde miles de millones hasta cientos de miles de millones de parámetros.

---

# ¿Qué es un token?

Los modelos no trabajan directamente con palabras.

Trabajan con unidades llamadas tokens.

Un token puede representar:

- Una palabra completa.
- Parte de una palabra.
- Un signo de puntuación.
- Un número.

Ejemplos:

Hola

puede ser 1 token.

Programación

puede dividirse en varios tokens dependiendo del tokenizador utilizado.

El costo y el contexto de los modelos suelen medirse en tokens.

---

# ¿Cómo funciona un LLM?

Proceso simplificado:

1. El usuario envía un mensaje.
2. El mensaje se convierte en tokens.
3. El modelo analiza el contexto.
4. Calcula probabilidades para el siguiente token.
5. Selecciona un token.
6. Repite el proceso hasta completar la respuesta.

Ejemplo:

Entrada:

El cielo es de color

Probabilidades:

- azul 87%
- gris 5%
- rojo 3%
- verde 1%

El modelo selecciona el token con mayor probabilidad y continúa generando texto.

---

# Limitaciones de los LLMs

Un LLM no piensa como un humano.

Tampoco posee conciencia ni comprensión real.

Lo que realiza es una predicción estadística extremadamente avanzada basada en patrones aprendidos durante el entrenamiento.

Por esta razón pueden ocurrir:

- Alucinaciones.
- Respuestas incorrectas.
- Información desactualizada.
- Errores de razonamiento.

---

# ¿Qué es una API?

API significa Application Programming Interface.

Una API permite que dos sistemas intercambien información.

En el contexto de IA:

- Nuestra aplicación envía una solicitud HTTP.
- El proveedor ejecuta el modelo.
- El proveedor devuelve una respuesta.

---

# Flujo de una aplicación con IA

Usuario

↓

Frontend (React)

↓

Backend (Node.js)

↓

Proveedor de IA

↓

Modelo

↓

Respuesta

---

# ¿Por qué utilizar APIs?

Entrenar modelos propios es extremadamente costoso.

Utilizar una API permite acceder a modelos avanzados pagando únicamente por uso.

Ventajas:

- Menor costo.
- Implementación rápida.
- Actualizaciones automáticas.
- Acceso inmediato a modelos avanzados.

---

# Principales proveedores

OpenAI

Proveedor de la familia GPT.

Anthropic

Proveedor de Claude.

Google

Proveedor de Gemini.

Meta

Proveedor de Llama.

Alibaba

Proveedor de Qwen.

Mistral AI

Proveedor de modelos Mistral.

---

# ¿Qué es OpenRouter?

OpenRouter es una plataforma que unifica múltiples modelos bajo una misma API.

Permite utilizar:

- GPT
- Claude
- Gemini
- Qwen
- Llama
- Mistral

sin cambiar la implementación principal.

Ventajas:

- Una única API Key.
- Comparación de modelos.
- Fácil migración.
- Acceso a modelos comerciales y open source.

---

# Arquitectura típica de una aplicación con LLM

Frontend

↓

Backend

↓

Proveedor de IA

↓

Modelo

↓

Respuesta

El backend suele encargarse de:

- Proteger las API Keys.
- Validar datos.
- Gestionar autenticación.
- Procesar respuestas.
- Aplicar reglas de negocio.

---

# Conceptos que se estudiarán a continuación

- Roles
- Temperature
- Top-P
- Max Tokens
- Context Window
- Chat Completions
- OpenRouter
- Integración con Node.js
- Construcción de chatbots

# ¿Por qué no llamar LLMs directamente desde el frontend?

Aunque técnicamente es posible, no es recomendable en aplicaciones reales.

## Problema principal

Las API keys quedarían expuestas en el navegador.

Cualquier usuario podría extraerlas y usarlas sin control.

## Consecuencias

- consumo no autorizado de la API
- costos elevados
- falta de seguridad
- imposibilidad de control de acceso

## Arquitectura recomendada

Frontend → Backend → LLM API

El backend actúa como capa de seguridad y control.