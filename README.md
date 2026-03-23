# VisionAI PM | Hindsight Engine

VisionAI PM is a multi-agent AI Project Manager designed to seamlessly orchestrate engineering teams directly through Slack. By utilizing our proprietary "Hindsight Engine," VisionAI maintains continuous context across sprints, preventing scope creep, monitoring deadline risks, and auto-assigning tasks based on historical team performance.

## Key Features

* Continuous Memory (Hindsight): Retains deep context from past Slack conversations, architectural decisions, and sprint planning.
* Live Task Orchestration: Translates Slack discussions into actionable, assigned tasks in real-time.
* Risk Mitigation: Automatically flags scope creep and impending deadline risks before they derail a sprint.
* Intervention Console: Allows for direct, secure human-in-the-loop alignment of the AI's mental model.

## Dashboard Interface

### Core Dashboard & Live Stream
![Dashboard View](assets/dashboard.png)
*Live task stream, memory context load visualization, and command line intervention console.*

### Dynamic Team Roles
![Team Roles View](assets/teamroles.png)
*Tracking of team deliverables, role alignment, and task completion.*

### Automated Meeting Extraction
![Meetings View](assets/meeting.png)
*Contextual insights automatically extracted from team check-ins and sprint meetings.*

### System Analytics
![Analytics View](assets/analytics.png)
*Decision audit log tracking the confidence and node triggers of the Hindsight Engine.*

## Technical Architecture

The system operates on a dual-node architecture:
* Backend (OpenClaw Engine): Handles WebSocket integration, Slack Socket Mode API routing, and LLM context compaction.
* Frontend (Canvas UI): A lightweight, real-time visualization layer securely mounted to the local gateway.

## The Team

* Shashank S — Backend Architecture & API Routing
* Priyanka S — Backend Logistics & Database
* Keerthana BS — Backend Integrations & WebSockets
* Nihal Wesly G — Frontend UI/UX Engineering
* Nishanth S — Content Strategy & Social
* Anusha N.B — Presentation Lead & Demo Orchestration

---
*Built for the 2026 Hindsight Hackathon.*