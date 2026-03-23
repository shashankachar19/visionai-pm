# Mental Model: AI Group Project Manager (Hindsight-Powered)

## 1. Project Goal
[cite_start]Build an autonomous multi-agent system to coordinate a 6-person hackathon team using Hindsight Memory to prevent "epistemic confusion"[cite: 251, 252, 280].

## 2. Core Technology Stack
* [cite_start]**Memory Substrate:** Hindsight (Required)[cite: 6].
* [cite_start]**Agent Framework:** OpenClaw with `@vectorize-io/hindsight-openclaw` plugin[cite: 25, 378].
* [cite_start]**LLM Provider:** Groq (Recommended for speed)[cite: 17].
* **Dashboard:** MERN Stack (MongoDB, Express, React, Node.js).

## [cite_start]3. The 6-Node Architecture 
1. [cite_start]**Node 1 (Memory):** Implements Hindsight `retain()`, `recall()`, and `reflect()`[cite: 348].
2. [cite_start]**Node 2 (Runtime):** Sets up OpenClaw gateway and security sandboxing[cite: 371, 386].
3. [cite_start]**Node 3 (Agents):** Engineer the `SKILL.md` and `SOUL.md` files for the agents[cite: 374, 388].
4. [cite_start]**Node 4 (Integrations):** Connects to Slack and GitHub APIs[cite: 370, 375].
5. [cite_start]**Node 5 (Frontend):** React dashboard to visualize Hindsight "Mental Models"[cite: 346].
6. [cite_start]**Node 6 (QA/Demo):** Integration testing and demo video scripting[cite: 426].

## [cite_start]4. Agent Personalities (CARA Parameters) [cite: 359]
* **Scrum Master:** Literalism: 5 (Strict adherence to schemas/deadlines).
* **QA Reviewer:** Skepticism: 5 (Audits code commits and estimates).
* **Coordination:** Empathy: 5 (Manages team morale).
* **Researcher:** Reflect-focused (Synthesizes deep technical observations).