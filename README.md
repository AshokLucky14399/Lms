# Next-Gen LMS + LLM Platform

## Project Overview
This represents the foundational codebase for a scalable, AI-powered Learning Management System.

## Folder Structure
```
/lms-platform
├── /backend                 # Golang Microservices
│   ├── /cmd                 # Application Entry Points
│   │   ├── /auth            # Auth Service
│   │   └── /ai-mentor       # AI Mentor Service
│   ├── /internal            # Private Application Logic
│   │   ├── /auth            # Auth Domain & handlers
│   │   └── /mentor          # LLM & RAG Logic
│   └── /pkg                 # Shared Libraries (DB, Logger)
│
├── /frontend                # React + Vite + Tailwind
│   ├── /src
│   │   ├── /components      # Reusable Components (AIChat, Icons)
│   │   ├── /pages           # Page Views (Dashboard)
│   │   └── /layouts         # Layout wrappers
│   └── tailwind.config.js   # Design System Config
│
├── /infrastructure          # AWS IaC
│   └── main.tf              # Terraform for VPC, EKS, RDS
│
└── /docs                    # Architecture & Specs
    ├── ARCHITECTURE.md      # System Design, Roadmap, Stack
    ├── API_SPECS.md         # REST/gRPC Specifications
    └── PROMPT_LIBRARY.md    # AI Prompts & Engineering
```

## Getting Started

### 1. Backend
```bash
cd backend
# go mod tidy (if network available)
go run cmd/auth/main.go
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

### 3. Infrastructure
```bash
cd infrastructure
terraform init
terraform plan
```
