import type { BlogPostMetadata } from "./blogTypes";

export const thinking2Metadata: BlogPostMetadata = {
  slug: "ocean-hybrid-ai-thinking-2",
  date: "November 2026",
  readTime: "18 min read",
  title: {
    zh: "关于混合物理-AI海洋/大气模型的一些思考（2）",
    en: "Some Thoughts on Hybrid Physics-AI Ocean and Atmosphere Models (2)",
  },
  dek: {
    zh: "从三维可微海洋动力框架与守恒状态更新，到百日全状态预报和波数谱诊断。",
    en: "From three-dimensional differentiable ocean dynamics and conservative state updates to 100-day full-state forecasts and spectral diagnostics.",
  },
};

export const thinking3Metadata: BlogPostMetadata = {
  slug: "ocean-hybrid-ai-thinking-3",
  date: "November 2026",
  readTime: "18 min read",
  title: {
    zh: "关于混合物理-AI海洋/大气模型的一些思考（3）",
    en: "Some Thoughts on Hybrid Physics-AI Ocean and Atmosphere Models (3)",
  },
  dek: {
    zh: "分阶段在线训练、跨求解器梯度，以及高频耦合中温盐—斜压反馈与密度法向阻尼。",
    en: "Staged online training, gradients through the solver, and tracer–baroclinic feedback with density-normal damping under hourly coupling.",
  },
};

export const nondiff1Metadata: BlogPostMetadata = {
  slug: "when-physics-solvers-stop-being-differentiable-1",
  date: "November 2026",
  readTime: "15 min read",
  title: {
    zh: "当物理求解器不再可微（一）：可微分究竟意味着什么？",
    en: "When Physics Solvers Stop Being Differentiable (1): What Does Differentiability Mean?"
  },
  dek: {
    zh: "从离散伴随出发，看清长轨迹、纯前向求解器和硬阈值分别给梯度带来的困难。",
    en: "Why adjoints struggle with long trajectories, what a forward-only solver hides, and how a hard threshold changes the gradient."
  }
};

export const nondiff2Metadata: BlogPostMetadata = {
  slug: "when-physics-solvers-stop-being-differentiable-2",
  date: "November 2026",
  readTime: "10 min read",
  title: {
    zh: "当物理求解器不再可微（二）：叩响黑箱——FORGE 如何仅凭前向运行在线训练嵌入神经网络",
    en: "When Physics Solvers Stop Being Differentiable (2): Sounding the Black Box — How FORGE Trains Embedded Networks with Forward Runs Alone"
  },
  dek: {
    zh: "FORGE 通过扰动闭合输出测量物理响应，在四个二维方程和一个三维海洋模式中训练嵌入网络。",
    en: "How FORGE measures the response to closure perturbations and trains embedded networks in four two-dimensional PDEs and a three-dimensional ocean model."
  }
};

export const nondiff3Metadata: BlogPostMetadata = {
  slug: "when-physics-solvers-stop-being-differentiable-3",
  date: "November 2026",
  readTime: "11 min read",
  title: {
    zh: "当物理求解器不再可微（三）：抛一枚硬币——EventFlip 如何穿过物理仿真器的硬开关计算梯度",
    en: "When Physics Solvers Stop Being Differentiable (3): Flipping a Coin — How EventFlip Computes Gradients through Hard Switches"
  },
  dek: {
    zh: "EventFlip 从存档点翻转一个开关，重跑原仿真器，直接测量这次决定如何改变后续损失。",
    en: "How replaying one decision in the original simulator reveals the downstream loss a fixed-switch gradient misses."
  }
};

export const blogIndex: BlogPostMetadata[] = [
  nondiff3Metadata,
  nondiff2Metadata,
  nondiff1Metadata,
  thinking3Metadata,
  thinking2Metadata,
  {
    slug: "ocean-hybrid-ai-thinking-1",
    date: "June 1, 2026",
    readTime: "12 min read",
    title: {
      zh: "关于混合物理-AI海洋/大气模型的一些思考（1）",
      en: "Some Thoughts on Hybrid Physics-AI Ocean and Atmosphere Models (1)",
    },
    dek: {
      zh: "一篇关于海洋模拟、物理模型、数据驱动方法、在线训练和可微分动力核心的阶段性学习笔记。",
      en: "A working note on ocean simulation, physical models, data-driven methods, online training, and dynamical cores.",
    },
  },
];
