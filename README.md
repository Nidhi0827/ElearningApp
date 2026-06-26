# eLearning CI/CD Project — Azure DevOps

## Project Overview
A fully automated CI/CD pipeline for an eLearning web application
built with HTML, CSS, JavaScript and Node.js.

## Live Demo
https://elearning-nidhi-hbgdhpcsasfcfreq.centralindia-01.azurewebsites.net

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Server:** Node.js
- **Source Control:** Azure Repos (Git)
- **CI/CD:** Azure DevOps Pipelines (YAML)
- **Hosting:** Azure App Service (PaaS) — Central India

## Pipeline Flow
1. Developer pushes code to main branch
2. Build Pipeline auto-triggers (CI)
3. Azure spins up Ubuntu VM
4. Installs Node.js, copies files, creates artifact
5. Deploy Pipeline auto-triggers on successful build (CD)
6. Artifact deployed to Azure App Service
7. App is live — zero manual steps

## Pipeline Stages
| Stage | What it does |
|-------|-------------|
| Build | Install Node, copy files, publish artifact |
| Deploy | Push artifact to Azure App Service via zipDeploy |

## Key Concepts Implemented
- Automated build triggers on every git commit
- Two-stage YAML pipeline (Build + Deploy)
- Artifact-based deployment
- Azure App Service PaaS hosting
- Service Principal authentication via Service Connection
- Zero-downtime deployment
