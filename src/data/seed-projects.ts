import type { Project } from "@/types/project";

/**
 * Initial sample projects shown on day one (and used to auto-seed Postgres
 * the very first time the deployed app connects to a fresh database).
 * You can edit or delete all of these directly from /admin without touching code.
 */
export const SEED_PROJECTS: Project[] = [
  {
    id: "seed-navcore-x",
    slug: "navcore-x",
    title: "NavCore-X",
    subtitle: "Autonomous Mobile Robot Navigation Stack with 3D LiDAR SLAM & Sensor Fusion",
    category: "Robotics",
    status: "Completed",
    year: "2026",
    role: "Lead Robotics Engineer",
    featured: true,
    summary:
      "A modular ROS 2 Humble navigation stack fusing 3D LiDAR odometry, IMU, and wheel encoders via EKF for reliable GPS-denied indoor mapping and collision-free trajectory execution.",
    description: `## Problem & Motivation
Autonomous mobile robots operating in warehouses and research laboratories frequently lose localization accuracy in long featureless corridors, reflective surfaces, and tight dynamic aisles. Off-the-shelf navigation defaults often produce oscillatory steering and brittle recovery behavior.

## System Architecture
NavCore-X packages a clean, containerized ROS 2 Humble architecture split into four decoupled layers:
- **Perception Pipeline**: Real-time 3D LiDAR point-cloud voxel downsampling, outlier rejection, and ground-plane segmentation executing at 20 Hz on ARM64 hardware.
- **State Estimation**: Extended Kalman Filter (\`robot_localization\`) tightly fusing IMU angular rates, differential-drive wheel odometry, and scan-matching pose updates.
- **Planning & Control**: Global A* / Smac Planner coupled with a custom-tuned Model Predictive Path Integral (MPPI) local controller for smooth kinematic trajectories.
- **Validation Suite**: Automated regression testing across 40+ randomized Gazebo warehouse worlds with dynamic pedestrian obstacles.

## Outcomes & Impact
Compared against the baseline DWB local controller, NavCore-X reduced path oscillation by 38% in narrow 1.4 m aisles while achieving 98.6% collision-free mission completion across 120 simulated multi-goal runs — keeping embedded CPU load under 54%.`,
    techStack: ["ROS 2", "C++20", "Python", "Nav2", "LiDAR SLAM", "EKF", "Gazebo", "Docker"],
    metrics: [
      { label: "Localization Drift", value: "1.4 cm/10m" },
      { label: "Control Rate", value: "50 Hz" },
      { label: "Mission Success", value: "98.6%" },
    ],
    images: [
      {
        url: "/images/navcore-1.jpg",
        caption: "Autonomous mobile robot platform with spinning 3D LiDAR sweeping an indoor test bay.",
      },
      {
        url: "/images/navcore-2.png",
        caption: "Top-down SLAM point cloud occupancy map with smoothed MPPI trajectory and loop-closure keyframes.",
      },
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com" },
      { label: "ROS 2 Architecture Notes", url: "https://docs.ros.org" },
    ],
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    pdfUrl: "/samples/navcore-x-brief.pdf",
    pdfLabel: "Download Technical Brief (PDF)",
    createdAt: "2026-02-14T10:00:00.000Z",
    updatedAt: "2026-02-14T10:00:00.000Z",
  },
  {
    id: "seed-medseg-vit",
    slug: "medseg-vit",
    title: "MedSeg-ViT",
    subtitle: "Hybrid Vision Transformer Fine-Tuned for Low-Dose Volumetric CT Segmentation",
    category: "AI / ML",
    status: "Research Prototype",
    year: "2025",
    role: "ML Engineer & Researcher",
    featured: true,
    summary:
      "A hybrid Vision Transformer and CNN skip-connection architecture trained with mixed precision to segment volumetric low-dose CT scans with high boundary fidelity and fast ONNX inference.",
    description: `## Problem & Motivation
Low-dose CT imaging drastically reduces patient radiation exposure, but introduces quantum mottle and structural noise that degrade classical CNN segmentation boundaries on small anatomical structures.

## Training Methodology
MedSeg-ViT combines global self-attention with fine-grained spatial inductive bias:
- **Hybrid Encoder-Decoder**: Hierarchical shifted-window Vision Transformer encoder feeding multi-scale residual CNN skip connections to preserve sharp boundary contours.
- **Loss & Regularization**: Combined Dice + Focal Tversky objective tailored for severe foreground/background class imbalance, optimized via AdamW with cosine annealing and warmup.
- **Robustness Augmentations**: Synthetic low-dose Poisson/Gaussian noise injection, elastic deformations, and intensity windowing to simulate cross-scanner shift.
- **Reproducible Tracking**: Stratified 5-fold cross-validation tracked end-to-end with Weights & Biases artifact versioning.

## Results & Deployment
The final checkpoint reached a 0.918 mean Dice score (+4.3% over a tuned 2.5D UNet baseline) and exported cleanly to FP16 ONNX Runtime, achieving 42 ms inference per scan slab inside a 4.8 GB VRAM envelope.`,
    techStack: ["PyTorch", "Vision Transformers", "MONAI", "ONNX Runtime", "W&B", "CUDA", "Python"],
    metrics: [
      { label: "Mean Dice Score", value: "0.918" },
      { label: "Inference Latency", value: "42 ms" },
      { label: "VRAM Footprint", value: "4.8 GB" },
    ],
    images: [
      {
        url: "/images/medseg-1.jpg",
        caption: "Volumetric chest CT slice stack overlaid with predicted neural segmentation contours.",
      },
      {
        url: "/images/medseg-2.jpg",
        caption: "Conceptual visualization of hierarchical patch-grid self-attention relationships.",
      },
    ],
    links: [
      { label: "Model Repository", url: "https://github.com" },
      { label: "Experiment Dashboard", url: "https://wandb.ai" },
    ],
    videoUrl: "",
    pdfUrl: "/samples/medseg-vit-paper.pdf",
    pdfLabel: "Download Research Brief (PDF)",
    createdAt: "2025-11-08T10:00:00.000Z",
    updatedAt: "2025-11-08T10:00:00.000Z",
  },
  {
    id: "seed-kinemaedge",
    slug: "kinemaedge",
    title: "KinemaEdge",
    subtitle: "Real-Time 6-DOF Robotic Arm Grasp Pose Estimator on Embedded Edge Compute",
    category: "Edge AI",
    status: "Completed",
    year: "2025",
    role: "AI & Robotics Engineer",
    featured: true,
    summary:
      "A TensorRT-accelerated RGB-D perception network predicting collision-free 6-DOF robotic grasp poses at 29 FPS inside a 15W Jetson Orin Nano power envelope.",
    description: `## Problem & Motivation
Industrial pick-and-place cells need accurate grasp synthesis on novel geometric parts without tethering every manipulator to a power-hungry desktop workstation GPU.

## Engineering Approach
KinemaEdge connects domain-randomized synthetic training with optimized edge deployment:
- **Hybrid Data Engine**: Combined physically rendered synthetic depth scenes with calibrated workbench RGB-D captures to bridge the sim-to-real gap.
- **Compact Pose Network**: Lightweight feature-pyramid backbone predicting grasp quality heatmaps, approach angles, and parallel-jaw widths directly from aligned depth point clouds.
- **TensorRT Optimization**: Compiled into an FP16 TensorRT engine with fused pre/post-processing kernels, slashing binary footprint by 62% with under 0.6% precision delta.
- **Closed-Loop Control**: Direct ROS 2 topic bridge into MoveIt 2 inverse kinematics for smooth, collision-aware approach trajectories.

## Verified Benchmarks
Delivered consistent 29 FPS throughput (34 ms end-to-end latency) at 15W on Jetson Orin Nano and achieved a 94.2% first-attempt grasp success rate across unseen anodized metal test parts.`,
    techStack: ["PyTorch", "TensorRT", "ONNX", "MoveIt 2", "ROS 2", "OpenCV", "Jetson Orin"],
    metrics: [
      { label: "Edge Throughput", value: "29 FPS" },
      { label: "Grasp Success", value: "94.2%" },
      { label: "Power Budget", value: "15 W" },
    ],
    images: [
      {
        url: "/images/kinemaedge-1.jpg",
        caption: "6-DOF parallel-jaw robotic gripper executing laser-guided depth alignment over metal test blocks.",
      },
      {
        url: "/images/kinemaedge-2.jpg",
        caption: "3D point-cloud scene reconstruction with ranked orthogonal grasp pose axes.",
      },
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com" },
    ],
    videoUrl: "",
    pdfUrl: "/samples/kinemaedge-datasheet.pdf",
    pdfLabel: "Download Hardware Datasheet (PDF)",
    createdAt: "2025-07-22T10:00:00.000Z",
    updatedAt: "2025-07-22T10:00:00.000Z",
  },
];
