---
title: 'MiVoz - Speaking Skills Assessment and Practice'
description: 'Free web app that analyzes a short voice recording and returns an assessment of how your communication sounds (confidence, conviction, energy, clarity, fluency and expressiveness) with concrete tips, plus a practice path, a question simulator and analysis of long presentations.'
location: 'Posadas, Misiones, Argentina'
tags: ['ai', 'voice analysis', 'speech-to-text', 'whisper', 'communication', 'sveltekit', 'python', 'pwa', 'llm']
authors:
  - name: 'MisTec'
    role: 'Product, AI and full stack development'
---

## Description

MiVoz is a web tool for practicing how you speak. The user records about 30 seconds from their phone or computer and instantly receives an assessment of their spoken communication, with scores from 0 to 10 across six dimensions (confidence, conviction, energy, clarity, fluency and expressiveness), the concrete observations that explain them and up to three tips, in Rioplatense Spanish.

The product is explicit about what it measures: it describes how the communication sounds, not how the person feels. It is not emotion detection or a psychological diagnosis. Scores are calibrated with percentiles from real recordings and validated against a panel of human raters; the less reliable dimensions are shown as levels in words and marked as beta.

## Features

### 30-second Assessment

- Recording from the browser or uploading an audio or video file
- Scores and levels per dimension, with filler words highlighted in the transcript and hesitation pauses detected
- Noisy-audio warning that lowers the confidence of the result instead of penalizing the person
- Summary and full report, on screen and as PDF

### Long Mode: Pitches, Presentations and Oral Exams

For recordings of up to 45 minutes with one or more speakers: it separates who speaks when, scores each segment, shows progression and fatigue (beginning versus end) and marks specific moments on a timeline that jumps to the audio.

### Practice

- **Exercise path** based on the chosen goal and days per week, with streaks, progress and reminders by email or push notification
- **Question simulator**: questions and follow-ups based on the role, optionally read aloud, with feedback for each answer
- **Script coach**: suggests cuts and more concrete phrasing to hit the target time
- **Teleprompter rehearsal**: speech recognition runs in the browser and nothing leaves the device
- **Event**: upload the real recording of a presentation and compare it with the rehearsals
- **Classes**: a teacher follows their students' progress

## Technical Details

- **Analysis service in Python (FastAPI)**: acoustic features with Praat/parselmouth and librosa (pitch, intensity, pauses, jitter/shimmer), plus text features (filler words, evasive phrases, rising endings)
- **Transcription with Whisper large-v3** (whisper.cpp), on serverless or local GPU
- **Own model** (fine-tuned XLS-R) for the experimental judgments, replacing models with non-commercial licenses
- **Speaker separation** with ECAPA voiceprints for long mode
- **LLM-narrated report** based on measured numbers and facts, not on assumptions
- **Web app in SvelteKit + Bun** with Postgres, MikroORM and a job queue; PWA with push notifications
- Deployment with Docker Compose on our own server
- Explicit consent: storing the audio for training is optional and, without that permission, the audio is deleted after a set period

## Key Strengths

- Immediate, free assessment from a short recording
- Methodological honesty: what matches human judgment is given more weight
- Designed for Rioplatense Spanish, including its filler words
- From measurement to practice: exercises, simulator and tracking over time
- Privacy: transcription with our own Whisper (no third-party transcription APIs) and rehearsal processed on the device itself
