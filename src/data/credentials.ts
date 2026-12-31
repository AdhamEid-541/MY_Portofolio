/**
 * Placeholder Testimonials & Certifications.
 * Edit this single file anytime to replace the placeholders with real entries.
 */

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  context: string;
  initials: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
  category: "AI / ML" | "Robotics" | "Cloud & MLOps" | "Computer Vision";
  skills: string[];
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    quote:
      "Adham took our noisy prototype dataset and turned it into a clean, reproducible segmentation pipeline in less than three weeks. Beyond hitting our target Dice score, he documented every experiment and delivered an ONNX export our backend team integrated on day one.",
    author: "Dr. Karim Mansour",
    role: "Research Lead",
    organization: "Placeholder · Biomedical Vision Lab",
    context: "Freelance AI Model Training",
    initials: "KM",
  },
  {
    id: "t-2",
    quote:
      "What sets Adham apart from most students is his systems thinking. When tuning our ROS 2 navigation stack, he didn't just tweak parameters blindly — he built repeatable Gazebo test scenarios, diagnosed the TF timing drift, and cut path oscillation noticeably across narrow corridors.",
    author: "Elena Petrova",
    role: "Senior Robotics Engineer",
    organization: "Placeholder · Autonomous Systems Startup",
    context: "ROS 2 & Nav2 Consulting",
    initials: "EP",
  },
  {
    id: "t-3",
    quote:
      "Reliable, direct, and unusually sharp on edge deployment. He quantized our vision model for Jetson Orin without sacrificing accuracy and gave us clear latency benchmarks before every milestone. I would gladly hire him again for future AI hardware projects.",
    author: "Omar El-Shazly",
    role: "Founder & CTO",
    organization: "Placeholder · Industrial Automation Studio",
    context: "Edge AI Optimization",
    initials: "OE",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "c-1",
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI (Placeholder)",
    date: "2025",
    credentialId: "CERT-DL-PLACEHOLDER-01",
    credentialUrl: "#",
    category: "AI / ML",
    skills: ["Neural Networks", "Sequence Models", "CNNs", "Optimization"],
  },
  {
    id: "c-2",
    title: "Building Transformer-Based Vision & NLP Applications",
    issuer: "NVIDIA Deep Learning Institute (Placeholder)",
    date: "2025",
    credentialId: "CERT-NV-PLACEHOLDER-02",
    credentialUrl: "#",
    category: "AI / ML",
    skills: ["Transformers", "PyTorch", "Fine-Tuning", "Mixed Precision"],
  },
  {
    id: "c-3",
    title: "ROS 2 Autonomous Navigation & Nav2 Engineering",
    issuer: "The Construct Robotics Institute (Placeholder)",
    date: "2026",
    credentialId: "CERT-ROS-PLACEHOLDER-03",
    credentialUrl: "#",
    category: "Robotics",
    skills: ["ROS 2", "SLAM", "Nav2", "Costmaps & Controllers"],
  },
  {
    id: "c-4",
    title: "Computer Vision & Edge Inference with TensorRT",
    issuer: "OpenCV University / NVIDIA (Placeholder)",
    date: "2025",
    credentialId: "CERT-CV-PLACEHOLDER-04",
    credentialUrl: "#",
    category: "Computer Vision",
    skills: ["OpenCV", "ONNX", "TensorRT", "Jetson Orin"],
  },
  {
    id: "c-5",
    title: "Machine Learning Operations (MLOps) Foundations",
    issuer: "AWS Training & Certification (Placeholder)",
    date: "2026",
    credentialId: "CERT-MLOPS-PLACEHOLDER-05",
    credentialUrl: "#",
    category: "Cloud & MLOps",
    skills: ["Docker", "CI/CD", "Experiment Tracking", "Model Serving"],
  },
];
