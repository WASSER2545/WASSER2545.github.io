---
layout: about
title: About
permalink: /
subtitle: Ph.D. Student in Computer Science · Purdue University

profile:
  image: avatar-photo.png
  more_info: >
    <p>West Lafayette, IN, USA</p>

news: true
selected_papers: true
latest_posts: true
social: true
contact_email: wang7690@purdue.edu

research_areas:
  - Semantic data systems
  - Cloud analytics & benchmarking
  - Agentic systems infrastructure

research_highlights:
  - name: UniBays
    area: Semantic data systems
    vision: "UniBays is the next generation of JEVDB, built on a new principle: prune first, optimize globally."
    description: >
      Where JEVDB made each semantic decision fast and cheap, UniBays decides which
      decisions matter for the whole query. It prunes candidates through relational
      reduction and a reusable semantic index, then escalates to a frontier LLM only
      the judgments that affect query-level precision and recall, scaling to
      billion-scale multi-join candidate spaces where existing engines time out.
    links:
      - label: UniBays paper
        url: https://arxiv.org/abs/2612.02918
      - label: JEVDB paper
        url: https://arxiv.org/abs/2610.02046
      - label: Website
        url: https://www.jevdb.org/
  - name: Workload Synthesis
    area: Cloud analytics benchmarking
    vision: Workload Synthesis brings production realism to benchmarking for modern data systems.
    description: >
      Through PBench and ResQ, it turns production traces into runnable workloads,
      helping us build and evaluate systems for the complexity and diversity of
      real-world use.
    links:
      - label: PBench paper
        url: https://arxiv.org/abs/2506.16379
      - label: ResQ paper
        url: https://arxiv.org/abs/2602.02999

background: Before joining Purdue, I collaborated with researchers and engineers from Renmin University of China, Massachusetts Institute of Technology, and Amazon Web Services on cloud database benchmarking and system optimization.
experience:
  - company: Analogy AI
    role: Research Scientist Intern
    team: Remote · Palo Alto, CA
    dates: May 2026 – Aug 2026
    description: Built TraceForge infrastructure for evaluating computer-use agents.
  - company: Meituan
    role: Machine Learning Intern
    team: Hotel & Travel Recommendation Team · Beijing, China
    dates: Oct 2025 – Dec 2025
    description: Worked on cross-domain and multi-scenario recommendation modeling across hotel, homestay, and ticket-booking services. Explored shared representation learning and scenario-specific adaptation strategies for integrating heterogeneous user behaviors and item features across different travel-related scenarios.
  - company: Poizon Inc.
    role: Machine Learning Intern
    team: Community Search Team · Beijing, China
    dates: Jun 2024 – Mar 2025
    description: Worked on machine learning methods for large-scale content search and recommendation, including relevance-aware ranking, personalized pre-ranking, and model distillation for efficient retrieval/ranking pipelines. This experience exposed me to production-scale ML systems and motivated my broader interest in building reliable, data-driven infrastructure for real-world workloads.
---

I build **database systems and AI for data management**. At Purdue, I work with [Prof. Chunwei Liu](https://www.cs.purdue.edu/people/faculty/chunwei.html) on efficient semantic query processing and realistic workloads for cloud analytics.

I am the student lead of [JEVDB](https://www.jevdb.org/) and its next generation, [UniBays](https://arxiv.org/abs/2612.02918) (under review). My broader interests include execution-aware workload synthesis and infrastructure for agentic systems, from trajectory management to reproducible evaluation.
