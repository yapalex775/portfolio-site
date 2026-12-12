---
slug: kredo-learning-platform
title: Online learning platform & payments
company: Kredo IT Abroad
role: Development Leader
kind: professional
order: 2
tagline: Laravel and Vue.js learning platform on AWS serving 3,553 students and 336 teachers, with Stripe payments.
stack: [Laravel, Vue.js, MySQL, AWS, Stripe, Pusher, Laravel Sanctum]
highlights:
  - title: Payments
    layer: external
    points:
      - Stripe subscriptions and one-time lesson payments
      - Stripe webhook signature verification
      - Idempotent processing to prevent duplicate charges
      - Refunds and audit trails
  - title: Platform & security
    layer: service
    points:
      - Laravel Sanctum authentication with role-based access control
      - Admin dashboards
      - Real-time notifications with Pusher
      - Error reporting to Slack
  - title: Infrastructure
    layer: infra
    points:
      - Upgraded production from Ubuntu 20.04 to 24.04 LTS and PHP to 8.3 for security remediation, without disrupting the live platform
      - CI/CD pipelines and AWS infrastructure
achievements:
  - value: "3,553"
    label: students on the platform
  - value: "336"
    label: teachers on the platform
  - value: "Up to 4"
    label: engineers led as Development Leader
  - label: Idempotent Stripe webhook processing prevents duplicate charges
  - label: OS and PHP security upgrades shipped without disrupting the live platform
architecture:
  caption: Request flow on AWS (simplified)
  nodes:
    - { id: route53, label: Amazon Route 53, detail: DNS · nameservers, layer: infra, col: 0, row: 0 }
    - { id: cloudfront, label: Amazon CloudFront, detail: CDN · HTTPS, layer: infra, col: 1, row: 0 }
    - { id: s3, label: Amazon S3, detail: static hosting, layer: infra, col: 2, row: 0 }
    - { id: api, label: Laravel API, detail: PHP 8.3 · Sanctum, layer: service, col: 0, row: 1 }
    - { id: ec2, label: Amazon EC2, detail: Ubuntu 24.04, layer: infra, col: 1, row: 1 }
    - { id: web, label: Vue.js app, detail: runs in the browser, layer: client, col: 2, row: 1 }
    - { id: rds, label: Amazon RDS, detail: MySQL, layer: data, col: 0, row: 2 }
    - { id: stripe, label: Stripe, detail: payments, layer: external, col: 1, row: 2 }
    - { id: pusher, label: Pusher, detail: real-time, layer: external, col: 2, row: 2 }
  edges:
    - { from: route53, to: cloudfront, label: resolves the domain }
    - { from: cloudfront, to: s3, label: fetches static files }
    - { from: s3, to: web, label: serves the app }
    - { from: web, to: ec2, label: HTTPS API requests }
    - { from: ec2, to: api, label: hosts }
    - { from: api, to: rds, label: Eloquent ORM }
    - { from: api, to: stripe, label: payments · signed webhooks, bidirectional: true }
    - { from: api, to: pusher, label: events }
    - { from: pusher, to: web, label: real-time notifications }
---
As Development Leader at Kredo IT Abroad, I led a team of up to 4 engineers on an online learning platform built with Laravel, Vue.js and MySQL on AWS. It serves 3,553 students and 336 teachers.

Payments run on **Stripe**: subscriptions and one-time lesson payments, with webhook signature verification, idempotent processing to prevent duplicate charges, refunds and audit trails. Access is secured with **Laravel Sanctum** and role-based access control, and admins work from dedicated dashboards.

For security remediation, I upgraded production from Ubuntu 20.04 to 24.04 LTS and PHP to 8.3 without disrupting the live platform.
