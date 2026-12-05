---
title: 'MiVoz - Diagnóstico y Práctica de Comunicación Oral'
date: '2026-09-01'
location: 'Posadas, Misiones, Argentina'
coordinates: [-27.3671, -55.8961]
description: 'Web gratuita que analiza una grabación corta de voz y devuelve un diagnóstico de cómo suena tu comunicación (seguridad, convicción, energía, claridad, soltura y expresividad) con consejos concretos, más un camino de práctica, simulador de preguntas y análisis de presentaciones largas.'
type: 'ia'
tags: ['ia', 'análisis de voz', 'speech-to-text', 'whisper', 'comunicación', 'sveltekit', 'python', 'pwa', 'llm']
authors:
  - name: 'MisTec'
    role: 'Producto, IA y desarrollo full stack'
status: 'activo'
featured: false
---

## Descripción

MiVoz es una herramienta web para practicar cómo hablás. La persona graba unos 30 segundos desde el celular o la computadora y recibe al instante un diagnóstico de su comunicación oral con puntajes de 0 a 10 en seis dimensiones (seguridad, convicción, energía, claridad, soltura y expresividad), las observaciones concretas que los explican y hasta tres consejos, en español rioplatense.

El producto es explícito en lo que mide: describe cómo suena la comunicación, no cómo se siente la persona. No es detección de emociones ni un diagnóstico psicológico. Los puntajes están calibrados con percentiles de grabaciones reales y validados contra un panel de evaluadores humanos; las dimensiones menos confiables se muestran como niveles en palabras y en beta.

## Funcionalidades

### Diagnóstico de 30 segundos

- Grabación desde el navegador o subida de un audio o video
- Puntajes y niveles por dimensión, con muletillas resaltadas en la transcripción y pausas de duda detectadas
- Aviso de audio ruidoso que baja la confianza del resultado en lugar de castigar a la persona
- Informe resumido y completo, en pantalla y en PDF

### Modo largo: pitches, presentaciones y exámenes orales

Para grabaciones de hasta 45 minutos con uno o varios hablantes: separa quién habla cuándo, puntúa cada tramo, muestra la evolución y la fatiga (inicio contra final) y marca momentos puntuales en una línea de tiempo que salta al audio.

### Práctica

- **Camino de ejercicios** según el objetivo y los días por semana elegidos, con rachas, progreso y recordatorios por mail o notificación push
- **Simulador de preguntas**: preguntas y repreguntas según el rol, opcionalmente leídas en voz alta, con devolución por respuesta
- **Coach de guion**: sugiere recortes y frases más concretas para llegar al tiempo objetivo
- **Ensayo con teleprompter**: el reconocimiento de voz corre en el navegador y nada sale del dispositivo
- **Evento**: subir la grabación real de una presentación y compararla con los ensayos
- **Clases**: un docente sigue la evolución de sus alumnos

## Detalles Técnicos

- **Servicio de análisis en Python (FastAPI)**: rasgos acústicos con Praat/parselmouth y librosa (tono, intensidad, pausas, jitter/shimmer), más rasgos del texto (muletillas, frases evasivas, cierres ascendentes)
- **Transcripción con Whisper large-v3** (whisper.cpp), en GPU serverless o local
- **Modelo propio** (XLS-R ajustado) para los juicios experimentales, en reemplazo de modelos con licencias no comerciales
- **Separación de hablantes** con huellas de voz ECAPA para el modo largo
- **Informe narrado con LLM** a partir de números y hechos medidos, no de suposiciones
- **Web en SvelteKit + Bun** con Postgres, MikroORM y cola de trabajos; PWA con avisos push
- Despliegue con Docker Compose en servidor propio
- Consentimiento explícito: guardar el audio para entrenamiento es opcional y, sin ese permiso, el audio se borra pasado un plazo

## Diferenciales

- Diagnóstico inmediato y gratuito a partir de una grabación corta
- Honestidad metodológica: se muestra con más peso lo que coincide con el juicio humano
- Pensado para el español rioplatense, incluidas sus muletillas
- De la medición a la práctica: ejercicios, simulador y seguimiento en el tiempo
- Privacidad: transcripción con un Whisper propio (sin APIs de transcripción de terceros) y ensayo procesado en el propio dispositivo
