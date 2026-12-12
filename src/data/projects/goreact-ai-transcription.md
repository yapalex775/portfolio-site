---
slug: goreact-ai-transcription
title: AI transcription pipeline
company: GoReact, now part of Echo360 (via CoDev Philippines)
kind: professional
order: 1
tagline: Asynchronous AI transcription for a video-based learning and assessment SaaS used by 800+ institutions.
stack: [Laravel, PHP 8, Laravel Horizon, AssemblyAI, PubNub, MySQL, Angular]
highlights:
  - title: Backend & queues
    layer: service
    points:
      - Laravel background jobs, managed by Horizon, send transcription requests to AssemblyAI
      - Authenticated webhooks receive transcription results
      - Transcript-processing workflows behind the platform's AI features
  - title: Integrations & real-time
    layer: external
    points:
      - Third-party API integration with AssemblyAI
      - Real-time notifications delivered through PubNub
achievements:
  - value: "800+"
    label: institutions use the platform
  - label: Transcription work runs in background jobs managed by Laravel Horizon
  - label: Transcription results delivered through authenticated webhooks
architecture:
  caption: High-level transcription flow (simplified)
  nodes:
    - { id: client, label: Web client, detail: Angular, layer: client, col: 1, row: 0 }
    - { id: pubnub, label: PubNub, detail: real-time, layer: external, col: 2, row: 0 }
    - { id: api, label: Laravel API, layer: service, col: 1, row: 1 }
    - { id: mysql, label: MySQL, layer: data, col: 0, row: 2 }
    - { id: workers, label: Queue workers, detail: Laravel Horizon, layer: service, col: 1, row: 2 }
    - { id: assemblyai, label: AssemblyAI, detail: transcription, layer: external, col: 2, row: 2 }
  edges:
    - { from: client, to: api, label: HTTPS }
    - { from: api, to: workers, label: dispatch jobs }
    - { from: workers, to: assemblyai, label: transcription request }
    - { from: assemblyai, to: api, label: authenticated webhook }
    - { from: workers, to: mysql, label: transcripts }
    - { from: api, to: pubnub, label: publish }
    - { from: pubnub, to: client, label: real-time notifications }
---
GoReact, now part of Echo360, is a video-based learning and assessment SaaS platform used by 800+ institutions. Through CoDev Philippines, I build and maintain Laravel services and APIs for its backend.

For the platform's AI features I integrated **AssemblyAI** transcription. Background jobs managed by **Laravel Horizon** send the API requests, results come back through authenticated webhooks, and transcript-processing workflows feed the AI features. Users are notified in real time through **PubNub**.
