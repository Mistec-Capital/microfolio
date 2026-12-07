---
title: 'Theia - AI Football Camera'
description: 'AI football camera: from a panoramic view of the whole pitch it generates a virtual camera that follows the play, using an in-house ball detector. It produces highlights, vertical clips and reports for the coach.'
location: 'Posadas, Misiones, Argentina'
tags: ['computer vision', 'sports', 'football', 'object detection', 'rf-detr', 'python', 'gpu', 'video']
authors:
  - name: 'MisTec'
    role: 'Research and development'
---

## Description

Theia is an AI-powered football camera designed for clubs. The idea is to film the full match with two fixed cameras, stitch them into a panorama of the whole pitch and, from there, automatically generate a "virtual camera" shot that follows the play the way a camera operator would, with no one behind the camera.

The project is in its first stage. The core already works end to end on panoramic video: it detects the ball, reconstructs its path and produces a convincing shot, along with material ready to share. Next up is in-house stitching of the two cameras and testing it with matches filmed on real pitches.

## How it works

1. **Ball detection** with an in-house model trained on RF-DETR (Apache license), exported to ONNX/TensorRT to run on GPU.
2. **Candidate verifier** that discards typical false positives (boots, socks, heads).
3. **Ball path**: from each frame's candidates, the most likely trajectory is computed, filling short gaps and discarding impossible jumps.
4. **Virtual camera director**: follows the ball and the play, anticipates the action, smooths the movement and limits speed and acceleration so the shot looks natural.
5. **Pitch calibration** from the painted lines, either automatically or through a guided page with a few clicks, to work in real pitch meters.

## What it produces

- **Virtual camera video** in 16:9, with an overlaid minimap and scoreboard
- **Vertical 9:16 clips** for social media, with a tighter shot on the ball
- **Automatic highlights** with the key moments (attacks on goal, set pieces and goals)
- **Slow-motion replays** of the goals
- **Report for the coach**: ball time in each third, entries into the box by side and a heat map
- **Page for marking goals** frame by frame and building the highlights from them

## Technical Details

- **Python** with its own CLI (`theia`) and reproducible experiments
- **RF-DETR** for the in-house detector; training on remote GPUs (Kaggle, RunPod)
- **TensorRT fp16** and dynamic batching to sweep full matches on GPU
- Any video processed with a single command: calibration, sweep, path, highlights, vertical and report
- Optional super-resolution for close-up shots
- Systematic evaluation against a public annotated dataset (SoccerTrack v2), with matches held out for testing only
- In-house code or permissively licensed code, so the product can be closed-source

## Differentiators

- In-house detection model, without relying on engines with restrictive licenses
- Broadcast-style footage without a camera operator, from fixed cameras
- Ready-to-share material (highlights and vertical clips) in addition to the full match
- Data for the coaching staff from the same video
- Metrics-driven development: every change is measured before it is adopted
