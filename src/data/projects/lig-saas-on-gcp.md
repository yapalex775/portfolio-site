---
slug: lig-saas-on-gcp
title: SaaS architecture on Google Cloud
company: LIG Philippines (now Cody Web Development Inc.)
role: Server Side Engineer · Team lead
period: Jun 2019 – Jan 2020
kind: professional
order: 4
tagline: Planned and architected a Laravel SaaS application and its Google Cloud hosting while leading a cross-border team of four developers.
stack: [Laravel, PHP, MySQL, Blade, jQuery, Google App Engine, Cloud SQL]
highlights:
  - title: Architecture & hosting
    layer: infra
    points:
      - Planned the application and its hosting infrastructure on Google Cloud Platform
      - Ran the Laravel app on App Engine, with its MySQL database on Cloud SQL
      - Managed the DNS records that pointed the custom domain at App Engine
      - Learned GCP on the job after the CEO chose it as the platform, coming from an AWS background
  - title: Application
    layer: service
    points:
      - Laravel application with server-rendered Blade views and jQuery for interactivity
      - Wrote backend code hands-on alongside leading the team
  - title: Team leadership
    layer: client
    points:
      - Led a cross-border team of four developers, two in the Philippines and two in Vietnam
      - Provided technical direction and coordinated development and delivery
achievements:
  - value: "4"
    label: developers led across the Philippines and Vietnam
  - label: Designed the application and its cloud hosting end to end
  - label: Adopted Google Cloud on the job and architected for it, coming from AWS
architecture:
  caption: Request flow on Google Cloud (simplified)
  nodes:
    - { id: dns, label: DNS, detail: custom domain, layer: infra, col: 0, row: 0 }
    - { id: appengine, label: Google App Engine, detail: managed PHP runtime, layer: infra, col: 1, row: 0 }
    - { id: laravel, label: Laravel app, detail: PHP · Blade templates, layer: service, col: 2, row: 0 }
    - { id: browser, label: Browser, detail: HTML · jQuery, layer: client, col: 1, row: 1 }
    - { id: cloudsql, label: Cloud SQL, detail: MySQL, layer: data, col: 2, row: 1 }
  edges:
    - { from: dns, to: appengine, label: points the domain at the app }
    - { from: browser, to: appengine, label: HTTPS requests }
    - { from: appengine, to: laravel, label: routes requests to the app }
    - { from: laravel, to: cloudsql, label: Eloquent ORM }
    - { from: laravel, to: browser, label: HTML rendered from Blade views }
---
At LIG Philippines (now Cody Web Development Inc.), I planned and architected a Laravel-based SaaS application and its hosting infrastructure while writing backend code hands-on and leading a cross-border team of four developers: two in the Philippines and two in Vietnam.

The CEO chose **Google Cloud Platform**, so I learned it on the job, coming from an AWS background. I designed the hosting around managed services: the Laravel app ran on **App Engine** with its MySQL database on **Cloud SQL**, and I managed the DNS records that pointed the custom domain at it, so the team could focus on building features rather than maintaining servers.

The frontend was server-rendered with **Blade** templates and **jQuery**, keeping the whole application in one Laravel codebase. As team lead, I provided technical direction and coordinated development and delivery across both countries.
