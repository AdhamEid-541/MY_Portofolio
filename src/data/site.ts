/**
 * Central site configuration and editable copy for Adham Eid's portfolio.
 * Update placeholder links (GitHub, LinkedIn, university name) directly here.
 */
export const SITE = {
  name: "Adham Eid",
  monogram: "AE",
  title: "Intelligent Systems Engineer",
  tagline: "Training AI/ML models & building autonomous robotics systems.",
  availability: "Available for freelance projects & engineering internships",
  whatsappNumber: "201141302245",
  whatsappUrl: "https://wa.me/201141302245",
  whatsappDisplay: "+20 114 130 2245",
  cvPath: "/adham-eid-cv.pdf",
  location: "Egypt · Remote Worldwide",
  educationShort: "Third-Year Computer Science & Engineering Student",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://adham-eid.vercel.app",
  // Replace "#" with your real profile URLs before launching
  social: {
    github: "https://github.com/AdhamEid-541",
    linkedin: "https://www.linkedin.com/in/adham-mamdouh-9608ba348/",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/credentials", label: "Credentials" },
] as const;

export const SPECIALTIES = [
  {
    index: "01",
    title: "AI & ML Model Training",
    description:
      "Designing, fine-tuning, and evaluating deep learning architectures — from Vision Transformers and custom segmentation networks to domain-adapted LLMs with disciplined experiment tracking.",
    tags: ["PyTorch", "Transformers", "Fine-Tuning", "W&B"],
    accent: "cyan" as const,
  },
  {
    index: "02",
    title: "Autonomous Robotics",
    description:
      "Building full-stack ROS 2 robotics pipelines spanning 3D LiDAR SLAM, Extended Kalman Filter sensor fusion, Nav2 trajectory optimization, and Gazebo simulation validation.",
    tags: ["ROS 2", "Nav2", "SLAM", "C++20"],
    accent: "emerald" as const,
  },
  {
    index: "03",
    title: "Edge AI Deployment",
    description:
      "Taking models off GPU servers and into real hardware. Quantizing, pruning, and compiling neural networks into TensorRT and ONNX Runtime engines for low-latency Jetson execution.",
    tags: ["TensorRT", "ONNX", "FP16/INT8", "Jetson Orin"],
    accent: "cyan" as const,
  },
  {
    index: "04",
    title: "Computer Vision Systems",
    description:
      "Engineering real-time perception stacks — object detection, semantic segmentation, RGB-D 6-DOF pose estimation, and camera calibration ready for production robotics.",
    tags: ["OpenCV", "RGB-D", "Pose Estimation", "CUDA"],
    accent: "emerald" as const,
  },
] as const;

export const ABOUT_CONTENT = {
  headline: "Engineering intelligence that works beyond the notebook.",
  lead: "I'm Adham Eid — an Intelligent Systems Engineer and third-year Computer Science & Engineering student focused on training high-performing AI/ML models and deploying them into autonomous robotic systems.",
  paragraphs: [
    "Too many machine learning projects stop at a promising validation curve inside a Jupyter notebook. My work bridges the gap between statistical modeling and physical execution: designing custom training pipelines, benchmarking rigorously under noisy real-world conditions, and optimizing networks to run deterministically on embedded hardware.",
    "Across AI/ML model training and robotics engineering, I build end-to-end systems — from curating synthetic and real datasets in PyTorch to wiring ROS 2 navigation stacks, sensor fusion filters, and 6-DOF manipulator control loops. Every system is measured by latency, reliability, and clarity of architecture.",
    "As a third-year CS & Engineering student, I combine strong academic foundations in algorithms, linear algebra, and control theory with hands-on shipping discipline. Whether partnering with a startup as a freelance engineer to take an AI prototype to production or contributing to a robotics R&D team, I focus on clean code, reproducible experiments, and measurable outcomes.",
  ],
  principles: [
    {
      index: "01",
      title: "Measured, not guessed",
      detail: "Every model iteration is logged, benchmarked against clear baselines, and stress-tested on edge cases before deployment.",
    },
    {
      index: "02",
      title: "Hardware-aware design",
      detail: "Architecture choices account for memory bandwidth, thermal envelopes, sensor noise, and real-time control loop budgets from day one.",
    },
    {
      index: "03",
      title: "Reproducible engineering",
      detail: "Containerized environments, clean ROS 2 interfaces, documented pipelines, and modular repositories anyone on a team can run.",
    },
  ],
  skillGroups: [
    {
      category: "AI / Deep Learning",
      items: [
        "PyTorch",
        "Vision Transformers",
        "CNNs & UNet",
        "LoRA / PEFT Fine-Tuning",
        "MONAI",
        "Mixed Precision (FP16/BF16)",
        "Weights & Biases",
        "Scikit-Learn",
      ],
    },
    {
      category: "Robotics & Autonomy",
      items: [
        "ROS 2 (Humble / Jazzy)",
        "Nav2 & MPPI Control",
        "LiDAR SLAM",
        "Sensor Fusion (EKF)",
        "MoveIt 2",
        "Gazebo Simulation",
        "Inverse Kinematics",
        "TF2 & URDF",
      ],
    },
    {
      category: "Vision & Edge Inference",
      items: [
        "NVIDIA TensorRT",
        "ONNX Runtime",
        "OpenCV",
        "Point Cloud Library (PCL)",
        "6-DOF Pose Estimation",
        "INT8 Quantization",
        "RealSense RGB-D",
        "Jetson Orin Nano / NX",
      ],
    },
    {
      category: "Core Engineering",
      items: [
        "Python",
        "C++20",
        "TypeScript",
        "Linux / Bash",
        "Docker",
        "Git & CI/CD",
        "CUDA Fundamentals",
        "REST / WebSockets",
      ],
    },
  ],
  journey: [
    {
      period: "2024 – Present",
      title: "B.Sc. in Computer Science & Engineering",
      subtitle: "Third-Year Student · Alexandria National University",
      description:
        "Core focus on machine learning, computer vision, operating systems, data structures & algorithms, probability, and control engineering while shipping independent AI & robotics systems.",
    },
    {
      period: "2025 – Present",
      title: "Freelance Intelligent Systems Engineer",
      subtitle: "AI Model Training & Robotics Prototyping",
      description:
        "Partnering with founders, researchers, and engineering teams to train domain-specific vision/ML models, optimize inference latency for edge devices, and prototype autonomous robotics workflows.",
    },
    {
      period: "2024 – 2025",
      title: "Independent Robotics & Vision R&D",
      subtitle: "Simulation-to-Real Systems Lab",
      description:
        "Built modular ROS 2 navigation stacks, hybrid medical segmentation transformers, and real-time RGB-D manipulation pipelines with full technical documentation and reproducible benchmarks.",
    },
  ],
} as const;
