# VisionAI PM | Hindsight Engine

VisionAI PM is a multi-agent AI Project Manager designed to seamlessly orchestrate engineering teams directly through Slack. By utilizing the proprietary "Hindsight Engine," VisionAI maintains continuous context across sprints, prevents scope creep, monitors deadline risks, and auto-assigns tasks based on historical team performance.

## Key Features
- **Continuous Memory (Hindsight):** Retains deep context from past Slack conversations, architectural decisions, and sprint planning.
- **Live Task Orchestration:** Translates Slack discussions into actionable, assigned tasks in real time.
- **Risk Mitigation:** Automatically flags scope creep and impending deadline risks before they derail a sprint.
- **Intervention Console:** Allows direct, secure human-in-the-loop alignment of the AI's mental model.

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
- **Backend (OpenClaw Engine):** Handles WebSocket integration, Slack Socket Mode API routing, and LLM context compaction.
- **Frontend (Canvas UI):** A lightweight, real-time visualization layer securely mounted to the local gateway to bypass CORS limitations.

## Complete Setup & Workflow Guide

Follow these steps to deploy the OpenClaw backend and launch the Native Canvas UI on your local machine.

### Prerequisites
- Node.js (v18 or higher)
- OpenClaw CLI installed globally
- Slack API App Configuration (Socket Mode Enabled)

### 1. Installation
Clone the repository and install the required backend dependencies:

```bash
git clone https://github.com/shashankachar19/visionai-pm.git
cd visionai-pm
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory and add your secure tokens. Do not commit this file to version control.

```plaintext
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_APP_TOKEN=xapp-your-app-token
OPENCLAW_AUTH_TOKEN=hackathon2026
```

### 3. Launching the Backend Gateway
Initialize the OpenClaw gateway to establish the WebSocket connection with Slack and open the local API ports:

```bash
openclaw gateway --port 18789 --verbose
```

Verify the terminal logs confirm the gateway is listening on `ws://127.0.0.1:18789`.

### 4. Mounting the Frontend UI (Native Canvas)
To ensure secure communication between the UI and the local OpenClaw API without CORS restrictions, the frontend must be mounted directly into the OpenClaw Canvas directory.

Navigate to your local OpenClaw system folder (e.g., `C:\Users\YOUR_NAME\.openclaw\canvas` on Windows). Note: `.openclaw` may be a hidden folder.

Copy the `index.html` file from this repository into that canvas folder, replacing the existing file.

### 5. Accessing the System
Once the backend is running and the UI is mounted:

1. Open your web browser.
2. Navigate to `http://127.0.0.1:18789/__openclaw__/canvas/`.
3. The VisionAI PM dashboard will initialize and sync with your active Slack environment.

## The Team
- Shashank S — Backend Architecture & API Routing
- Priyanka S — Backend Logistics & Database
- Keerthana BS — Backend Integrations & WebSockets
- Nihal Wesly G — Frontend UI/UX Engineering
- Nishanth S — Content Strategy & Social
- Anusha N.B — Presentation Lead & Demo Orchestration

Built for the 2026 Hindsight Hackathon.
