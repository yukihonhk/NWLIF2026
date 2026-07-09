# Deployment Plan — NWLIF AI Assessment Dashboard

## Status: Ready for Validation

## Overview
Single-page React + TypeScript application for IS AI use case assessments.
Deployment target: Azure Static Web Apps.

## Architecture
- Frontend: React 18 + Vite + TypeScript + Tailwind CSS
- Charts: Chart.js + react-chartjs-2 (spider/radar)
- State: localStorage (no backend required)
- Hosting: Azure Static Web Apps (Free tier)

## Components
- HomePage: framework overview + recent assessments
- AssessmentForm: 3-step scoring form (details, benefits, evaluation)
- ResultsDashboard: radar chart + score cards + recommendation banner

## IS Framework Implementation
- Part A (Benefits): Reputation, People, Cost, Environmental Impact, Efficiency
- Part B (Evaluation): Ethical Alignment, Resource Return, Sustainability, Environmental Impact
- Recommendation tiers: Strongly Recommended / Conditionally / Review / Not Recommended

## Infrastructure
- Azure Static Web Apps (Free tier)
- Build output: dist/
- Build command: npm run build

## Deployment Steps
1. npm run build
2. azd up (or GitHub Actions to Azure Static Web Apps)
