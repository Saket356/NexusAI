<div align="center">

<img src="./frontend/public/nexus-favicon.svg" width="100" alt="NexusAI Logo" />

# NexusAI

### Multi-Agent AI Platform

**One intelligent workspace. Eight specialized AI agents.**

Chat · Code · Search · Generate · Analyze

<br/>

[![Live Demo](https://img.shields.io/badge/Live_Demo-Explore_NexusAI-7C3AED?style=for-the-badge&logo=googlechrome&logoColor=white)](https://dqs8pk8pxr2zr.cloudfront.net/)
[![GitHub](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Saket356/NexusAI)
[![Deployment](https://img.shields.io/github/actions/workflow/status/Saket356/NexusAI/deploy.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Deployment)](https://github.com/Saket356/NexusAI/actions)

<br/>

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-334155?style=flat-square&logo=langgraph&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonwebservices&logoColor=FF9900)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

<br/>

![GitHub last commit](https://img.shields.io/github/last-commit/Saket356/NexusAI?style=flat-square&color=8B5CF6)
![GitHub repo size](https://img.shields.io/github/repo-size/Saket356/NexusAI?style=flat-square&color=3B82F6)
![GitHub stars](https://img.shields.io/github/stars/Saket356/NexusAI?style=flat-square&color=F59E0B)
![GitHub forks](https://img.shields.io/github/forks/Saket356/NexusAI?style=flat-square&color=10B981)

<br/>

[Overview](#overview) •
[Features](#features) •
[Architecture](#system-architecture) •
[LangGraph](#langgraph-orchestration) •
[RAG](#retrieval-augmented-generation) •
[Deployment](#cloud-deployment) •
[Installation](#getting-started)

</div>

---

## Overview

**NexusAI** is a full-stack, cloud-deployed multi-agent AI platform that brings intelligent conversations, software development assistance, web research, document generation and multimodal analysis into a unified workspace.

The platform uses **LangGraph** to orchestrate eight specialized AI agents, dynamically selecting an execution path based on user intent, uploaded files and explicit agent selection.

Its backend follows a microservices architecture with independent services for authentication, conversation management, AI execution and billing, connected through a centralized API gateway.

NexusAI integrates retrieval-augmented generation, Redis-backed conversational memory, multiple LLM providers, subscription-based access and automated AWS deployments.

<br/>

<div align="center">

| AI Agents | LLM Providers | Backend Services | Docker Images |
|:---:|:---:|:---:|:---:|
| **8** | **3** | **5** | **5** |

| Subscription Plans | Memory Window | RAG Chunk Size | Retrieved Chunks |
|:---:|:---:|:---:|:---:|
| **3** | **20 Messages** | **1,000 Characters** | **Top 4** |

</div>

<br/>

> [!TIP]
> Explore the deployed application at **[NexusAI Live](https://dqs8pk8pxr2zr.cloudfront.net/)**.

---

## Features

<table>
<tr>
<td width="50%" valign="top">

### 🧠 Multi-Agent Intelligence

- Eight specialized AI agents
- Intelligent automatic routing
- Manual agent selection
- Multi-provider LLM integration
- Context-aware conversations
- Conditional graph execution

</td>
<td width="50%" valign="top">

### 📚 Document Intelligence

- PDF generation
- PowerPoint generation
- PDF question answering
- Vector similarity search
- Semantic document retrieval
- Downloadable generated files

</td>
</tr>

<tr>
<td width="50%" valign="top">

### 🎨 Multimodal AI

- Text-to-image generation
- Uploaded image analysis
- Visual question answering
- Interactive image previews
- File-based agent routing
- Image download support

</td>
<td width="50%" valign="top">

### 💻 Developer Experience

- AI-assisted code generation
- Code explanation and debugging
- Syntax-highlighted code blocks
- Markdown rendering
- One-click message copying
- Web-assisted research

</td>
</tr>

<tr>
<td width="50%" valign="top">

### 🔐 Authentication & Billing

- Firebase authentication
- HTTP-only session cookies
- Protected API routes
- Redis-backed sessions
- Razorpay integration
- Credit-based usage management

</td>
<td width="50%" valign="top">

### ✨ User Experience

- Responsive conversational interface
- Light and dark themes
- Persistent conversation history
- Voice input
- File attachments
- Subscription management

</td>
</tr>
</table>

---

## AI Agents

NexusAI integrates eight specialized agents behind a unified conversational interface.

Each agent handles a dedicated task and can be invoked through automatic routing, explicit selection or file uploads.

| Agent | Capability | Example Prompt |
|---|---|---|
| 💬 **Chat** | Contextual conversations | Explain how distributed caching works. |
| 💻 **Coding** | Code generation and debugging | Implement an LRU cache in C++. |
| 🌐 **Search** | Web information retrieval | Find the official NASA website. |
| 📄 **PDF Generator** | Structured document generation | Generate a PDF on electric vehicles. |
| 📊 **PPT Generator** | Presentation generation | Create a presentation on renewable energy. |
| 🎨 **Vision** | Text-to-image generation | Generate a futuristic smart city. |
| 📚 **PDF RAG** | Document-based question answering | Summarize the methodology in this research paper. |
| 🖼️ **Image Analyzer** | Visual understanding | Explain the circuit shown in this image. |

### Automatic Agent Selection

The Auto mode determines the appropriate agent without requiring users to manually switch tools.

The routing priority is as follows.

1. Detect uploaded files and identify their MIME types.
2. Route PDF uploads to the PDF RAG agent.
3. Route image uploads to the Image Analyzer agent.
4. Respect a manually selected agent.
5. Classify the user's prompt when Auto mode is active.
6. Fall back to the Chat agent for unrecognized routes.

---

## System Architecture

NexusAI follows a microservices architecture with a centralized API gateway.

The frontend communicates with the gateway, which validates protected requests and forwards them to the appropriate backend service.

```mermaid
flowchart TD

    UI["React Frontend"]
    GW["API Gateway"]

    UI --> GW

    subgraph Services["Backend Microservices"]
        AUTH["Auth Service"]
        CHAT["Chat Service"]
        AGENT["Agent Service"]
        BILL["Billing Service"]
    end

    GW --> AUTH
    GW --> CHAT
    GW --> AGENT
    GW --> BILL

    AUTH --> FB["Firebase Authentication"]
    AUTH --> DB[("MongoDB")]
    CHAT --> DB
    BILL --> DB

    GW --> REDIS[("Redis")]
    AGENT --> REDIS

    BILL --> RP["Razorpay"]

    AGENT --> LG["LangGraph"]

    LG --> LLM["LLM Providers"]
    LG --> QD[("Qdrant")]
    LG --> S3["Amazon S3"]
    LG --> TOOLS["External AI Tools"]

    classDef frontend fill:#7c3aed,stroke:#a78bfa,color:#ffffff
    classDef gateway fill:#2563eb,stroke:#60a5fa,color:#ffffff
    classDef service fill:#0f766e,stroke:#2dd4bf,color:#ffffff
    classDef database fill:#b45309,stroke:#fbbf24,color:#ffffff
    classDef ai fill:#9333ea,stroke:#c084fc,color:#ffffff
    classDef external fill:#475569,stroke:#94a3b8,color:#ffffff

    class UI frontend
    class GW gateway
    class AUTH,CHAT,AGENT,BILL service
    class DB,REDIS,QD database
    class LG,LLM ai
    class FB,RP,S3,TOOLS external
```

### Microservice Responsibilities

| Service | Local Port | Responsibilities |
|---|:---:|---|
| [API Gateway](backend/gateway) | `8000` | Request routing, authentication middleware, CORS and proxying |
| [Auth Service](backend/services/auth) | `8001` | User authentication, session management and credit operations |
| [Chat Service](backend/services/chat) | `8002` | Conversation creation, message storage and history retrieval |
| [Agent Service](backend/services/agent) | `8003` | AI orchestration, inference, RAG and file generation |
| [Billing Service](backend/services/billing) | `8004` | Subscription management and Razorpay payment processing |

### Architectural Decisions

| Decision | Engineering Rationale |
|---|---|
| Centralized API Gateway | Provides a single entry point for frontend requests and authentication checks. |
| Independent Microservices | Separates authentication, conversation storage, AI execution and billing responsibilities. |
| Redis Memory | Reduces repeated database reads for recent conversation context. |
| LangGraph Orchestration | Makes agent routing and execution paths explicit and extensible. |
| Qdrant Vector Database | Enables semantic retrieval from uploaded documents. |
| Amazon S3 | Provides object storage for generated documents and images. |
| Docker Containers | Packages backend services with their runtime dependencies. |
| GitHub Actions | Automates application builds and cloud deployments. |

---

## LangGraph Orchestration

LangGraph forms the central orchestration layer of NexusAI.

The application uses a `StateGraph` containing a centralized router node, eight specialized agent nodes, conditional edges and shared execution state.

### Agent Execution Graph

```mermaid
flowchart LR

    START([START]) --> ROUTER{"Router Agent"}

    ROUTER -->|chat| CHAT["Chat Agent"]
    ROUTER -->|coding| CODE["Coding Agent"]
    ROUTER -->|search| SEARCH["Search Agent"]
    ROUTER -->|pdf| PDF["PDF Generator"]
    ROUTER -->|ppt| PPT["PPT Generator"]
    ROUTER -->|vision| VISION["Vision Agent"]
    ROUTER -->|pdfRag| RAG["PDF RAG Agent"]
    ROUTER -->|imageAnalyzer| IMAGE["Image Analyzer"]

    SEARCH --> CHAT

    CHAT --> FINISH([END])
    CODE --> FINISH
    PDF --> FINISH
    PPT --> FINISH
    VISION --> FINISH
    RAG --> FINISH
    IMAGE --> FINISH

    classDef terminal fill:#059669,stroke:#34d399,color:#ffffff
    classDef router fill:#7c3aed,stroke:#c4b5fd,color:#ffffff
    classDef general fill:#2563eb,stroke:#93c5fd,color:#ffffff
    classDef document fill:#0f766e,stroke:#5eead4,color:#ffffff
    classDef multimodal fill:#be185d,stroke:#f9a8d4,color:#ffffff
    classDef retrieval fill:#b45309,stroke:#fcd34d,color:#ffffff

    class START,FINISH terminal
    class ROUTER router
    class CHAT,CODE general
    class PDF,PPT document
    class VISION,IMAGE multimodal
    class SEARCH,RAG retrieval
```

### Graph Components

| Component | Implementation |
|---|---|
| Graph type | `StateGraph` |
| State definition | `Annotation.Root()` |
| Specialized agents | 8 |
| Router nodes | 1 |
| Entry point | `__start__` |
| Exit point | `__end__` |
| Routing mechanism | `addConditionalEdges()` |
| Sequential execution | `search → chat` |
| Graph compilation | `workflow.compile()` |
| Graph execution | `graph.invoke()` |

### Shared Agent State

All agent nodes communicate through a shared state schema.

```javascript
export const agentState = Annotation.Root({
  prompt: Annotation(),
  conversationId: Annotation(),
  history: Annotation(),
  agent: Annotation(),
  aiResponse: Annotation(),
  searchResults: Annotation(),
  images: Annotation(),
  artifacts: Annotation(),
  userId: Annotation(),
  file: Annotation()
})
```

| State Property | Purpose |
|---|---|
| `prompt` | Current user request |
| `conversationId` | Unique conversation identifier |
| `history` | Previous conversational context |
| `agent` | Selected or inferred agent |
| `aiResponse` | Generated AI response |
| `searchResults` | Retrieved web information |
| `images` | Generated or retrieved image references |
| `artifacts` | Generated document and file metadata |
| `userId` | Authenticated user identifier |
| `file` | Uploaded file information |

### Multi-Step Agent Execution

The Search agent demonstrates sequential graph execution.

When a user submits a web search request, the Search agent retrieves information through Tavily and updates the shared graph state. The Chat agent then uses the retrieved information to generate a contextual response.

```mermaid
sequenceDiagram
    autonumber
    actor U as User
    participant R as Router
    participant S as Search Agent
    participant T as Tavily
    participant C as Chat Agent

    U->>R: Submit research question
    R->>S: Route to search
    S->>T: Request web results
    T-->>S: Results and images
    S->>C: Forward shared search state
    C->>C: Generate contextual answer
    C-->>U: Return response
```

### Source Code

- [Graph Definition](backend/services/agent/graph/graph.js)
- [Router Agent](backend/services/agent/graph/router.agent.js)
- [Shared State](backend/services/agent/graph/state.js)
- [Agent Controller](backend/services/agent/controllers/agent.controller.js)
- [Agent Implementations](backend/services/agent/agents)

---

## Multi-Provider LLM Architecture

NexusAI integrates multiple language model providers and selects models according to the requirements of individual agents.

<div align="center">

![Groq](https://img.shields.io/badge/Groq-F55036?style=for-the-badge&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![OpenRouter](https://img.shields.io/badge/OpenRouter-6366F1?style=for-the-badge&logo=openrouter&logoColor=white)

</div>

<br/>

| Provider | Configured Model | Responsibility |
|---|---|---|
| Groq | `openai/gpt-oss-120b` | General conversations, search synthesis and default generation tasks |
| OpenRouter | `deepseek/deepseek-chat` | Coding assistance and technical responses |
| Google Gemini | `gemini-3.5-flash-lite` | Image understanding and multimodal analysis |
| Google Embeddings | `gemini-embedding-001` | Vector embeddings for document retrieval |

### External AI Tools

| Integration | Purpose |
|---|---|
| Tavily | Web search and information retrieval |
| Pollinations AI | Text-to-image generation |
| Qdrant | Semantic document retrieval |
| LangChain | Model, embedding and tool integrations |
| LangGraph | Agent orchestration and state management |

Centralizing model selection makes it possible to change provider configurations without rewriting the complete agent workflow.

[View Model Configuration](backend/services/agent/config/llmModels.js)

---

## Retrieval-Augmented Generation

NexusAI implements a PDF-based Retrieval-Augmented Generation pipeline that allows users to ask questions about uploaded documents.

The pipeline extracts document text, divides it into overlapping chunks, generates embeddings and retrieves relevant passages using vector similarity search.

### RAG Pipeline

```mermaid
flowchart TD

    subgraph INGEST["Document Ingestion"]
        A["Upload PDF"] --> B["Extract Document Text"]
        B --> C["Recursive Text Splitting"]
        C --> D["Generate Embeddings"]
    end

    D --> E[("Qdrant Vector Database")]

    subgraph RETRIEVE["Semantic Retrieval"]
        F["User Question"] --> G["Similarity Search"]
        G --> H["Top 4 Relevant Chunks"]
    end

    E --> G

    subgraph GENERATE["Answer Generation"]
        H --> I["Construct Context"]
        I --> J["LLM Inference"]
        J --> K["Document-Based Answer"]
    end

    classDef input fill:#2563eb,stroke:#93c5fd,color:#ffffff
    classDef process fill:#475569,stroke:#94a3b8,color:#ffffff
    classDef vector fill:#b45309,stroke:#fcd34d,color:#ffffff
    classDef model fill:#7c3aed,stroke:#c4b5fd,color:#ffffff
    classDef output fill:#059669,stroke:#6ee7b7,color:#ffffff

    class A,F input
    class B,C,G,H,I process
    class D,J model
    class E vector
    class K output
```

### Retrieval Configuration

| Parameter | Configuration |
|---|---|
| Document format | PDF |
| Text splitting method | `RecursiveCharacterTextSplitter` |
| Chunk size | 1,000 characters |
| Chunk overlap | 200 characters |
| Overlap ratio | 20% |
| Embedding model | Gemini Embedding 001 |
| Vector database | Qdrant |
| Retrieval method | Similarity Search |
| Top-K retrieval | 4 |
| Collection strategy | Timestamp-based collection per processed upload |

### Why This Approach?

- Overlapping chunks preserve context across document boundaries.
- Semantic retrieval identifies passages related to the user's question.
- Top-K retrieval limits the amount of context passed to the language model.
- Document-specific vector collections separate processed uploads.
- Retrieved passages provide supporting context for answer generation.

### Example Use Cases

- Research paper summarization.
- Technical documentation analysis.
- Academic report question answering.
- Extraction of experimental findings.
- Identification of key document sections.

[View PDF RAG Implementation](backend/services/agent/agents/pdfRag.agent.js) · [Vector Database Configuration](backend/services/agent/config/vectorDb.js)

---

## Conversational Memory

NexusAI combines Redis and MongoDB to maintain conversational context and persistent message history.

Redis stores recent messages for fast retrieval, while the Chat Service provides persistent conversation storage.

### Memory Configuration

| Parameter | Value |
|---|---|
| In-memory store | Redis |
| Persistent database | MongoDB |
| Maximum cached messages | 20 |
| Cache expiration | 24 hours |
| Cache key | `messages-{conversationId}` |
| Cache miss handling | Retrieve messages through Chat Service |
| Context strategy | Sliding window |

### Memory Lifecycle

1. The Agent Service receives a new user prompt.
2. Recent conversation history is requested from Redis.
3. If the cache is unavailable or empty, history is retrieved through the Chat Service.
4. The latest 20 messages are retained for conversational memory.
5. The current prompt is appended to the execution history.
6. LangGraph executes the selected agent.
7. The assistant response is added to memory and persistent storage.

This approach bounds the number of historical messages included in the conversational context while preserving older messages in persistent storage.

[View Memory Implementation](backend/services/agent/config/memory.js)

---

## Authentication and Access Control

NexusAI integrates Firebase authentication with backend session management.

### Authentication Features

- Firebase identity verification.
- Server-managed sessions.
- HTTP-only authentication cookies.
- Redis-backed session storage.
- Protected API routes.
- Authenticated user context forwarding.
- Agent-specific rate limiting.
- Credit-based access checks.

### API Gateway Routes

| Route | Access | Responsibility |
|---|---|---|
| `/api/auth` | Authentication endpoints | User authentication and session operations |
| `/api/chat` | Protected | Conversation and message management |
| `/api/agent` | Protected | AI execution and file processing |
| `/api/billing` | Protected | Payments and subscription management |

### AI Request Contract

**Endpoint**

```http
POST /api/agent/chat
```

**Request**

```json
{
  "prompt": "Explain how an LRU cache works",
  "conversationId": "<conversation-id>",
  "agent": "auto"
}
```

**Response**

```json
{
  "response": "Generated AI response",
  "images": [],
  "artifacts": []
}
```

Requests containing file attachments use `multipart/form-data` with the `file` field.

The authenticated user identity is supplied through the gateway.

[View API Gateway](backend/gateway/index.js) · [Authentication Middleware](backend/gateway/middleware/auth.middleware.js)

---

## Subscription and Credit System

NexusAI implements a credit-based monetization model with free and paid subscription plans.

<div align="center">

| | Free | Starter | Pro |
|:---|:---:|:---:|:---:|
| **Price** | ₹0 | ₹199 | ₹499 |
| **Credits** | 100 | 500 | 1,000 |
| **Validity** | 30 Days | 30 Days | 30 Days |
| **Credit Tracking** | ✅ | ✅ | ✅ |
| **AI Workspace** | ✅ | ✅ | ✅ |

</div>

### Billing Features

- Razorpay payment integration.
- Subscription plan management.
- Agent-specific credit deductions.
- Usage-based credit consumption.
- Backend credit validation.
- Redis-backed request limits.

### Credit Consumption

Different AI operations consume different amounts of credits depending on the configured agent cost.

Individual agent deductions range from **1 to 10 credits**, with multi-step workflows potentially invoking more than one agent.

### Rate Limiting

Agent request limits are managed through Redis counters with a 60-second expiration window.

This provides a mechanism for controlling repeated requests and external API consumption.

[Subscription Plans](backend/services/billing/config/plans.js) · [Credit Deduction](backend/services/agent/utils/deductCredits.js) · [Rate Limiting](backend/services/agent/config/agentLimit.js)

---

## Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface |
| Vite | Development server and production builds |
| Tailwind CSS | Responsive interface styling |
| Redux Toolkit | Global state management |
| Axios | HTTP communication |
| React Markdown | Markdown response rendering |
| React Syntax Highlighter | Code highlighting |
| Lucide React | Interface icons |
| Web Speech API | Voice input |

### Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Razorpay](https://img.shields.io/badge/Razorpay-0C2451?style=for-the-badge&logo=razorpay&logoColor=white)

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST APIs and microservices |
| MongoDB | Persistent data storage |
| Mongoose | Database object modelling |
| Redis | Session management, memory and rate limiting |
| Multer | Multipart file upload processing |
| Firebase Admin SDK | Authentication verification |
| Razorpay | Payment processing |

### Artificial Intelligence

![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-334155?style=for-the-badge&logo=langgraph&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![Qdrant](https://img.shields.io/badge/Qdrant-DC244C?style=for-the-badge&logo=qdrant&logoColor=white)

| Technology | Purpose |
|---|---|
| LangGraph | Stateful agent orchestration |
| LangChain | LLM and tool integrations |
| Groq | Language model inference |
| Google Gemini | Visual analysis and embeddings |
| OpenRouter | Coding model access |
| Qdrant | Vector search and retrieval |
| Tavily | Web search |
| Pollinations AI | Image generation |

### Cloud and DevOps

![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=FF9900)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

| Technology | Purpose |
|---|---|
| Amazon EC2 | Backend container hosting |
| Amazon ECR | Docker image registry |
| Amazon S3 | Frontend assets and generated file storage |
| Amazon CloudFront | Content delivery |
| AWS Systems Manager | Remote deployment execution |
| AWS IAM | AWS resource permissions |
| Docker | Backend service containerization |
| Docker Compose | Local Redis infrastructure |
| GitHub Actions | Continuous integration and deployment |

---

## Cloud Deployment

NexusAI is deployed on AWS using containerized backend services, object storage and CDN-based frontend delivery.

### AWS Infrastructure

```mermaid
flowchart TD

    USER["User Browser"] --> CDN["Amazon CloudFront"]

    CDN --> STATIC["Amazon S3 - Frontend"]
    CDN --> API["Backend API"]

    subgraph EC2["Amazon EC2 - Docker Environment"]

        API --> GW["API Gateway"]

        GW --> AUTH["Auth Service"]
        GW --> CHAT["Chat Service"]
        GW --> AGENT["Agent Service"]
        GW --> BILL["Billing Service"]

    end

    AGENT --> FILES["Amazon S3 - Generated Files"]
    AGENT --> VECTOR[("Qdrant")]
    AGENT --> AI["AI Providers"]

    AUTH --> DB[("MongoDB")]
    CHAT --> DB
    BILL --> DB

    GW --> CACHE[("Redis")]
    AGENT --> CACHE

    ECR["Amazon ECR"] -.->|Container Images| GW

    classDef aws fill:#b45309,stroke:#fbbf24,color:#ffffff
    classDef app fill:#2563eb,stroke:#93c5fd,color:#ffffff
    classDef service fill:#0f766e,stroke:#5eead4,color:#ffffff
    classDef data fill:#be123c,stroke:#fda4af,color:#ffffff
    classDef intelligence fill:#7c3aed,stroke:#c4b5fd,color:#ffffff

    class CDN,STATIC,FILES,ECR aws
    class USER,API,GW app
    class AUTH,CHAT,AGENT,BILL service
    class DB,CACHE,VECTOR data
    class AI intelligence
```

### Infrastructure Components

| AWS Service | Implementation |
|---|---|
| **EC2** | Hosts containerized backend services |
| **ECR** | Stores independently built Docker images |
| **S3** | Stores frontend production assets and generated files |
| **CloudFront** | Delivers frontend content through a CDN |
| **Systems Manager** | Executes deployment commands on EC2 |
| **IAM** | Manages deployment and application permissions |

### Generated File Management

Generated PDF documents, presentations and images are uploaded to Amazon S3.

The application generates time-limited signed URLs for accessing these files, allowing users to download generated artifacts directly from the conversational interface.

---

## CI/CD Pipeline

NexusAI uses GitHub Actions to automate application deployment.

Every push to the `main` branch triggers a deployment workflow covering frontend builds, Docker image generation, backend updates and CloudFront cache invalidation.

```mermaid
flowchart TD

    A["Push to main"] --> B["GitHub Actions"]

    B --> C["Checkout Repository"]
    C --> D["Setup Node.js 22"]
    D --> E["Build React Frontend"]
    E --> F["Configure AWS Credentials"]

    F --> G["Build 5 Docker Images"]
    G --> H["Push Images to Amazon ECR"]

    H --> I["AWS Systems Manager"]
    I --> J["Deploy Containers to EC2"]

    J --> K["Upload Frontend to S3"]
    K --> L["Invalidate CloudFront Cache"]
    L --> M["Verify Website"]

    M --> N(["Deployment Complete"])

    classDef source fill:#475569,stroke:#94a3b8,color:#ffffff
    classDef build fill:#2563eb,stroke:#93c5fd,color:#ffffff
    classDef docker fill:#0369a1,stroke:#7dd3fc,color:#ffffff
    classDef cloud fill:#b45309,stroke:#fcd34d,color:#ffffff
    classDef success fill:#059669,stroke:#6ee7b7,color:#ffffff

    class A,B,C source
    class D,E,F build
    class G,H docker
    class I,J,K,L cloud
    class M,N success
```

### Deployment Automation

- Automated frontend production builds.
- Independent Docker builds for five backend services.
- Container image publishing to Amazon ECR.
- AWS role-based deployment authentication.
- Remote EC2 deployment through Systems Manager.
- Frontend asset publishing to Amazon S3.
- CloudFront cache invalidation.
- Post-deployment website verification.
- Manual workflow dispatch support.

<div align="center">

[![View Workflow](https://img.shields.io/badge/View_Deployment_Workflow-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](.github/workflows/deploy.yml)
[![Actions](https://img.shields.io/badge/View_Deployment_History-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Saket356/NexusAI/actions)

</div>

---

## Project Structure

```text
NexusAI/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── utils/
│   └── package.json
│
├── backend/
│   │
│   ├── gateway/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── Dockerfile
│   │   └── index.js
│   │
│   ├── services/
│   │   │
│   │   ├── auth/
│   │   ├── billing/
│   │   ├── chat/
│   │   │
│   │   └── agent/
│   │       │
│   │       ├── agents/
│   │       │   ├── chat.agent.js
│   │       │   ├── coding.agent.js
│   │       │   ├── search.agent.js
│   │       │   ├── pdf.agent.js
│   │       │   ├── ppt.agent.js
│   │       │   ├── vision.agent.js
│   │       │   ├── pdfRag.agent.js
│   │       │   └── imageAnalyzer.agent.js
│   │       │
│   │       ├── graph/
│   │       │   ├── graph.js
│   │       │   ├── router.agent.js
│   │       │   └── state.js
│   │       │
│   │       ├── config/
│   │       │   ├── llmModels.js
│   │       │   ├── embeddings.js
│   │       │   ├── vectorDb.js
│   │       │   ├── memory.js
│   │       │   ├── agentLimit.js
│   │       │   └── s3.js
│   │       │
│   │       ├── controllers/
│   │       ├── routes/
│   │       ├── utils/
│   │       ├── Dockerfile
│   │       └── index.js
│   │
│   ├── shared/
│   │   └── redis/
│   │       └── redis.js
│   │
│   ├── docker-compose.yml
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 22
- npm
- Git
- Docker
- Docker Compose
- MongoDB instance
- Redis instance
- Qdrant instance
- Firebase project
- AWS S3 bucket
- AI provider API keys
- Razorpay test credentials

### 1. Clone the Repository

```bash
git clone https://github.com/Saket356/NexusAI.git

cd NexusAI
```

### 2. Install Dependencies

```bash
npm ci --prefix frontend

npm ci --prefix backend

npm ci --prefix backend/gateway

npm ci --prefix backend/services/auth

npm ci --prefix backend/services/chat

npm ci --prefix backend/services/agent

npm ci --prefix backend/services/billing
```

### 3. Configure Environment Variables

Create separate `.env` files inside the respective service directories.

Expand each section below to view the required configuration.

<details>
<summary><b>Frontend — frontend/.env</b></summary>

```env
VITE_SERVER_URL=http://localhost:8000

VITE_FIREBASE_API_KEY=

VITE_RAZORPAY_KEY_ID=
```

Update the [Firebase client configuration](frontend/utils/firebase.js) to match your Firebase project.

</details>

<details>
<summary><b>API Gateway — backend/gateway/.env</b></summary>

```env
PORT=8000

FRONTEND_URL=http://localhost:5173

AUTH_SERVICE=http://localhost:8001
CHAT_SERVICE=http://localhost:8002
AGENT_SERVICE=http://localhost:8003
BILLING_SERVICE=http://localhost:8004

REDIS_URL=redis://localhost:6379
```

</details>

<details>
<summary><b>Auth Service — backend/services/auth/.env</b></summary>

```env
PORT=8001

MONGODB_URI=

REDIS_URL=redis://localhost:6379

FIREBASE_SERVICE_ACCOUNT=
```

Provide the Firebase service account JSON through the environment variable.

</details>

<details>
<summary><b>Chat Service — backend/services/chat/.env</b></summary>

```env
PORT=8002

MONGODB_URI=
```

</details>

<details>
<summary><b>Agent Service — backend/services/agent/.env</b></summary>

```env
PORT=8003

MONGODB_URI=

REDIS_URL=redis://localhost:6379

AUTH_SERVICE=http://localhost:8001
CHAT_SERVICE=http://localhost:8002

GROQ_API_KEY=
GOOGLE_API_KEY=
OPENROUTER_API_KEY=
TAVILY_API_KEY=

QDRANT_URL=
QDRANT_API_KEY=

AWS_REGION=
AWS_BUCKET_NAME=

AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
```

The AWS SDK can also use an appropriate AWS credential profile or IAM role instead of locally stored access keys.

</details>

<details>
<summary><b>Billing Service — backend/services/billing/.env</b></summary>

```env
PORT=8004

MONGODB_URI=

REDIS_URL=redis://localhost:6379

AUTH_SERVICE=http://localhost:8001

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

</details>

<br/>

> [!IMPORTANT]
> Keep private credentials out of version control. Never expose server-side API keys, Firebase service account credentials or Razorpay secrets through frontend environment variables.

### 4. Start Redis

```bash
docker compose -f backend/docker-compose.yml up -d
```

The included Docker Compose configuration starts the Redis service. Start the application services separately.

### 5. Start Backend Services

Run each service in a separate terminal from the repository root.

<details open>
<summary><b>API Gateway</b></summary>

```bash
cd backend/gateway
node index.js
```

</details>

<details>
<summary><b>Auth Service</b></summary>

```bash
cd backend/services/auth
node index.js
```

</details>

<details>
<summary><b>Chat Service</b></summary>

```bash
cd backend/services/chat
node index.js
```

</details>

<details>
<summary><b>Agent Service</b></summary>

```bash
cd backend/services/agent
node index.js
```

</details>

<details>
<summary><b>Billing Service</b></summary>

```bash
cd backend/services/billing
node index.js
```

</details>

### 6. Start the Frontend

```bash
cd frontend

npm run dev
```

Open the application in your browser.

**http://localhost:5173**

### Local Service Reference

| Service | Local Address |
|---|---|
| Frontend | http://localhost:5173 |
| API Gateway | http://localhost:8000 |
| Auth Service | http://localhost:8001 |
| Chat Service | http://localhost:8002 |
| Agent Service | http://localhost:8003 |
| Billing Service | http://localhost:8004 |
| Redis | `redis://localhost:6379` |

> [!NOTE]
> Ensure that the frontend origin matches the gateway configuration. The authentication service uses secure cookies, so local HTTPS may be necessary if your browser rejects the session cookie.

---

## Engineering Challenges

<details open>
<summary><b>01 — Intelligent Agent Routing</b></summary>

### Challenge

Different user requests require different AI capabilities. A single conversational interface must handle code generation, research, image analysis and document generation without forcing users to understand the underlying execution architecture.

### Implementation

Introduced a centralized LangGraph router with conditional edges, file-type detection, explicit agent selection and model-based intent classification.

This allows specialized agents to remain independently implemented while sharing a common execution state.

</details>

<details>
<summary><b>02 — Managing Conversational Context</b></summary>

### Challenge

Repeatedly retrieving complete conversation history introduces unnecessary database reads and increases the context supplied to language models.

### Implementation

Implemented Redis-backed conversational memory with a 20-message sliding window, 24-hour expiration and persistent history retrieval through the Chat Service.

</details>

<details>
<summary><b>03 — Processing Large PDF Documents</b></summary>

### Challenge

Passing an entire document into a language model can consume excessive context and include irrelevant information.

### Implementation

Developed a RAG pipeline using recursive text splitting, overlapping chunks, Gemini embeddings and Qdrant similarity search.

The pipeline retrieves the four most relevant passages for document-based question answering.

</details>

<details>
<summary><b>04 — Managing Multiple AI Providers</b></summary>

### Challenge

Different AI tasks have different model requirements, making provider-specific logic difficult to maintain across independent agents.

### Implementation

Centralized model configuration through a shared model selection utility, allowing individual agents to request the appropriate provider based on their responsibilities.

</details>

<details>
<summary><b>05 — Controlling AI Usage and Costs</b></summary>

### Challenge

AI inference, external searches and image generation consume resources at different rates.

### Implementation

Integrated agent-specific credit deductions, subscription-based credit allocations and Redis-backed request limits to manage access and provider usage.

</details>

<details>
<summary><b>06 — Automating Multi-Service Deployments</b></summary>

### Challenge

Managing multiple backend services and frontend assets introduces repetitive build, deployment and cache management operations.

### Implementation

Developed a GitHub Actions workflow that builds five Docker images, publishes them to Amazon ECR, updates backend containers on EC2, uploads frontend assets to S3 and invalidates CloudFront caches.

</details>

---

## Development Roadmap

### Implemented

- [x] Multi-agent LangGraph orchestration
- [x] Eight specialized AI agents
- [x] Automatic agent selection
- [x] Multi-provider LLM integration
- [x] PDF retrieval-augmented generation
- [x] Image generation and analysis
- [x] PDF and PowerPoint generation
- [x] Redis conversational memory
- [x] Firebase authentication
- [x] Razorpay payment integration
- [x] Subscription and credit management
- [x] Agent-specific rate limiting
- [x] Light and dark themes
- [x] Dockerized backend services
- [x] AWS cloud deployment
- [x] GitHub Actions CI/CD

### Future Enhancements

- [ ] Token-by-token response streaming
- [ ] Multi-document RAG
- [ ] Hybrid semantic and keyword retrieval
- [ ] Retrieval quality evaluation
- [ ] Document source citations
- [ ] Collaborative multi-agent execution
- [ ] Automatic model fallback
- [ ] Long-term personalized memory
- [ ] Centralized logging and monitoring
- [ ] Automated integration testing
- [ ] AI usage and cost analytics
- [ ] Background processing for long-running tasks

---

## Author

<div align="center">

### Saket Kumar

**B.Tech. in Electrical Engineering**

National Institute of Technology Rourkela

Batch of 2027

<br/>

[![GitHub](https://img.shields.io/badge/GitHub-Saket356-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Saket356)
[![Portfolio](https://img.shields.io/badge/Portfolio-Weekday-7C3AED?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.weekday.works/p/saket-kumar)
[![X](https://img.shields.io/badge/X-Follow-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/SaketKu31497978)

<br/>

---

<img src="./frontend/public/nexus-favicon.svg" width="48" alt="NexusAI" />

### NexusAI

Built with React, Node.js, LangGraph and AWS.

**If you find this project interesting, consider giving it a ⭐**

[Back to Top](#nexusai)

</div>
