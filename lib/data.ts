// All homepage content. Components under components/sections render this file.

export const personalInfo = {
  name: "Seongho Kim",
  role: "Ph.D. Student",
  // Small uppercase label above the name.
  headline: "Compiler Engineer",
  researchInterestsLine:
    "Research Interests: Compiler Optimization for AI Inference and Privacy-Preserving Machine Learning",
  department: "School of Electrical and Electronic Engineering",
  university: "Yonsei University",
  universityUrl: "https://ee.yonsei.ac.kr/ee/",
  location: "Seoul, Republic of Korea",
  lab: "Compiler Research Laboratory (CoreLab)",
  labUrl: "https://corelab.yonsei.ac.kr/",
  advisor: "Prof. Hanjun Kim",
  email: "seongho-kim@yonsei.ac.kr",
  github: "https://github.com/seongho-git",
  linkedin: "https://www.linkedin.com/in/seongho-kim/",
  scholar: "https://scholar.google.com/citations?user=YosbfkYAAAAJ",
  orcid: "https://orcid.org/0009-0008-9306-9301",
  cv: "/seongho-cv.pdf",
  about: [
    "I am a Ph.D. student at Yonsei University working on compilers and systems, advised by Prof. Hanjun Kim at the Compiler Research Laboratory (CoreLab). I build MLIR-based compilers that optimize AI inference, including LLMs and privacy-preserving machine learning (PPML), on heterogeneous hardware. I am the lead maintainer of the open-source Hecate compiler.",
  ],
}

export type PublicationLink = { label: string; url: string }

export type Publication = {
  title: string
  authors: string
  // Short venue name shown in bold, e.g. "CGO 2026".
  venueShort?: string
  venue?: string
  date?: string
  location?: string
  // Rendered in bold red after the date, on the venue line.
  note?: string
  // The first link is attached to the title; the rest are shown as separate [Label] links.
  links: PublicationLink[]
}

