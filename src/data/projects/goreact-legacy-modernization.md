---
slug: goreact-legacy-modernization
title: Legacy modernization
company: GoReact, now part of Echo360 (via CoDev Philippines)
kind: professional
order: 3
tagline: Migrating a live production codebase from CodeIgniter and AngularJS to Laravel and Angular.
stack: [PHP, CodeIgniter, Laravel, AngularJS, Angular, PHPUnit]
highlights:
  - title: Backend migration
    layer: service
    points:
      - CodeIgniter to Laravel migration of a live production codebase
      - Production debugging
  - title: Frontend migration
    layer: client
    points:
      - AngularJS to Angular migration
  - title: Quality
    layer: infra
    points:
      - Automated tests with PHPUnit
      - Code review
achievements:
  - label: CodeIgniter → Laravel migration of a live production codebase
  - label: AngularJS → Angular frontend migration
  - label: Automated tests with PHPUnit
architecture:
  caption: Legacy stack (left) and target stack (right), simplified
  nodes:
    - { id: angularjs, label: AngularJS UI, detail: legacy frontend, layer: legacy, col: 0, row: 0 }
    - { id: angular, label: Angular UI, detail: target frontend, layer: client, col: 2, row: 0 }
    - { id: codeigniter, label: CodeIgniter app, detail: legacy backend, layer: legacy, col: 0, row: 1 }
    - { id: laravel, label: Laravel, detail: target backend, layer: service, col: 2, row: 1 }
    - { id: tests, label: Automated tests, detail: PHPUnit, layer: infra, col: 2, row: 2 }
  edges:
    - { from: angularjs, to: angular, label: migrated to }
    - { from: codeigniter, to: laravel, label: migrated to }
    - { from: angularjs, to: codeigniter, label: HTTP }
    - { from: angular, to: laravel, label: HTTP }
    - { from: tests, to: laravel, label: covers }
---
GoReact's production codebase was originally built on CodeIgniter and AngularJS. I worked on migrating it to **Laravel** and **Angular** while it stayed live in production, supported by PHPUnit automated tests, production debugging and code review.
