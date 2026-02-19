# System Architecture

## Overview
This platform is designed as a Microservices-based, Event-Driven Architecture (EDA) leveraging robust AWS infrastructure, Golang backend services, and a React frontend.

## Architecture Diagram (Logical)

```mermaid
graph TD
    User([User]) -->|HTTPS/WSS| CDN[CloudFront CDN]
    CDN -->|Static Assets| S3[Storage: S3]
    CDN -->|API Req| ALB[Application Load Balancer]
    
    subgraph "VPC (AWS)"
        ALB -->|Route| APIGw[API Gateway / Ingress]
        
        subgraph "Service Layer (EKS Cluster)"
            Auth[Auth Service (Go)]
            UserSvc[User Service (Go)]
            Course[Course Service (Go)]
            AIMentor[AI Mentor Service (Go)]
            Collab[Collaboration Service (Go)]
        end
        
        subgraph "Data Layer"
            Postgres[(RDS Postgres)]
            Redis[(ElastiCache Redis)]
            VectorDB[(Pinecone/Milvus)]
        end
        
        subgraph "Async Messaging"
            Kafka[Apache Kafka / MSK]
        end
    end
    
    Auth --> Postgres
    Course --> Postgres
    AIMentor --> VectorDB
    AIMentor --> LLM[External LLM APIs]
    
    Auth -.->|Publish events| Kafka
    UserSvc -.->|Consume events| Kafka
```

## Tech Stack

| Component | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend** | React (TS), Zustand, Tailwind | Type safety, complex state management, rapid UI dev. |
| **Backend** | Golang (Gin/Fiber), gRPC | High concurrency, strict typing, fast execution. |
| **Database** | PostgreSQL, Redis, Weaviate | Relational data, caching/real-time, vector search for AI. |
| **Messaging** | Kafka / SQS | High-throughput event streaming for decoupled services. |
| **Infrastructure** | AWS EKS, Terraform | scalable container orchestration, infrastructure as code. |
| **AI/ML** | OpenAI API, LangChain (Go port) | Advanced LLM capabilities, chain management. |
| **CI/CD** | GitHub Actions, ArgoCD | GitOps workflow for Kubernetes deployments. |

## Deployment Roadmap

### Phase 1: MVP (Months 1-2)
- [x] Basic Auth Service (JWT)
- [x] Course Management (CRUD)
- [x] Simple AI Chat Interface
- [x] Initial React Dashboard

### Phase 2: Core Platform (Months 3-5)
- [ ] Adaptive Learning Paths
- [ ] Real-time Collaboration (WebSockets)
- [ ] Skill Graph Implementation
- [ ] Advanced User Analytics

### Phase 3: Advanced AI & Scale (Months 6-8)
- [ ] Emotion AI Integration
- [ ] RAG Pipeline for Course Content
- [ ] Blockchain Certificate Issuance
- [ ] Global CDN Optimization

## Development Guide
1. **Prerequisites**: Go 1.21+, Node.js 18+, Docker, Terraform.
2. **Setup**:
   - `cd backend && go mod tidy`
   - `cd frontend && npm install`
   - `docker-compose up -d` (for local DB/Redis)
3. **Running**:
   - Backend: `go run ./services/auth/cmd/main.go`
   - Frontend: `npm run dev`

