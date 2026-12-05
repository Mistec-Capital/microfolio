---
title: 'Theia - Cámara de Fútbol con IA'
date: '2026-10-01'
location: 'Posadas, Misiones, Argentina'
coordinates: [-27.3671, -55.8961]
description: 'Cámara de fútbol con IA: sobre una panorámica de toda la cancha genera una cámara virtual que sigue la jugada, con un detector de pelota propio. Produce resúmenes, clips verticales e informes para el entrenador.'
type: 'ia'
tags: ['visión por computadora', 'deportes', 'fútbol', 'detección de objetos', 'rf-detr', 'python', 'gpu', 'video']
authors:
  - name: 'MisTec'
    role: 'Investigación y desarrollo'
status: 'en desarrollo'
featured: false
---

## Descripción

Theia es una cámara de fútbol con inteligencia artificial pensada para clubes. La idea es filmar el partido completo con dos cámaras fijas, unirlas en una panorámica de toda la cancha y, a partir de ahí, generar automáticamente una toma de "cámara virtual" que sigue la jugada como lo haría un camarógrafo, sin operador.

El proyecto está en su primera etapa. El núcleo ya funciona de punta a punta sobre video panorámico: detecta la pelota, reconstruye su recorrido y produce una toma creíble, junto con material listo para compartir. Lo próximo es el stitching propio de las dos cámaras y probarlo con partidos filmados en canchas reales.

## Cómo funciona

1. **Detección de la pelota** con un modelo propio entrenado sobre RF-DETR (licencia Apache), exportado a ONNX/TensorRT para correr en GPU.
2. **Verificador de candidatos** que descarta falsos positivos típicos (botines, medias, cabezas).
3. **Camino de la pelota**: a partir de los candidatos de cada cuadro se calcula el recorrido más probable, rellenando los huecos cortos y descartando saltos imposibles.
4. **Director de cámara virtual**: sigue la pelota y la jugada, se adelanta a la acción, suaviza el movimiento y limita velocidad y aceleración para que la toma se vea natural.
5. **Calibración de la cancha** a partir de las líneas pintadas, de forma automática o con una página guiada de pocos clics, para trabajar en metros reales de cancha.

## Lo que genera

- **Video con cámara virtual** en 16:9, con minimapa y marcador sobreimpresos
- **Clips verticales 9:16** para redes, con un plano más cerrado sobre la pelota
- **Resumen automático** con los momentos destacados (llegadas al arco, pelotas paradas y goles)
- **Repeticiones en cámara lenta** de los goles
- **Informe para el entrenador**: tiempo de la pelota en cada tercio, llegadas al área por lado y mapa de calor
- **Página para marcar goles** cuadro a cuadro y armar el resumen a partir de ellos

## Detalles Técnicos

- **Python** con CLI propia (`theia`) y experimentos reproducibles
- **RF-DETR** para el detector propio; entrenamiento en GPU remota (Kaggle, RunPod)
- **TensorRT fp16** y lote dinámico para el barrido de partidos completos en GPU
- Procesamiento de un video cualquiera con un comando: calibración, barrido, camino, resumen, vertical e informe
- Superresolución opcional para los planos cerrados
- Evaluación sistemática contra un dataset público anotado (SoccerTrack v2), con partidos reservados solo para test
- Código propio o de licencias permisivas, para que el producto se pueda cerrar

## Diferenciales

- Modelo de detección propio, sin depender de motores con licencias restrictivas
- Toma de transmisión sin camarógrafo, a partir de cámaras fijas
- Material listo para compartir (resúmenes y verticales) además del partido completo
- Datos para el cuerpo técnico a partir del mismo video
- Desarrollo guiado por métricas: cada cambio se mide antes de adoptarlo