export const publications: { category: string; items: Publication[] }[] = [
  {
    category: "Refereed Conference Papers",
    items: [
      {
        title: "Compiler-Runtime Co-operative Chain of Verification for LLM-Based Code Optimization",
        authors:
          "Hyunho Kwon, Sanggyu Shin, Ju Min Lee, Hoyun Youm, Seungbin Song, Seongho Kim, Hanwoong Jung, Seungwon Lee, and Hanjun Kim",
        venueShort: "CGO 2026",
        venue: "IEEE/ACM International Symposium on Code Generation and Optimization",
        date: "January 2026",
        location: "Sydney, Australia",
        links: [{ label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/abstract/document/11395240" }],
      },
    ],
  },
  {
    category: "Refereed Journal Articles",
    items: [
      {
        title: "Ciphertext- and Polynomial-Level Optimization for Fully Homomorphic Encryption",
        authors:
          "Seongho Kim, Heelim Choi, Jaemin Kim, Seonyoung Cheon, Dongkwan Kim, Jaeho Lee, Hoyun Youm, Dongyoon Lee, Hanjun Kim, and Yongwoo Lee",
        venueShort: "IEEE CAL 2026",
        venue: "IEEE Computer Architecture Letters",
        date: "October 2026",
        links: [
          { label: "DOI", url: "https://doi.org/10.1109/LCA.2026.3746239" },
          { label: "arXiv", url: "https://arxiv.org/abs/2607.15750" },
          { label: "Code", url: "https://github.com/corelab-src/hecate-compiler/tree/recifhe-cal26" },
        ],
      },
      {
        title: "Survey and Evaluation of Converging Architecture in LLMs Based on Footsteps of Operations",
        authors: "Seongho Kim, Jihyun Moon, Juntaek Oh, Insu Choi, and Joon-Sung Yang",
        venueShort: "IEEE OJCS 2025",
        venue: "IEEE Open Journal of the Computer Society, vol. 6, pp. 1214–1226",
        date: "July 2025",
        note: "IF=8.2, Q1 (JCR 2024)",
        links: [
          { label: "DOI", url: "https://doi.org/10.1109/OJCS.2025.3587005" },
          { label: "Video", url: "https://youtu.be/znFFq2Y0Fmo" },
        ],
      },
    ],
  },
  {
    category: "Posters and Student Research Competitions",
    items: [
      {
        title: "Tensor Abstraction Enabling Explicit Layout Optimization in Homomorphic Encryption",
        authors: "Seongho Kim and Hanjun Kim",
        venueShort: "CGO 2026 SRC",
        venue: "Student Research Competition, IEEE/ACM International Symposium on Code Generation and Optimization",
        date: "January 2026",
        location: "Sydney, Australia",
        links: [
          {
            label: "CGO",
            url: "https://2026.cgo.org/details/cgo-2026-student-research-competition/1/Tensor-Abstraction-Enabling-Explicit-Layout-Optimization-in-Homomorphic-Encryption",
          },
        ],
      },
    ],
  },
  {
    category: "Patents",
    items: [
      {
        title:
          "Electronic Apparatus for Controlling Placement of Bootstrapping Operations in Fully Homomorphic Encryption Based on Range Analysis, and Method Thereof (KR Patent App. 10-2026-0024507)",
        authors: "Hanjun Kim, Hoyun Youm, Seonyoung Cheon, Dongkwan Kim, Sungwoo Yun, Chan Lee, Seongho Kim, and Yongwoo Lee",
        links: [],
      },
    ],
  },
]

export const education = [
  {
    degree: "Ph.D. in Electrical and Electronic Engineering",
    school: "Yonsei University",
    period: "Mar 2025 – Present",
    location: "Seoul, Republic of Korea",
    details: [
      "Compiler Research Laboratory (CoreLab), advised by Prof. Hanjun Kim",
      "GPA: 4.27 / 4.3, Merit Scholarship (full tuition)",
    ],
  },
  {
    degree: "B.Eng. in Electrical and Electronic Engineering",
    school: "Yonsei University",
    period: "Mar 2019 – Feb 2025",
    location: "Seoul, Republic of Korea",
    details: ["GPA: 3.72 / 4.3, Semiconductor Specialist Track"],
  },
]

export const experience = [
  {
    title: "Research Assistant",
    organization: "Compiler Research Laboratory (CoreLab), Yonsei University",
    advisor: "Prof. Hanjun Kim",
    period: "Jun 2024 – Present",
    link: "https://corelab.yonsei.ac.kr/",
    bullets: [
      "Designed an MLIR-based compiler that optimizes AI inference on heterogeneous hardware",
      "Built a compiler that optimizes PPML at multiple IR levels, eliminating redundancy (IEEE CAL 2026)",
      "Proposed a sparsity-aware matrix-vector algorithm and tensor abstraction for PPML (CGO 2026 SRC)",
      "Proposed static, symbolic, and runtime verification of LLM-vectorized loops in LLVM (CGO 2026)",
    ],
  },
  {
    title: "Undergraduate Research Lead",
    organization: "Design and Architecture for Intelligent Systems Laboratory, Yonsei University",
    advisor: "Prof. Joonsung Yang",
    period: "Mar 2024 – Jun 2024",
    link: "https://doi.org/10.1109/OJCS.2025.3587005",
    bullets: [
      "Profiled Gemma and Llama GPU kernels with TensorRT-LLM and Nsight Systems (IEEE OJCS 2025)",
    ],
  },
  {
    title: "Undergraduate Research Intern",
    organization: "Scalable Computer Architecture Laboratory, Seoul National University",
    advisor: "Prof. Jungho Ahn",
    period: "Dec 2023 – Feb 2024",
    bullets: [
      "Analyzed Llama 2 7B inference at the model-architecture and GPU-kernel levels",
    ],
  },
  {
    title: "Undergraduate Research Intern",
    organization: "Circuit and System Laboratory, Yonsei University",
    advisor: "Prof. Taewook Kim",
    period: "Jan 2023 – Jun 2023",
    bullets: ["Designed a pulse generator for an ultra-wideband (UWB) transmitter"],
  },
  {
    title: "Information Systems Specialist (Mandatory Military Service)",
    organization: "Headquarters, Republic of Korea Air Force",
    period: "Oct 2020 – Jul 2022",
    bullets: [],
  },
]

export const projects = [
  {
    title: "Hecate Compiler",
    period: "Mar 2025 – Present",
    affiliation: "Lead Maintainer, open-source project · Compiler Research Laboratory (CoreLab), Yonsei University",
    link: "https://github.com/corelab-src/hecate-compiler",
    linkLabel: "GitHub",
    bullets: [
      "Maintain hecate-compiler (with elasm and dacapo, 77 GitHub stars), an MLIR-based compiler for privacy-preserving computation, including PPML and LLM inference",
      "Develop its tracing-based Python frontend, MLIR passes, and CPU, GPU, and accelerator backends",
    ],
  },
  {
    title: "Memory-Aware Dynamic Batching for Edge LLM Inference",
    period: "Jul 2024 – Oct 2024",
    affiliation: "Samsung Computer Engineering Challenge 2024 (SAIT) · Compiler Research Laboratory (CoreLab), Yonsei University",
    link: "https://github.com/seongho-git/dynamic_batching_optimization",
    linkLabel: "GitHub",
    bullets: [
      "Implemented dynamic batching for Phi-3-medium inference on Jetson Orin and placed 7th of 47 teams",
      "Sized batches from analytical memory estimates and live usage to avoid out-of-memory errors",
    ],
  },
  {
    title: "LLM Inference Profiling with TensorRT-LLM",
    period: "Feb 2024 – Jun 2024",
    affiliation: "Backdrop Build V3 and V4, Backdrop Labs · Invited Project Builder",
    link: "https://github.com/seongho-git/lab_TensorRT-LLM",
    linkLabel: "GitHub",
    bullets: [
      "Built TensorRT-LLM engines for Gemma 2B/7B, Llama 2 7B, and Llama 3 8B and profiled their GPU kernels across batch sizes and sequence lengths",
    ],
  },
]

export const honors = [
  {
    title: "Emerging Engineering Researcher",
    organization: "Institute for the Promotion of Engineering and Science in Korea (IPESK)",
    date: "Sep 2026",
  },
  {
    title: "Bronze Prize, 32nd Samsung Humantech Paper Award",
    organization: "Samsung Electronics",
    date: "Feb 2026",
    detail:
      "Compiler-Runtime Co-operative Chain of Verification for LLM-Based Code Optimization. Hyunho Kwon, Ju Min Lee, Hoyun Youm, and Seongho Kim.",
    link: "https://humantech.samsung.com/notice/detail/AZ44sBHrBxgMG6t3",
    linkLabel: "Humantech",
  },
  {
    title: "Emerging Engineer",
    organization: "Institute for the Promotion of Engineering and Science in Korea (IPESK)",
    date: "Dec 2024",
  },
]

export const service = [
  {
    role: "Session Volunteer",
    event: "58th IEEE/ACM International Symposium on Microarchitecture (MICRO 2025)",
    location: "Seoul, Republic of Korea",
    date: "Oct 2025",
    link: "https://microarch.org/micro58/",
  },
]
