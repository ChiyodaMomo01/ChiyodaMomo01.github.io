export type Publication = {
  title: string;
  authors: string;
  venue: string;
  date: string;
  role: "First author" | "Co-first author" | "Co-first author and co-corresponding author" | "Co-author";
  summary: string;
  links: { label: string; url: string }[];
  image?: string;
  imageStatus?: string;
};

export const publications: Publication[] = [
  {
    title: "Flipping the Coins: Training Physical Simulators through Hard Switches",
    authors: "Tianrun Gao, Ruiqi Feng, Haomin Wen, Tailin Wu, Liangqiong Qu, Xiaomeng Huang, Ruiqi Shu",
    venue: "arXiv preprint arXiv:2611.33716",
    date: "2026",
    role: "Co-first author and co-corresponding author",
    summary: "EventFlip trains physical simulators with hard switches by replaying a trajectory after flipping a near-threshold switch. The change in loss between the two runs supplies the jump term missing from the ordinary path gradient.",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2611.33716" },
      { label: "PDF", url: "https://arxiv.org/pdf/2611.33716v1" },
    ],
    image: "/images/publications/eventflip-figure-2.png",
  },
  {
    title: "Sounding the Black Box: Online Training of Embedded Neural Networks in Forward-Only Physical Simulators",
    authors: "Ruiqi Shu, Tianrun Gao, Haomin Wen, Xiaomeng Huang",
    venue: "arXiv preprint arXiv:2611.31964",
    date: "2026",
    role: "First author",
    summary: "FORGE trains neural networks embedded in physical simulators using only forward runs. It estimates how changes in network outputs affect later simulation steps and uses that response to reduce trajectory error.",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2611.31964" },
      { label: "PDF", url: "https://arxiv.org/pdf/2611.31964" },
      { label: "GitHub", url: "https://github.com/ChiyodaMomo01/FORGE" },
    ],
    image: "/images/publications/forge-figure-2.png",
  },
  {
    title: "New Wine in an Old Bottle – NeuralPOM: A Hybrid Ocean Forecast Model with Differentiable Dynamics and Staged Learning",
    authors: "Ruiqi Shu, Guangliang Liu, Ruijian Gou, Tianrun Gao, Haomin Wen, Hao Li, Xiaomeng Huang",
    venue: "arXiv preprint arXiv:2611.02460",
    date: "2026",
    role: "First author",
    summary: "A hybrid ocean forecast model that couples differentiable Princeton Ocean Model dynamics with conservation-constrained neural corrections through three stages of training.",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2611.02460" },
      { label: "PDF", url: "https://arxiv.org/pdf/2611.02460" },
      { label: "GitHub", url: "https://github.com/ChiyodaMomo01/NeuralPOM" },
    ],
    image: "/images/publications/neuralpom.png",
  },
  {
    title: "HybridOM: Hybrid Physics-Based and Data-Driven Global Ocean Modeling with Efficient Spatial Downscaling [ICML 2026, CCF-A]",
    authors: "Ruiqi Shu, Xiaohui Zhong, Qiusheng Huang, Ruijian Gou, Tianrun Gao, Hao Li, Xiaomeng Huang",
    venue: "Accepted by ICML 2026 (CCF-A)",
    date: "2026",
    role: "First author",
    summary: "A hybrid physics-based and data-driven framework for global ocean modeling with efficient spatial downscaling.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2602.00598" }],
    image: "/images/publications/hybridom.png",
  },
  {
    title: "NeuralOM: Neural Ocean Model for Subseasonal-to-Seasonal Simulation [AAAI 2026, CCF-A]",
    authors:
      "Yuan Gao, Hao Wu, Fan Xu, Yanfei Xiang, Ruijian Gou, Ruiqi Shu, Qingsong Wen, Xian Wu, Kun Wang, Xiaomeng Huang",
    venue: "AAAI 2026 (CCF-A), pp. 14756-14764",
    date: "2026",
    role: "Co-author",
    summary: "A neural ocean model for stable subseasonal-to-seasonal ocean simulation with multi-scale interactive graph modeling.",
    links: [
      { label: "DBLP", url: "https://dblp.org/rec/conf/aaai/GaoWXXGSWWWH26" },
      { label: "arXiv", url: "https://arxiv.org/abs/2505.21020" },
      { label: "Code", url: "https://github.com/YuanGao-YG/NeuralOM" },
    ],
    image: "/images/publications/neuralom.png",
  },
  {
    title: "An Exterior-Embedding Neural Operator Framework for Preserving Conservation Laws [KDD 2026 Research Track, CCF-A]",
    authors: "Huanshuo Dong, Hong Wang, Hao Wu, Zhiwei Zhuang, Xuanze Yang, Ruiqi Shu, Yuan Gao, Xiaomeng Huang",
    venue: "Accepted by KDD 2026 Research Track (CCF-A)",
    date: "2026",
    role: "Co-author",
    summary: "A neural operator framework designed to preserve conservation laws through exterior embedding.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2511.16573" }],
    image: "/images/publications/exterior-embedding-neural-operator.png",
  },
  {
    title: "Ocean-E2E: Hybrid Physics-Based and Data-Driven Global Forecasting of Extreme Marine Heatwaves with End-to-End Neural Assimilation [KDD 2026, Oral]",
    authors: "Ruiqi Shu, Yuan Gao, Hao Wu, Ruijian Gou, Kun Wang, Yanfei Xiang, Fan Xu, Qingsong Wen, Xiaomeng Huang",
    venue: "KDD 2026, Oral",
    date: "2026",
    role: "First author",
    summary: "Hybrid physics-based and data-driven forecasting of extreme marine heatwaves with end-to-end neural assimilation.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2505.22071" }],
    image: "/images/publications/ocean-e2e.png",
  },
  {
    title: "OneForecast: A Universal Framework for Global and Regional Weather Forecasting [ICML 2025, CCF-A]",
    authors:
      "Yuan Gao, Hao Wu, Ruiqi Shu, Huanshuo Dong, Fan Xu, Rui Ray Chen, Yibo Yan, Qingsong Wen, Xuming Hu, Kun Wang, Jiahao Wu, Qing Li, Hui Xiong, Xiaomeng Huang",
    venue: "ICML 2025 (CCF-A), PMLR 267:18658-18697",
    date: "2025",
    role: "Co-first author",
    summary: "A global-regional nested forecasting framework that unifies weather prediction across spatial scales.",
    links: [
      { label: "PMLR", url: "https://proceedings.mlr.press/v267/gao25r.html" },
      { label: "OpenReview", url: "https://openreview.net/forum?id=9xGSeVolcN" },
      { label: "arXiv", url: "https://arxiv.org/abs/2502.00338" },
      { label: "Code", url: "https://github.com/YuanGao-YG/OneForecast" },
    ],
    image: "/images/publications/oneforecast.png",
  },
  {
    title: "Advanced forecasts of global extreme marine heatwaves through a physics-guided data-driven approach [ERL 2025]",
    authors: "Ruiqi Shu, Hao Wu, Yuan Gao, Fanghua Xu, Ruijian Gou, Wei Xiong, Xiaomeng Huang",
    venue: "Environmental Research Letters, 20(4), 044030",
    date: "Mar 2025",
    role: "First author",
    summary: "A physics-guided deep learning framework for ten-day global extreme marine heatwave forecasting.",
    links: [
      { label: "DOI", url: "https://doi.org/10.1088/1748-9326/adbddd" },
      { label: "arXiv", url: "https://arxiv.org/abs/2412.15532" },
    ],
    image: "/images/publications/advanced-marine-heatwaves.jpg",
  },
  {
    title: "Impact of Downwelling-Favorable Winds on Eddy Formation in the West Greenland Current [JPO 2025]",
    authors: "Ruiqi Shu, Ruijian Gou, Clark Pennelly, Yaocheng Deng, Lixin Wu, Ke Xiao, Yitian Huang, Paul G. Myers",
    venue: "Journal of Physical Oceanography, 55(2), 191-201",
    date: "2025",
    role: "First author",
    summary: "A study of subarctic ocean dynamics and wind-driven eddy formation in the West Greenland Current.",
    links: [{ label: "DOI", url: "https://doi.org/10.1175/JPO-D-24-0053.1" }],
    image: "/images/publications/impact-downwelling.jpg",
  },
  {
    title: "Advancing Ocean State Estimation with efficient and scalable AI",
    authors: "Yanfei Xiang, Yuan Gao, Hao Wu, Quan Zhang, Ruiqi Shu, Xiao Zhou, Xian Wu, Xiaomeng Huang",
    venue: "arXiv preprint arXiv:2511.06041",
    date: "2025",
    role: "Co-author",
    summary: "An AI-driven ocean data assimilation framework for efficient, scalable, high-resolution ocean state estimation.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2511.06041" }],
    image: "/images/publications/advancing-ocean-state-estimation.png",
  },
  {
    title: "Cracking the Code of Arctic Sea Ice: Why Models Fail to Predict Its Retreat?",
    authors: "Ruijian Gou, Gerrit Lohmann, Deliang Chen, Shiming Xu, Ruiqi Shu, Shaoqing Zhang, Lixin Wu",
    venue: "arXiv preprint arXiv:2511.04961",
    date: "2025",
    role: "Co-author",
    summary: "An analysis of why current models struggle to predict Arctic sea-ice retreat.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2511.04961" }],
    image: "/images/publications/cracking-the-code.png",
  },
  {
    title: "Advanced long-term earth system forecasting by learning the small-scale nature",
    authors:
      "Hao Wu, Yuan Gao, Ruiqi Shu, Kun Wang, Ruijian Gou, Chuhan Wu, Xinliang Liu, Juncai He, Shuhao Cao, Junfeng Fang, Xingjian Shi, Feng Tao, Qi Song, Shengxuan Ji, Yanfei Xiang, Yuze Sun, Jiahao Li, Fan Xu, Huanshuo Dong, Haixin Wang, Fan Zhang, Penghao Zhao, Xian Wu, Qingsong Wen, Deliang Chen, Xiaomeng Huang",
    venue: "arXiv preprint arXiv:2505.19432",
    date: "2025",
    role: "Co-first author",
    summary: "Long-term Earth system forecasting by representing small-scale dynamics in data-driven models.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2505.19432" }],
    image: "/images/publications/advanced-long-term-earth-system-forecasting.png",
  },
  {
    title: "Turb-L1: Achieving Long-term Turbulence Tracing By Tackling Spectral Bias",
    authors: "Hao Wu, Yuan Gao, Ruiqi Shu, Zean Han, Fan Xu, Zhihong Zhu, Qingsong Wen, Xian Wu, Kun Wang, Xiaomeng Huang",
    venue: "arXiv preprint arXiv:2505.19038",
    date: "2025",
    role: "Co-first author",
    summary: "A long-term turbulence tracing method designed to reduce spectral bias.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2505.19038" }],
    image: "/images/publications/turb-l1.png",
  },
  {
    title: "BeamVQ: Beam Search with Vector Quantization to Mitigate Data Scarcity in Physical Spatiotemporal Forecasting",
    authors:
      "Weiyan Wang, Xingjian Shi, Ruiqi Shu, Yuan Gao, Rui Ray Chen, Kun Wang, Fan Xu, Jinbao Xue, Shuaipeng Li, Yangyu Tao, Di Wang, Hao Wu, Xiaomeng Huang",
    venue: "arXiv preprint arXiv:2502.18925",
    date: "2025",
    role: "Co-author",
    summary: "A data augmentation approach for physical spatiotemporal forecasting under data scarcity.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2502.18925" }],
    image: "/images/publications/beamvq.png",
  },
];
