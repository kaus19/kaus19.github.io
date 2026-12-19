---
title: Migrating 3 years of production data from MySQL to Elasticsearch
description: How we moved a fraud platform's reporting workload to Elasticsearch and made OLAP reports 2× faster.
date: 2026-12-19
tags: [data, elasticsearch, backend]
draft: true
---

<!-- Outline: fill in, then set draft: false -->

## Why MySQL stopped being enough

- Reporting/OLAP queries vs. the transactional workload
- What "slow" meant in numbers

## Designing the migration

- Index/mapping design, denormalization choices
- Backfill strategy for 3 years of data, plus keeping live writes in sync

## Cutover and validation

- Data parity checks, dual-read period, rollback plan

## Results

- 2× faster report generation; what else improved, and what got harder

## What I'd do differently
