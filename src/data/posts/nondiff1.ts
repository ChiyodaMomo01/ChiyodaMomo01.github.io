import type { BlogPost } from "../blogTypes";
import { nondiff1Metadata } from "../blogIndex";

const references = [
  "Um, K., Brand, R., Fei, Y. R., Holl, P., & Thuerey, N. (2020). Solver-in-the-Loop: Learning from Differentiable Physics to Interact with Iterative PDE-Solvers. *Advances in Neural Information Processing Systems*, 33, 6111–6122. https://arxiv.org/abs/2007.00016",
  "Kochkov, D., Yuval, J., Langmore, I., et al. (2024). Neural general circulation models for weather and climate. *Nature*, 632(8027), 1060–1066. https://doi.org/10.1038/s41586-024-07744-y",
  "Pontryagin, L. S., Boltyanskii, V. G., Gamkrelidze, R. V., & Mishchenko, E. F. (1962). *The Mathematical Theory of Optimal Processes*. Interscience Publishers / John Wiley & Sons.",
  "Lions, J. L. (1971). *Optimal Control of Systems Governed by Partial Differential Equations*. Springer-Verlag. https://doi.org/10.1007/978-3-642-65024-6",
  "Linnainmaa, S. (1976). Taylor expansion of the accumulated rounding error. *BIT Numerical Mathematics*, 16(2), 146–160. https://doi.org/10.1007/BF01931367",
  "Tarantola, A. (1984). Inversion of seismic reflection data in the acoustic approximation. *Geophysics*, 49(8), 1259–1266. https://doi.org/10.1190/1.1441754",
  "Talagrand, O., & Courtier, P. (1987). Variational assimilation of meteorological observations with the adjoint vorticity equation. I: Theory. *Quarterly Journal of the Royal Meteorological Society*, 113(478), 1311–1328. https://doi.org/10.1002/qj.49711347812",
  "Courtier, P., Thépaut, J.-N., & Hollingsworth, A. (1994). A strategy for operational implementation of 4D-Var, using an incremental approach. *Quarterly Journal of the Royal Meteorological Society*, 120(519), 1367–1387. https://doi.org/10.1002/qj.49712051912",
  "Heimbach, P., Hill, C., & Giering, R. (2005). An efficient exact adjoint of the parallel MIT General Circulation Model, generated via automatic differentiation. *Future Generation Computer Systems*, 21(8), 1356–1371. https://doi.org/10.1016/j.future.2004.11.010",
  "Jameson, A. (1988). Aerodynamic design via control theory. *Journal of Scientific Computing*, 3(3), 233–260. https://doi.org/10.1007/BF01061285",
  "Kochkov, D., Smith, J. A., Alieva, A., Wang, Q., Brenner, M. P., & Hoyer, S. (2021). Machine learning–accelerated computational fluid dynamics. *Proceedings of the National Academy of Sciences*, 118(21), e2101784118. https://doi.org/10.1073/pnas.2101784118",
  "Hu, Y., Anderson, L., Li, T.-M., et al. (2020). DiffTaichi: Differentiable Programming for Physical Simulation. *International Conference on Learning Representations*. https://arxiv.org/abs/1910.00935",
  "Xue, T., Liao, S., Gan, Z., et al. (2023). JAX-FEM: A differentiable GPU-accelerated 3D finite element solver for automatic inverse design and mechanistic data science. *Computer Physics Communications*, 291, 108802. https://doi.org/10.1016/j.cpc.2023.108802",
  "Schoenholz, S. S., & Cubuk, E. D. (2020). JAX M.D.: A Framework for Differentiable Physics. *Advances in Neural Information Processing Systems*, 33, 11428–11441. https://arxiv.org/abs/1912.04232",
  "Shen, C., Appling, A. P., Gentine, P., et al. (2023). Differentiable modelling to unify machine learning and physical models for geosciences. *Nature Reviews Earth & Environment*, 4(8), 552–567. https://doi.org/10.1038/s43017-023-00450-9",
  "Griewank, A., & Walther, A. (2008). *Evaluating Derivatives: Principles and Techniques of Algorithmic Differentiation* (2nd ed.). SIAM. https://doi.org/10.1137/1.9780898717761",
  "Frezat, H., Le Sommer, J., Fablet, R., Balarac, G., & Lguensat, R. (2022). A Posteriori Learning for Quasi-Geostrophic Turbulence Parametrization. *Journal of Advances in Modeling Earth Systems*, 14(11), e2022MS003124. https://doi.org/10.1029/2022MS003124",
  "Li, L., Hoyer, S., Pederson, R., et al. (2021). Kohn-Sham Equations as Regularizer: Building Prior Knowledge into Machine-Learned Physics. *Physical Review Letters*, 126(3), 036401. https://doi.org/10.1103/PhysRevLett.126.036401",
  "Blondel, M., Berthet, Q., Cuturi, M., et al. (2022). Efficient and Modular Implicit Differentiation. *Advances in Neural Information Processing Systems*, 35, 5230–5242. https://arxiv.org/abs/2105.15183",
  "Hascoët, L., & Pascual, V. (2013). The Tapenade Automatic Differentiation Tool: Principles, Model, and Specification. *ACM Transactions on Mathematical Software*, 39(3), Article 20. https://doi.org/10.1145/2450153.2450158",
  "Moses, W. S., & Churavy, V. (2020). Instead of Rewriting Foreign Code for Machine Learning, Automatically Synthesize Fast Gradients. *Advances in Neural Information Processing Systems*, 33, 12472–12485.",
  "Moses, W. S., Narayanan, S. H. K., Paehler, L., et al. (2022). Scalable Automatic Differentiation of Multiple Parallel Paradigms through Compiler Augmentation. *Proceedings of SC22*. https://doi.org/10.1109/SC41404.2022.00065",
  "Hückelheim, J., Menon, H., Moses, W. S., Christianson, B., Hovland, P., & Hascoët, L. (2024). A taxonomy of automatic differentiation pitfalls. *WIREs Data Mining and Knowledge Discovery*, 14(6), e1555. https://doi.org/10.1002/widm.1555",
  "Griewank, A., & Walther, A. (2000). Algorithm 799: Revolve: An implementation of checkpointing for the reverse or adjoint mode of computational differentiation. *ACM Transactions on Mathematical Software*, 26(1), 19–45. https://doi.org/10.1145/347837.347846",
  "Gholami, A., Keutzer, K., & Biros, G. (2019). ANODE: Unconditionally Accurate Memory-Efficient Gradients for Neural ODEs. *Proceedings of IJCAI 2019*. https://arxiv.org/abs/1902.10298",
  "Lea, D. J., Allen, M. R., & Haine, T. W. N. (2000). Sensitivity analysis of the climate of a chaotic system. *Tellus A*, 52(5), 523–532. https://doi.org/10.3402/tellusa.v52i5.12283",
  "Metz, L., Freeman, C. D., Schoenholz, S. S., & Kachman, T. (2021). Gradients are Not All You Need. *arXiv preprint*, arXiv:2111.05803. https://arxiv.org/abs/2111.05803",
  "Wang, Q., Hu, R., & Blonigan, P. J. (2014). Least squares shadowing sensitivity analysis of chaotic limit cycle oscillations. *Journal of Computational Physics*, 267, 210–224. https://doi.org/10.1016/j.jcp.2014.03.002",
  "Ni, A., & Wang, Q. (2017). Sensitivity analysis on chaotic dynamical systems by Non-Intrusive Least Squares Shadowing (NILSS). *Journal of Computational Physics*, 347, 56–77. https://doi.org/10.1016/j.jcp.2017.06.033",
  "List, B., Chen, L.-W., Bali, K., & Thuerey, N. (2025). Differentiability in unrolled training of neural physics simulators on transient dynamics. *Computer Methods in Applied Mechanics and Engineering*, 433, 117441. https://doi.org/10.1016/j.cma.2024.117441",
  "Spall, J. C. (1992). Multivariate stochastic approximation using a simultaneous perturbation gradient approximation. *IEEE Transactions on Automatic Control*, 37(3), 332–341. https://doi.org/10.1109/9.119632",
  "Hansen, N., & Ostermeier, A. (2001). Completely Derandomized Self-Adaptation in Evolution Strategies. *Evolutionary Computation*, 9(2), 159–195. https://doi.org/10.1162/106365601750190398",
  "Salimans, T., Ho, J., Chen, X., Sidor, S., & Sutskever, I. (2017). Evolution Strategies as a Scalable Alternative to Reinforcement Learning. *arXiv preprint*, arXiv:1703.03864. https://arxiv.org/abs/1703.03864",
  "Nesterov, Y., & Spokoiny, V. (2017). Random Gradient-Free Minimization of Convex Functions. *Foundations of Computational Mathematics*, 17(2), 527–566. https://doi.org/10.1007/s10208-015-9296-2",
  "Liu, C., Xiao, Q., & Wang, B. (2008). An Ensemble-Based Four-Dimensional Variational Data Assimilation Scheme. Part I: Technical Formulation and Preliminary Test. *Monthly Weather Review*, 136(9), 3363–3373. https://doi.org/10.1175/2008MWR2312.1",
  "Iglesias, M. A., Law, K. J. H., & Stuart, A. M. (2013). Ensemble Kalman methods for inverse problems. *Inverse Problems*, 29(4), 045001. https://doi.org/10.1088/0266-5611/29/4/045001",
  "Lopez-Gomez, I., Christopoulos, C., Langeland Ervik, H. L., Dunbar, O. R. A., Cohen, Y., & Schneider, T. (2022). Training physics-based machine-learning parameterizations with gradient-free ensemble Kalman methods. *Journal of Advances in Modeling Earth Systems*, 14(8), e2022MS003105. https://doi.org/10.1029/2022MS003105",
  "Novati, G., de Laroussilhe, H. L., & Koumoutsakos, P. (2021). Automating turbulence modelling by multi-agent reinforcement learning. *Nature Machine Intelligence*, 3, 87–96. https://doi.org/10.1038/s42256-020-00272-0",
  "Bae, H. J., & Koumoutsakos, P. (2022). Scientific multi-agent reinforcement learning for wall-models of turbulent flows. *Nature Communications*, 13, 1443. https://doi.org/10.1038/s41467-022-28957-7",
  "von Bassewitz, J.-P., Kaltenbach, S., & Koumoutsakos, P. (2025). Closure Discovery for Coarse-Grained Partial Differential Equations Using Grid-based Reinforcement Learning. *Proceedings of the Conference on Parsimony and Learning (PMLR)*, 280, 960–984. https://arxiv.org/abs/2402.00972",
  "Frezat, H., Fablet, R., Balarac, G., & Le Sommer, J. (2026). Gradient-free online learning of subgrid-scale dynamics with neural emulators. *Journal of Advances in Modeling Earth Systems*, 18(8), e2023MS004140. https://doi.org/10.1029/2023MS004140",
  "Ouala, S., Chapron, B., Collard, F., Gaultier, L., & Fablet, R. (2024). Online calibration of deep learning sub-models for hybrid numerical modeling systems. *Communications Physics*, 7, 402. https://doi.org/10.1038/s42005-024-01880-7",
  "Wright, L. G., Onodera, T., Stein, M. M., et al. (2022). Deep physical neural networks trained with backpropagation. *Nature*, 601(7894), 549–555. https://doi.org/10.1038/s41586-021-04223-6",
  "Levine, S., & Abbeel, P. (2014). Learning Neural Network Policies with Guided Policy Search under Unknown Dynamics. *Advances in Neural Information Processing Systems*, 27, 1071–1079.",
  "Gong, W.-B., & Ho, Y.-C. (1987). Smoothed (conditional) perturbation analysis of discrete-event dynamic systems. *IEEE Transactions on Automatic Control*, AC-32(10), 858–866. https://doi.org/10.1109/TAC.1987.1104464",
  "Li, T.-M., Aittala, M., Durand, F., & Lehtinen, J. (2018). Differentiable Monte Carlo Ray Tracing through Edge Sampling. *ACM Transactions on Graphics*, 37(6), Article 222. https://doi.org/10.1145/3272127.3275109",
  "Loubet, G., Holzschuch, N., & Jakob, W. (2019). Reparameterizing Discontinuous Integrands for Differentiable Rendering. *ACM Transactions on Graphics*, 38(6), Article 228. https://doi.org/10.1145/3355089.3356510",
  "Bangaru, S. P., Li, T.-M., & Durand, F. (2020). Unbiased Warped-Area Sampling for Differentiable Rendering. *ACM Transactions on Graphics*, 39(6), Article 245. https://doi.org/10.1145/3414685.3417833",
  "Kong, N. J., Payne, J. J., Zhu, J., & Johnson, A. M. (2024). Saltation Matrices: The Essential Tool for Linearizing Hybrid Dynamical Systems. *Proceedings of the IEEE*, 112(6), 585–608. https://doi.org/10.1109/JPROC.2024.3440211",
  "Chen, R. T. Q., Amos, B., & Nickel, M. (2021). Learning Neural Event Functions for Ordinary Differential Equations. *International Conference on Learning Representations*. https://arxiv.org/abs/2011.03902",
  "Howell, T. A., Le Cleac'h, S., Brüdigam, J., et al. (2022). Dojo: A Differentiable Physics Engine for Robotics. *arXiv preprint*, arXiv:2203.00806. https://arxiv.org/abs/2203.00806",
  "Suh, H. J. T., Simchowitz, M., Zhang, K., & Tedrake, R. (2022). Do Differentiable Simulators Give Better Policy Gradients? *Proceedings of the 39th International Conference on Machine Learning (PMLR)*, 162, 20668–20696. https://arxiv.org/abs/2202.00817",
  "Duchi, J. C., Bartlett, P. L., & Wainwright, M. J. (2012). Randomized Smoothing for Stochastic Optimization. *SIAM Journal on Optimization*, 22(2), 674–701. https://doi.org/10.1137/110831659",
  "Giles, M. B., & Pierce, N. A. (2001). Analytic adjoint solutions for the quasi-one-dimensional Euler equations. *Journal of Fluid Mechanics*, 426, 327–345. https://doi.org/10.1017/S0022112000002366",
  "Ulbrich, S. (2002). A Sensitivity and Adjoint Calculus for Discontinuous Solutions of Hyperbolic Conservation Laws with Source Terms. *SIAM Journal on Control and Optimization*, 41(3), 740–797. https://doi.org/10.1137/S0363012900370764",
  "Clark, M. P., & Kavetski, D. (2010). Ancient numerical daemons of conceptual hydrological modeling: 1. Fidelity and efficiency of time stepping schemes. *Water Resources Research*, 46(10), W10510. https://doi.org/10.1029/2009WR008894",
  "Song, Y., Knoben, W. J. M., Clark, M. P., et al. (2024). When ancient numerical demons meet physics-informed machine learning: adjoint-based gradients for implicit differentiable modeling. *Hydrology and Earth System Sciences*, 28(13), 3051–3077. https://doi.org/10.5194/hess-28-3051-2024",
  "Seo, J. (2026). TokaGrad: End-to-end differentiable tokamak simulator for L-to-H full scenario optimization. *arXiv preprint*, arXiv:2607.09088. https://arxiv.org/abs/2607.09088",
  "Jang, E., Gu, S., & Poole, B. (2017). Categorical Reparameterization with Gumbel-Softmax. *International Conference on Learning Representations*. https://arxiv.org/abs/1611.01144",
  "Bengio, Y., Léonard, N., & Courville, A. (2013). Estimating or Propagating Gradients Through Stochastic Neurons for Conditional Computation. *arXiv preprint*, arXiv:1308.3432. https://arxiv.org/abs/1308.3432",
  "Arya, G., Schauer, M., Schäfer, F., & Rackauckas, C. (2022). Automatic Differentiation of Programs with Discrete Randomness. *Advances in Neural Information Processing Systems*, 35, 10435–10447. https://arxiv.org/abs/2210.08572",
  "Kreikemeyer, J. N., & Andelfinger, P. (2023). Smoothing Methods for Automatic Differentiation Across Conditional Branches. *IEEE Access*, 11, 143190–143211. https://doi.org/10.1109/ACCESS.2023.3342136"
];

export const nondiff1: BlogPost = {
  ...nondiff1Metadata,
  content: {
    zh: [
      {
        "type": "paragraph",
        "text": "在上一组海洋预测笔记里，我们把普林斯顿海洋模式重写成了可微的 NeuralPOM，让未来几步的预报误差穿过物理方程往回传，在线训练嵌入其中的神经网络。那套做法之所以跑得通，前提是我们亲手重写了整个求解器，而且海洋原始方程的每一步更新都足够光滑。"
      },
      {
        "type": "paragraph",
        "text": "走出这个理想前提，现实里很快会碰上两类棘手情况。一类在软件层面：科学计算里大量用过几十年的气候、海洋、流体或分子动力学程序，很难拆开重写进深度学习框架，通常只能作为外部程序来调用——给初态，跑前向，拿结果，它不会吐出反向传播所需的导数。另一类在物理本身：像输电线路过载跳闸、可燃气体达到燃点起爆、神经元跨过阈值放电，状态一过临界线，系统规则就突然切换。即便连续方程本身处处可微，固定当前开关状态算出来的局部斜率，也看不到开关翻面时损失突然跳上另一个台阶的那一截变化。"
      },
      {
        "type": "heading",
        "text": "从最优控制到伴随方法"
      },
      {
        "type": "paragraph",
        "text": "用导数去调物理系统，比现代深度学习早了半个多世纪。二十世纪六七十年代，Pontryagin 一派奠定了常微分方程的最优控制理论[3]，Lions 把它推广到偏微分方程[4]，Linnainmaa 则写出了反向自动微分的完整算法[5]。之后几十年里，这套伴随思想在各门物理学科里各自落地（图 1a）：地震学里，Tarantola 用正向波场和伴随波场构造全波形反演的梯度[6]；气象海洋预报靠切线性与伴随模式做四维变分同化（4D-Var），吸收整个时间窗里的观测[7,8]，MITgcm 借助源码转换工具自动生成了并行海洋环流模式的伴随代码[9]；空气动力学里，Jameson 用一次线性伴随求解，就能算出气动目标对大量机翼形状控制点的灵敏度[10]。近几年在流体、固体力学、分子动力学、量子化学和气候模拟里兴起的可微框架（如 Solver-in-the-Loop、JAX-CFD、DiffTaichi、JAX-FEM、JAX M.D.、NeuralGCM）[1,2,11–14]，本质上是把这条伴随传统和深度神经网络接在了一起[15]。"
      },
      {
        "type": "image",
        "alt": "可微物理的六十年跨学科脉络与廉价梯度定理",
        "caption": "图 1：可微物理的发展脉络与反向模式的计算成本。（a）从最优控制与反向自动微分出发，伴随法先后在地震、气象海洋、航空气动与编译级自动微分工具中落地，并延续至现代可微物理与隐式微分框架。（b）按典型开销估计（单次反向遍历约相当于 $2.5$–$5$ 次前向计算），获取标量损失对 $p$ 个参数的完整梯度时，逐坐标中心差分（图中红线，共 $2p$ 次前向评估）与前向切线性模式（$O(p)$）随 $p$ 线性增长，反向模式自动微分保持在单次前向的常数倍。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-1/fig1_ad_lineage_and_scaling.png",
        "width": 6000,
        "height": 2850
      },
      {
        "type": "paragraph",
        "text": "多参数问题离不了反向模式，道理很直接：计算量随参数个数的增长方式完全不同。设仿真器把 $p$ 维参数 $\\theta \\in \\mathbb{R}^p$ 映射成标量损失 $J(\\theta) \\in \\mathbb{R}$。如果对每个参数分量逐一做中心有限差分，算出完整梯度 $\\nabla_\\theta J$ 要跑 $2p$ 遍前向；前向切线性模式同样要沿 $p$ 个方向各推一遍，开销也是 $O(p)$。反向模式自动微分（也就是离散伴随）反过来从标量损失往回推一趟，一次就能同时拿到全部 $p$ 个偏导数[16]。按基本算术运算量来算，把一次前向计算和一次梯度计算的开销记作 $\\operatorname{ops}(J)$ 和 $\\operatorname{ops}(\\nabla_\\theta J)$，总存在与参数维数 $p$ 无关的常数 $\\omega$，使得"
      },
      {
        "type": "equation",
        "text": "\\operatorname{ops}(\\nabla_\\theta J) \\le \\omega \\cdot \\operatorname{ops}(J)."
      },
      {
        "type": "paragraph",
        "text": "传统物理模式调参通常只动几十个经验系数，有限差分慢归慢，总还能算完；换成几万乃至几百万权重的神经网络后，逐个参数试探在算力上便彻底不可行（图 1b）。"
      },
      {
        "type": "paragraph",
        "text": "把闭合网络放进时间步进模式里，反向伴随还有第二层不可替代的作用。设离散时间步为 $t = 0, \\dots, T-1$，物理状态为 $q_t$，闭合输出为 $a_t = G_\\theta(q_t)$，物理步进映射为 $q_{t+1} = \\mathcal{M}(q_t, a_t)$。固定初态 $q_0$，记第 $t$ 步损失为 $\\ell_t(q_t)$（约定 $\\ell_0 \\equiv 0$），含 $T$ 步的时间窗总损失为 $J(\\theta) = \\sum_{t=1}^{T}\\ell_t(q_t)$。令列向量 $\\lambda_t$ 表示第 $t$ 步状态对应的伴随变量，从最后一步 $\\lambda_T = \\nabla_{q_T}\\ell_T(q_T)$ 倒着往回推，就得到离散伴随递推与总梯度："
      },
      {
        "type": "equation",
        "text": "\\begin{aligned}\n\\lambda_t &= \\left(\\frac{\\partial \\mathcal{M}}{\\partial q_t} + \\frac{\\partial \\mathcal{M}}{\\partial a_t}\\frac{\\partial G_\\theta}{\\partial q_t}\\right)^{\\!\\top}\\lambda_{t+1} + \\nabla_{q_t}\\ell_t(q_t), \\qquad t = T-1, \\dots, 1, \\\\\n\\nabla_\\theta J(\\theta) &= \\sum_{t=0}^{T-1}\\left(\\frac{\\partial G_\\theta(q_t)}{\\partial\\theta}\\right)^{\\!\\top}\\left(\\frac{\\partial \\mathcal{M}(q_t,a_t)}{\\partial a_t}\\right)^{\\!\\top}\\lambda_{t+1}.\n\\end{aligned}"
      },
      {
        "type": "paragraph",
        "text": "离线单步监督和在线闭环训练的分水岭就在这条递推里[1,17]。离线监督只对着参考轨迹拟合眼前这一步的倾向，压根不管后面会发生什么；哪怕在多步滚动轨迹上算总损失，只要手动截断跨步物理梯度，网络也只顾得上眼前这一步的修正。只有把 $\\lambda_{t+1}$ 一路反推回去，后面几步才暴露出来的误差，才能沿着求解器的线性化响应传回前面的闭合输出。"
      },
      {
        "type": "paragraph",
        "text": "物理求解器里还常见另一类计算——隐式求解，比如不可压流动里的压力泊松投影、有限元静力平衡[13]，或者量子化学里的 Kohn–Sham 自洽场迭代[18]。设收敛解 $q^*(\\theta)$ 满足残差方程 $R(q^*(\\theta), \\theta) = 0$。只要残差 $R$ 在解附近光滑、且对状态的雅可比 $\\partial R/\\partial q^*$ 可逆，隐式函数定理就允许我们跳过内部几百次迭代的计算图，直接在收敛点 $q^*$ 处解一次线性伴随方程，拿到隐式导数[19]。"
      },
      {
        "type": "heading",
        "text": "伴随方法在物理模拟中的三道边界"
      },
      {
        "type": "paragraph",
        "text": "方程本身光滑，并不意味着伴随梯度在真实科研和业务计算里总能顺手拿到，更不意味着拿到以后就一定好用。实际落地时，往往会撞上三道具体边界。"
      },
      {
        "type": "paragraph",
        "text": "第一道是旧代码的工程代价。面向传统 Fortran 和 C/C++ 求解器，学界发展出了源码转换工具 Tapenade[20]，以及基于 LLVM 编译器的自动微分工具 Enzyme[21,22]。它们省去了大量手写伴随的苦力，但在大型并行求解器里，异步 MPI 通信怎么倒序配对、数组原地覆盖怎么保存中间值、外部预编译库（如 PETSc、FFTW）没有源码、GPU 并行写入冲突，往往还得人工补写导数规则或改动源码[23]。如果求解器本身只以可执行文件或闭源前向库的形式接入，训练端干脆就碰不到这一层。"
      },
      {
        "type": "paragraph",
        "text": "第二道是长轨迹的存储与重算开销。非线性偏微分方程反推每一步时，都要用到正向算出来的状态 $q_t$。记单步网格状态规模为 $N_{\\mathrm{grid}}$，直接把整条轨迹存下来需要 $O(T \\cdot N_{\\mathrm{grid}})$ 显存或内存。Griewank 和 Walther 提出的检查点重算算法 revolve 给出了存储与重算之间的折中：如果只能存下 $s$ 个时间层的快照、每步最多重算 $r$ 遍，最多能反向回溯的时间步数为 $T \\le \\binom{s+r}{r}$[24]，代价是拉长训练时间。要是干脆不存快照、试图把时间倒着积回去重建正向状态，在黏性流或热传导这类耗散系统里，微小的舍入误差会在逆向积分里被迅速放大，使重建轨迹和伴随梯度很快失稳[25]。"
      },
      {
        "type": "paragraph",
        "text": "第三道是混沌系统的长时窗敏感性。在湍流或大气环流里，哪怕极小的扰动也会随物理时间按最大正李雅普诺夫指数 $\\lambda_1 > 0$ 指数放大。在经典的 Lorenz-63 系统里，把第三个状态分量记作 $z(t)$，积分时间窗长度记作 $T_{\\mathrm{phys}}$（图 2a 简记为 $T$）。我们用四阶 Runge–Kutta 方法同步积分状态和切线方程，算出窗口平均值 $\\bar{z}_{T_{\\mathrm{phys}}} = \\frac{1}{T_{\\mathrm{phys}}}\\int_0^{T_{\\mathrm{phys}}} z(t)\\,\\mathrm{d}t$ 对参数 $\\rho$ 的导数 $|d\\bar{z}_{T_{\\mathrm{phys}}}/d\\rho|$（图 2a）。窗口拉长后，这个导数大幅震荡并上升好几个数量级，远远偏离 Lea 等人算出的长期均值拟合斜率参考（约 $0.96$）[26]。"
      },
      {
        "type": "image",
        "alt": "混沌墙、接口限制与物理开关三类梯度失效机理诊断",
        "caption": "图 2：物理仿真中梯度失效的三类情形。（a）Lorenz-63 系统中，用 RK4 同步积分状态与切线方程得到的有限时窗平均灵敏度随物理时间窗 $T_{\\mathrm{phys}}$（图中简记为 $T$）大幅震荡并指数上升，虚线为 Lea 等人给出的长期均值拟合斜率参考（约 $0.96$），点线为指数包络参考。（b）纯前向黑箱求解器：神经网络导数 $\\partial G_\\theta/\\partial\\theta$ 已知，求解器不提供轨迹响应雅可比 $\\mathcal{J}_a$ 的转置作用。（c）单参数分段光滑损失示例：开关在 $\\theta^*=0$ 处翻转造成跳变 $\\Delta J = -1.55$，固定分支下的局部斜率看不见这一跳；给阈值加上宽度为 $\\sigma = 0.32$ 的高斯噪声取期望后，平滑目标 $J_\\sigma(\\theta)$ 的梯度把跨界变化算了进去。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-1/fig2_two_walls_diagnosis.png",
        "width": 6000,
        "height": 2325
      },
      {
        "type": "paragraph",
        "text": "Metz 等人分析了一类混沌和迭代展开问题后指出：哪怕有限时窗梯度在期望上没有偏差，它的方差也会随展开步数急剧膨胀，让小批量梯度下降很快失效，有时甚至不如加高斯噪声的零阶估计[27]。为了求混沌系统的长期统计灵敏度，Wang 等人提出了最小二乘阴影法（LSS）[28]，Ni 与 Wang 又发展出非侵入式的 NILSS[29]，通过找一条贴近原轨迹的阴影轨迹绕开初值敏感性。但 NILSS 需要同步追踪和不稳定方向数目相当的切向量，放到拥有大量正李雅普诺夫指数的三维高雷诺数湍流里，计算开销依然很高。"
      },
      {
        "type": "paragraph",
        "text": "遇到拿不到求解器梯度的情况，顺着直觉容易想到另一条路：干脆扔掉物理求解器，直接训一个端到端可微的纯神经网络预测模型。List 等人在几类瞬态偏微分方程上专门对比过单步监督、截断求解器梯度的混合滚动训练以及完整可微训练[30]。结果表明，在不少算例里，只要保留真实的物理求解器，哪怕彻底截断跨步梯度，混合模型的长期精度依然好过完全可微的纯神经预测模型；而把跨步梯度补回来，还能再往下压一截误差。"
      },
      {
        "type": "paragraph",
        "text": "保留真实物理求解器之后，实际训练里最常碰到的就是两类难题："
      },
      {
        "type": "paragraph",
        "text": "第一类（图 2b）：轨迹在当前参数附近足够光滑，嵌入其中的神经网络也可微，但外部求解器只给前向运行，拿不到误差沿求解器往回传所需的响应雅可比。"
      },
      {
        "type": "paragraph",
        "text": "第二类（图 2c）：求解器的连续计算部分可以自动微分，但时间步里嵌着硬阈值开关，参数一跨过阈值就会改写后续分支，引起损失跳变。"
      },
      {
        "type": "heading",
        "text": "只有前向求解器时的替代路线"
      },
      {
        "type": "paragraph",
        "text": "把嵌入神经闭合的粗网格推进步拆成三段：预处理映射 $F$ 从当前状态 $q_t$ 算出闭合输入 $x_t = F(q_t)$；闭合层在可选的基础物理参数化 $g_0$ 上叠加神经网络 $G_\\theta$，输出 $a_t = g_0(x_t) + G_\\theta(x_t)$；步进算子 $H$ 推进到下一步状态 $q_{t+1} = H(q_t, a_t)$。把整个时间窗里各步的状态误差堆成含 $N$ 个分量的残差向量 $r(\\theta) \\in \\mathbb{R}^N$，闭环均方误差就是 $\\mathcal{L}(\\theta) = \\frac{1}{N}\\|r(\\theta)\\|_2^2$。"
      },
      {
        "type": "paragraph",
        "text": "将窗口里的闭合输出堆叠为 $a = (a_0, \\dots, a_{T-1})$，记状态残差对闭合输出的轨迹响应雅可比为 $\\mathcal{J}_a = \\mathrm{d}r/\\mathrm{d}a$，固定当前输入 $x_t$ 时网络输出对参数的雅可比为 $\\partial G_\\theta/\\partial\\theta$。链式法则把总梯度干净地拆成两项相乘："
      },
      {
        "type": "equation",
        "text": "\\frac{\\mathrm{d}\\mathcal{L}(\\theta)}{\\mathrm{d}\\theta}\n= \\frac{2}{N}\\,\n\\underbrace{\\left(\\frac{\\partial G_\\theta}{\\partial\\theta}\\right)^{\\!\\top}}_{\\text{固定输入下的网络雅可比（已知）}}\n\\underbrace{\\mathcal{J}_a^{\\top}\\,r(\\theta)}_{\\text{求解器响应转置作用（前向接口未提供）}}."
      },
      {
        "type": "paragraph",
        "text": "前向求解器把 $\\mathcal{J}_a^\\top r(\\theta)$ 藏在了黑箱里面，但训练程序并非无从下手：我们照样读得到每一步的误差向量 $r_t$，算得出神经网络自身的导数 $\\partial G_\\theta/\\partial\\theta$，也可以主动给某一步的闭合输出加一点小扰动，重跑后面几步观察物理场如何变化。过去几十年里，大家围绕纯前向黑箱发展出的主要路线，区别就在于动了哪一层、用到了哪几块反馈（表 1，图 3 上排）。"
      },
      {
        "type": "table",
        "headers": [
          "方法",
          "代表工作与领域",
          "扰动对象",
          "利用的反馈",
          "主要短板"
        ],
        "rows": [
          [
            "零阶与进化策略",
            "SPSA[31]、CMA-ES[32]、OpenAI ES[33]",
            "网络权重 $\\theta$",
            "标量总损失 $\\mathcal{L}(\\theta)$",
            "高维参数空间下，达到固定精度所需的采样量随维数增长[34]"
          ],
          [
            "集合同化与卡尔曼反演",
            "4DEnVar[35]、EKI[36]、CliMA[37]",
            "参数或初态集合",
            "向量残差 $r(\\theta)$ 或统计量",
            "标准 EKI 的迭代点始终跳不出初始集合的线性组合；未用网络导数"
          ],
          [
            "强化学习闭环",
            "MARL 湍流闭合[38,39]、Closure-RL[40]",
            "闭合输出 $a_t$（策略采样）",
            "标量或局地奖励与状态",
            "用上了网络反传，但缺少跨步空间状态雅可比"
          ],
          [
            "代理与短步近似",
            "Neural Emulator[41]、在线 EGA[42]、PAT[43]",
            "借代理器、短步近似或数字模型反传",
            "代理轨迹或真实前向状态",
            "单步拟合很准，多步展开时求导方向仍可能越偏越远"
          ],
          [
            "局地响应识别",
            "GPS[44]、FORGE（第二篇）",
            "真实前向下的局地输出或参数微扰",
            "真实轨迹状态与差分响应",
            "只在当前轨迹附近线性化，需配合步长筛选"
          ]
        ],
        "caption": "表 1：纯前向黑箱求解器上几类主要训练路线的比较。"
      },
      {
        "type": "paragraph",
        "text": "把这五类路线摆在一起，差别全在“从黑箱里多掏出哪一层信息”。零阶搜索只看一个标量总损失，参数维数一上去，采样量便迅速膨胀[31–34]；集合卡尔曼反演保留了完整的误差向量，调几十个物理参数非常稳（例如气候参数化里的 $79$ 个参数）[36,37]，却没用上神经网络自己本来就可微的结构。一旦把 $\\partial G_\\theta/\\partial\\theta$ 重新接回来，难处就集中在怎么估计跨步响应 $\\mathcal{J}_a^\\top r(\\theta)$：强化学习靠奖励信号绕开空间雅可比，神经代理器和短步近似则试图用替代模型或短步切线来顶替，多步滚动后偏差容易越积越大[38–43]。相比训练一个覆盖全局的非线性代理模型，机器人控制里的 Guided Policy Search（GPS）[44] 只在当前轨迹附近现拟合局部线性模型；第二篇介绍的 **FORGE** 顺着这个思路，针对偏微分方程网格设计了低维子空间起步与因果响应算子识别。"
      },
      {
        "type": "heading",
        "text": "硬开关与移动边界上的跳变项"
      },
      {
        "type": "paragraph",
        "text": "纯前向黑箱缺的是求解器给出来的导数接口；硬阈值开关带来的麻烦则出在数学结构本身。就算连续方程处处光滑，只要某个物理量越过临界值、触发阶跃开关，轨迹和损失就会突然跳到另一个台阶上（图 2c）。"
      },
      {
        "type": "paragraph",
        "text": "微积分里有一个很直观的经典例子。设 $\\theta$ 是标量参数，$\\Omega(\\theta)$ 是会随 $\\theta$ 移动的积分区域，被积函数 $f(x;\\theta)$ 在区域内部光滑，目标函数为 $J(\\theta) = \\int_{\\Omega(\\theta)} f(x;\\theta)\\,\\mathrm{d}x$。记边界点 $x \\in \\partial\\Omega(\\theta)$ 随参数移动的速度向量为 $\\mathbf{v}_\\theta(x)$，外单位法向量为 $\\mathbf{n}(x)$，沿法向的移动速度为 $v_n(x) = \\mathbf{v}_\\theta(x)\\cdot\\mathbf{n}(x)$。按雷诺输运定理（也就是多元微积分里的莱布尼茨求导法则），全导数分成两块："
      },
      {
        "type": "equation",
        "text": "\\frac{\\mathrm{d}J}{\\mathrm{d}\\theta}\n= \\underbrace{\\int_{\\Omega(\\theta)} \\frac{\\partial f(x;\\theta)}{\\partial\\theta}\\,\\mathrm{d}x}_{\\text{内部项（固定区域求导）}}\n\\;+\\;\n\\underbrace{\\oint_{\\partial\\Omega(\\theta)} f(x;\\theta)\\,v_n(x)\\,\\mathrm{d}S}_{\\text{边界项（边界移动贡献）}}."
      },
      {
        "type": "paragraph",
        "text": "如果把一个固定的总区域沿着移动界线切成左右两块，两块子域的边界项一相减，被积函数就正好是跨过界线时的函数差值。我们在做蒙特卡洛估计时，如果把每个样本所在的分支钉死、分别自动微分再求平均，因为样本几乎不可能恰好落在测度为零的界线上，这么算只拿到了内部项，系统地漏掉了边界移动带来的一阶贡献[46]。"
      },
      {
        "type": "paragraph",
        "text": "一模一样的数学结构，在好几个看似不相干的计算领域里反复出现（图 3 下排）。在可微渲染里，物体边缘稍微挪动，原本被挡住的光线突然照了过来，固定可见性求导就会漏掉边缘项；Li 等人用显式边缘采样把边界积分补了回来[46]，Loubet 等人换了一组积分坐标让边界在坐标系里停住[47]，Bangaru 等人则借散度定理把边界项转成了无偏的面积积分[48]。在机器人与刚体力学里，碰撞和摩擦切换让轨迹出现拐点和跳变：面对孤立的连续时间碰撞，可以用 Saltation 矩阵[49]，或者对碰撞触发条件做隐式求导（如 Neural Event ODE[50]）算出碰撞时刻的偏移；Dojo 则在离散时间步内用内点法和隐式微分求解带不等式约束的刚体接触[51]。到了密集、高刚度的接触优化里，Suh 等人剖析了单条轨迹局部导数和随机平滑梯度的偏差—方差权衡，说明不连续点会让一阶导数产生偏差，而硬把接触软化又会拉高梯度方差[52,53]。"
      },
      {
        "type": "paragraph",
        "text": "流体和地球系统里同样避不开这道关口。含激波的欧拉方程求伴随，必须在激波位置通过 Rankine–Hugoniot 跃迁条件补上内部边界条件，并在 $L^1$ 意义下计入激波位置移动带来的导数项[54,55]；水文模式里的雨雪相变、积雪融化和土壤饱和溢流等阈值，在显式算子分裂下会在损失面上刻出密密麻麻的锯齿状局部极小值[56]，Song 等人借助隐式离散伴随大幅抚平了这些锯齿[57]；托卡马克模拟程序 TokaGrad 则用光滑过渡函数近似低高约束模（L–H）功率阈值[58]。"
      },
      {
        "type": "image",
        "alt": "前向黑箱接口与物理硬阈值开关的主要训练路线版图",
        "caption": "图 3：面向前向黑箱接口（上排）与物理硬阈值开关（下排）的主要训练路线，分别衔接本系列第二篇的 FORGE 与第三篇的 EventFlip。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-1/fig3_solution_landscape.png",
        "width": 6000,
        "height": 3076
      },
      {
        "type": "paragraph",
        "text": "第三篇要处理的，是一类按离散时间步在网格或网络元件上做硬开关判定的仿真器：电网级联里线路过载后一直保持断开，脑皮层模型里细胞激活后进入不应期不再触发，一维爆轰波里每个网格每一步都对照点火温度重新判断是否起爆。面对这类仿真器，常规做法各有难处。把开关钉死求导（Direct）在开关历史不变时算出的局部斜率没错，却把翻转造成的损失跳变全丢了；把开关松弛成 Sigmoid 小数[58,59]，会让本该非开即关的不可逆开关出现半开半关的中间态；直通近似（STE）[60] 前向保留了硬判定，反向却硬塞进一个原物理里不存在的光滑斜率。至于边缘采样和 Saltation 矩阵，都需要提前知道几何边界或者假定事件孤立且顺序固定；可在多步多开关耦合演化里，哪一个开关在哪一步会翻转、翻完又会连带触发哪些后续开关，不把仿真器跑到底根本无从知道。"
      },
      {
        "type": "paragraph",
        "text": "应用概率与离散事件仿真领域的平滑扰动分析（SPA）[45]，以及编程语言领域的随机自动微分（StochasticAD）[61] 和条件分支平滑（DiscoGrad）[62] 给出了另一条思路：给开关阈值加上微小的随机噪声后，原本硬切换的开关变成了按概率开启的二元随机决策。此时期望损失的梯度拆成两块——固定开关不动时的路径导数，加上每个开关的跳变项。后一项正好等于三者相乘：阈值附近开启概率的变化率、触发量对参数的局部导数，以及把这个开关强行翻面后给后续轨迹带来的平均损失差。要测出最后这一项其实很简单：把此前状态存个档，只把眼前这一个开关分别设为开和关，用原仿真器各跑到窗口末尾，一减便知。"
      },
      {
        "type": "paragraph",
        "text": "下一篇，我们先走进纯前向黑箱的世界，看 **FORGE** 怎样在不改动求解器内部代码、也不拿求解器导数的前提下，在四个二维偏微分方程和三维海洋模式上在线训练嵌入神经网络。"
      },
      {
        "type": "heading",
        "text": "参考资料"
      },
      { "type": "references", "items": references }
    ],
    en: [
      {
        "type": "paragraph",
        "text": "In our earlier ocean forecasting notes, we rewrote the Princeton Ocean Model as NeuralPOM. We could train its embedded neural network online by propagating forecast errors several steps back through the physical equations. Two things made this possible. We had rewritten the entire solver ourselves, and each update of the ocean primitive equations was sufficiently smooth."
      },
      {
        "type": "paragraph",
        "text": "Outside that setting, two difficulties soon arise. The first is in the software. Climate, ocean, fluid and molecular dynamics codes often have decades of development behind them. Rewriting them inside a deep learning framework is difficult. Often all we can do is supply an initial state, run the external program forward and read the result. The interface supplies none of the derivatives needed for backpropagation. The second difficulty is in the physics. An overloaded transmission line trips, a combustible gas ignites or a neuron fires when a threshold is crossed. Even when the continuous equations are differentiable everywhere, the local slope computed with the current switch held fixed misses the jump in loss when the switch flips."
      },
      {
        "type": "heading",
        "text": "From optimal control to adjoints"
      },
      {
        "type": "paragraph",
        "text": "Using derivatives to adjust a physical system predates modern deep learning by more than half a century. In the 1960s and 1970s, Pontryagin and colleagues laid the foundations of optimal control for ordinary differential equations[3], Lions extended it to partial differential equations[4], and Linnainmaa described a complete reverse-mode automatic differentiation algorithm[5]. Adjoint methods then took root across disciplines (Figure 1a). In seismology, Tarantola combined forward and adjoint wavefields to construct the full-waveform inversion gradient[6]. In weather and ocean forecasting, four-dimensional variational assimilation (4D-Var) uses tangent-linear and adjoint models to assimilate observations across a time window[7,8]. MITgcm used source transformation to generate the adjoint of a parallel ocean circulation model[9]. In aerodynamics, Jameson used one linear adjoint solve to compute sensitivities to many wing-shape control points[10]. Modern differentiable frameworks in fluids, solid mechanics, molecular dynamics, quantum chemistry and climate modeling, including Solver-in-the-Loop, JAX-CFD, DiffTaichi, JAX-FEM, JAX M.D. and NeuralGCM[1,2,11–14], bring this tradition together with deep neural networks[15]."
      },
      {
        "type": "image",
        "alt": "Timeline of differentiable physics and cost of computing a full gradient",
        "caption": "Figure 1. The development of differentiable physics and the cost of reverse mode. (a) From optimal control and reverse-mode AD, adjoints spread to seismology, weather and ocean forecasting, aerodynamics and compiler-based AD, then to modern differentiable physics and implicit differentiation. (b) For a scalar loss with $p$ parameters, coordinatewise central differences (red, $2p$ forward evaluations) and forward tangent mode ($O(p)$) scale linearly with $p$. Reverse mode costs a constant multiple of one forward evaluation. The illustration assumes about $2.5$–$5$ forward evaluations per reverse sweep.",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-1/fig1_ad_lineage_and_scaling.png",
        "width": 6000,
        "height": 2850
      },
      {
        "type": "paragraph",
        "text": "Reverse mode matters for many-parameter problems because of how the cost scales. Suppose the simulator maps a parameter vector $\\theta \\in \\mathbb{R}^p$ of dimension $p$ to a scalar loss $J(\\theta) \\in \\mathbb{R}$. Central finite differences need $2p$ forward runs to compute the full gradient $\\nabla_\\theta J$. Forward tangent mode likewise propagates each of $p$ directions separately, at cost $O(p)$. Reverse-mode AD, or the discrete adjoint, starts from the scalar loss and obtains all $p$ partial derivatives in a single backward sweep[16]. Let $\\operatorname{ops}(J)$ and $\\operatorname{ops}(\\nabla_\\theta J)$ denote the arithmetic operation counts for a forward evaluation and a gradient evaluation. There is a constant $\\omega$ independent of parameter dimension $p$ such that"
      },
      {
        "type": "equation",
        "text": "\\operatorname{ops}(\\nabla_\\theta J) \\le \\omega \\cdot \\operatorname{ops}(J)."
      },
      {
        "type": "paragraph",
        "text": "Tuning a traditional physical model might involve a few dozen empirical coefficients. Finite differences are slow but feasible at that scale. Perturbing the weights of a neural network one at a time becomes impractical once there are tens of thousands or millions of them (Figure 1b)."
      },
      {
        "type": "paragraph",
        "text": "The adjoint has another role when a closure network sits inside a time-stepping model. Let $t = 0, \\dots, T-1$ index the time steps, $q_t$ denote the physical state, $a_t = G_\\theta(q_t)$ the closure output and $q_{t+1} = \\mathcal{M}(q_t, a_t)$ the physical update map. Fix the initial state $q_0$. Write $\\ell_t(q_t)$ for the loss at step $t$, with $\\ell_0 \\equiv 0$. The total loss in a window of $T$ steps is $J(\\theta) = \\sum_{t=1}^{T}\\ell_t(q_t)$. Let the column vector $\\lambda_t$ denote the adjoint of the state at step $t$. Starting from the terminal condition $\\lambda_T = \\nabla_{q_T}\\ell_T(q_T)$ and working backward gives the discrete adjoint recursion and the total gradient:"
      },
      {
        "type": "equation",
        "text": "\\begin{aligned}\n\\lambda_t &= \\left(\\frac{\\partial \\mathcal{M}}{\\partial q_t} + \\frac{\\partial \\mathcal{M}}{\\partial a_t}\\frac{\\partial G_\\theta}{\\partial q_t}\\right)^{\\!\\top}\\lambda_{t+1} + \\nabla_{q_t}\\ell_t(q_t), \\qquad t = T-1, \\dots, 1, \\\\\n\\nabla_\\theta J(\\theta) &= \\sum_{t=0}^{T-1}\\left(\\frac{\\partial G_\\theta(q_t)}{\\partial\\theta}\\right)^{\\!\\top}\\left(\\frac{\\partial \\mathcal{M}(q_t,a_t)}{\\partial a_t}\\right)^{\\!\\top}\\lambda_{t+1}.\n\\end{aligned}"
      },
      {
        "type": "paragraph",
        "text": "This recursion distinguishes offline single-step supervision from online closed-loop training[1,17]. Offline supervision fits the immediate tendency along a reference trajectory and ignores what happens afterward. Even if the loss covers a multistep rollout, detaching the physical gradient between steps leaves the network responsible only for its immediate correction. Propagating $\\lambda_{t+1}$ back through the linearized solver is what allows an error that emerges several steps later to reach an earlier closure output."
      },
      {
        "type": "paragraph",
        "text": "Physical solvers also use implicit solves, such as the pressure Poisson projection in incompressible flow, finite-element static equilibrium[13] and Kohn–Sham self-consistent field iterations in quantum chemistry[18]. Suppose a converged solution $q^*(\\theta)$ satisfies a residual equation $R(q^*(\\theta), \\theta) = 0$. If the residual $R$ is smooth near the solution and its state Jacobian $\\partial R/\\partial q^*$ is invertible, the implicit function theorem lets us bypass the computational graph of hundreds of internal iterations. One linear adjoint solve at the converged point $q^*$ gives the implicit derivative[19]."
      },
      {
        "type": "heading",
        "text": "Three practical limits of adjoints in physical simulation"
      },
      {
        "type": "paragraph",
        "text": "Smooth equations alone give little assurance that an adjoint gradient will be accessible or useful in a research or operational model. Three problems recur in practice."
      },
      {
        "type": "paragraph",
        "text": "The first is the engineering cost of working with legacy code. Tools for Fortran and C/C++ solvers include the source-transformation system Tapenade[20] and the LLVM-based AD system Enzyme[21,22]. They save much of the work of writing adjoints by hand. Large parallel solvers still need custom derivative rules or source changes for operations such as matching asynchronous MPI communications in reverse, saving arrays before in-place updates, handling precompiled libraries such as PETSc and FFTW, and resolving concurrent GPU writes[23]. When the solver is supplied as an executable or a closed-source forward library, the training program has no access to these internals."
      },
      {
        "type": "paragraph",
        "text": "The second problem is storing or recomputing long trajectories. Each reverse step through a nonlinear PDE needs the forward state $q_t$. For a state of size $N_{\\mathrm{grid}}$ on the grid, storing the entire trajectory takes $O(T \\cdot N_{\\mathrm{grid}})$ memory. Griewank and Walther's revolve algorithm trades storage for recomputation. With room for $s$ snapshots and at most $r$ recomputations per step, the number of steps that can be reversed satisfies $T \\le \\binom{s+r}{r}$[24], at the cost of longer training. Reconstructing the forward states by integrating backward without snapshots is unstable for dissipative systems such as viscous flow or heat conduction. Even small roundoff errors can grow rapidly and corrupt both the reconstructed trajectory and the adjoint gradient[25]."
      },
      {
        "type": "paragraph",
        "text": "The third problem is long-window sensitivity in chaotic systems. In turbulence or atmospheric circulation, even a tiny perturbation can grow exponentially in physical time at a rate set by the largest positive Lyapunov exponent $\\lambda_1 > 0$. In the classical Lorenz-63 system, denote the third state component by $z(t)$ and the integration time by $T_{\\mathrm{phys}}$ (labeled $T$ in Figure 2a). We integrated the state and tangent equations together with fourth-order Runge–Kutta to compute the derivative $|d\\bar{z}_{T_{\\mathrm{phys}}}/d\\rho|$ of the window average $\\bar{z}_{T_{\\mathrm{phys}}} = \\frac{1}{T_{\\mathrm{phys}}}\\int_0^{T_{\\mathrm{phys}}} z(t)\\,\\mathrm{d}t$ with respect to $\\rho$. As the window grows, the derivative oscillates and rises by orders of magnitude, far from the fitted slope of the long-time mean reported by Lea et al. (about $0.96$)[26]."
      },
      {
        "type": "image",
        "alt": "Sensitivity growth, a missing solver Jacobian and a hard threshold",
        "caption": "Figure 2. Three ways a gradient can fail in physical simulation. (a) Integrating the Lorenz-63 state and tangent equations with RK4 gives a finite-window mean sensitivity that oscillates and grows exponentially with window length $T_{\\mathrm{phys}}$ (shown as $T$). The dashed line is the long-time fitted slope from Lea et al. (about $0.96$), and the dotted line is an exponential envelope. (b) In a forward-only solver, the network derivative $\\partial G_\\theta/\\partial\\theta$ is known, but the solver does not provide the transpose action of the trajectory-response Jacobian $\\mathcal{J}_a$. (c) In this piecewise-smooth scalar example the switch flips at $\\theta^*=0$, causing a jump $\\Delta J = -1.55$. A fixed-branch slope misses the jump. Averaging over Gaussian threshold noise of width $\\sigma = 0.32$ gives a smoothed objective $J_\\sigma(\\theta)$ whose gradient includes the crossing.",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-1/fig2_two_walls_diagnosis.png",
        "width": 6000,
        "height": 2325
      },
      {
        "type": "paragraph",
        "text": "Metz et al. showed for a class of chaotic and unrolled problems that even an unbiased finite-window gradient can have variance that grows rapidly with the number of steps. Minibatch gradient descent can then fail, sometimes performing worse than a zeroth-order estimate with Gaussian noise[27]. To obtain long-time statistical sensitivities, Wang et al. developed least-squares shadowing (LSS)[28], and Ni and Wang introduced the nonintrusive variant NILSS[29]. Both seek a shadowing trajectory close to the original one to avoid sensitivity to the initial condition. NILSS still tracks roughly one tangent vector per unstable direction, which is expensive in three-dimensional high-Reynolds-number turbulence with many positive Lyapunov exponents."
      },
      {
        "type": "paragraph",
        "text": "If solver gradients are unavailable, one might replace the solver with an end-to-end differentiable neural predictor. List et al. compared single-step supervision, hybrid rollout training with detached solver gradients, and fully differentiable training on several transient PDEs[30]. In many cases, retaining the physical solver gave better long-term accuracy than a fully differentiable neural predictor, even when gradients across physical steps were entirely detached. Restoring those gradients reduced errors further."
      },
      {
        "type": "paragraph",
        "text": "Once we keep the physical solver, two training problems occur particularly often."
      },
      {
        "type": "paragraph",
        "text": "In the first (Figure 2b), the trajectory is sufficiently smooth near the current parameters, and the embedded network is differentiable. The external solver permits only forward runs, leaving us without the response Jacobian needed to propagate error backward."
      },
      {
        "type": "paragraph",
        "text": "In the second (Figure 2c), AD can handle the continuous calculations, but a time step contains a hard threshold. Crossing it changes the subsequent branch and makes the loss jump."
      },
      {
        "type": "heading",
        "text": "Alternatives when only forward runs are available"
      },
      {
        "type": "paragraph",
        "text": "Split a coarse-grid step with a neural closure into three parts. A preprocessing map $F$ takes the current state $q_t$ to closure inputs $x_t = F(q_t)$. The closure adds the network $G_\\theta$ to an optional baseline physical parameterization $g_0$ to produce $a_t = g_0(x_t) + G_\\theta(x_t)$. The update operator $H$ advances the state to $q_{t+1} = H(q_t, a_t)$. Stack the state errors across the window into a residual vector $r(\\theta) \\in \\mathbb{R}^N$ with $N$ components. The closed-loop mean squared error is $\\mathcal{L}(\\theta) = \\frac{1}{N}\\|r(\\theta)\\|_2^2$."
      },
      {
        "type": "paragraph",
        "text": "Stack the closure outputs over the window as $a = (a_0, \\dots, a_{T-1})$. Denote the trajectory-response Jacobian of the residual with respect to these outputs by $\\mathcal{J}_a = \\mathrm{d}r/\\mathrm{d}a$, and the network Jacobian with respect to its parameters at fixed inputs $x_t$ by $\\partial G_\\theta/\\partial\\theta$. The chain rule factors the total gradient into two parts:"
      },
      {
        "type": "equation",
        "text": "\\frac{\\mathrm{d}\\mathcal{L}(\\theta)}{\\mathrm{d}\\theta}\n= \\frac{2}{N}\\,\n\\underbrace{\\left(\\frac{\\partial G_\\theta}{\\partial\\theta}\\right)^{\\!\\top}}_{\\text{network Jacobian at fixed inputs (known)}}\n\\underbrace{\\mathcal{J}_a^{\\top}\\,r(\\theta)}_{\\text{transposed solver response (unavailable)}}."
      },
      {
        "type": "paragraph",
        "text": "A forward-only solver hides $\\mathcal{J}_a^\\top r(\\theta)$, but we can still read the residual vector $r_t$ at each step and compute the network's own derivative $\\partial G_\\theta/\\partial\\theta$. We can also perturb a closure output at one step, rerun the next few steps and observe how the physical field responds. Approaches to forward-only training differ in what they perturb and how much of this feedback they use (Table 1 and the top row of Figure 3)."
      },
      {
        "type": "table",
        "headers": [
          "Method",
          "Representative work",
          "What is perturbed",
          "Feedback used",
          "Main limitation"
        ],
        "rows": [
          [
            "Zeroth-order and evolution strategies",
            "SPSA[31], CMA-ES[32], OpenAI ES[33]",
            "Network weights $\\theta$",
            "Scalar loss $\\mathcal{L}(\\theta)$",
            "Samples needed for fixed accuracy grow with dimension[34]"
          ],
          [
            "Ensemble assimilation and Kalman inversion",
            "4DEnVar[35], EKI[36], CliMA[37]",
            "Ensemble of parameters or initial states",
            "Residual vector $r(\\theta)$ or statistics",
            "Standard EKI stays in the span of its initial ensemble and leaves network derivatives unused"
          ],
          [
            "Closed-loop reinforcement learning",
            "MARL turbulence closures[38,39], Closure-RL[40]",
            "Closure outputs $a_t$ sampled from the policy",
            "Scalar or local rewards and states",
            "Uses network backpropagation but lacks cross-step spatial state Jacobians"
          ],
          [
            "Surrogates and short-step approximations",
            "Neural Emulator[41], online EGA[42], PAT[43]",
            "Backpropagation through a surrogate, a short-step approximation or a digital model",
            "Surrogate trajectories or actual forward states",
            "Even an accurate single-step fit can yield biased gradient directions over a rollout"
          ],
          [
            "Local response identification",
            "GPS[44], FORGE (Part II)",
            "Local output or parameter perturbations in the original solver",
            "Forward states and finite-difference responses",
            "Linearizes near the current trajectory and requires step-length screening"
          ]
        ],
        "caption": "Table 1. Training approaches for forward-only black-box solvers."
      },
      {
        "type": "paragraph",
        "text": "The five approaches extract different amounts of information from a run. Zeroth-order search observes only the scalar total loss, so sampling costs grow rapidly with parameter dimension[31–34]. Ensemble Kalman inversion retains the full residual vector and can work reliably with dozens of physical parameters (for example, $79$ climate parameterization coefficients)[36,37], but it leaves the neural network's own derivative unused. Once we bring $\\partial G_\\theta/\\partial\\theta$ back in, the challenge is estimating the cross-step response $\\mathcal{J}_a^\\top r(\\theta)$. Reinforcement learning uses rewards to bypass the spatial Jacobian. Neural emulators and short-step approximations use a surrogate model or a short tangent calculation, whose bias can accumulate over a rollout[38–43]. Guided Policy Search (GPS) in robotics[44] fits a local linear model around the current trajectory in place of a global nonlinear surrogate. **FORGE**, the subject of Part II, pursues this idea on PDE grids with a low-dimensional initial update and identification of a causal response operator."
      },
      {
        "type": "heading",
        "text": "Hard switches and jumps at moving boundaries"
      },
      {
        "type": "paragraph",
        "text": "With a forward-only black box, the missing piece is the solver's derivative interface. Hard thresholds pose a mathematical difficulty even if the continuous equations are smooth everywhere. When a physical quantity crosses a threshold, a step switch can take the trajectory and its loss to a different level (Figure 2c)."
      },
      {
        "type": "paragraph",
        "text": "A classical example comes from calculus. Let $\\theta$ be a scalar parameter, $\\Omega(\\theta)$ an integration domain that moves with $\\theta$, and $f(x;\\theta)$ an integrand smooth in the interior. The objective is $J(\\theta) = \\int_{\\Omega(\\theta)} f(x;\\theta)\\,\\mathrm{d}x$. At a boundary point $x \\in \\partial\\Omega(\\theta)$, let $\\mathbf{v}_\\theta(x)$ be its velocity as the parameter varies, $\\mathbf{n}(x)$ the outward unit normal and $v_n(x) = \\mathbf{v}_\\theta(x)\\cdot\\mathbf{n}(x)$ the normal velocity. The Reynolds transport theorem, the multivariate form of the Leibniz integral rule, splits the total derivative into two contributions:"
      },
      {
        "type": "equation",
        "text": "\\frac{\\mathrm{d}J}{\\mathrm{d}\\theta}\n= \\underbrace{\\int_{\\Omega(\\theta)} \\frac{\\partial f(x;\\theta)}{\\partial\\theta}\\,\\mathrm{d}x}_{\\text{interior term (fixed domain)}}\n\\;+\\;\n\\underbrace{\\oint_{\\partial\\Omega(\\theta)} f(x;\\theta)\\,v_n(x)\\,\\mathrm{d}S}_{\\text{boundary term (moving boundary)}}."
      },
      {
        "type": "paragraph",
        "text": "Divide a fixed domain into two subdomains along a moving interface. Subtracting their boundary terms gives an integrand equal to the jump in the function across that interface. In a Monte Carlo estimate, almost no sample lands exactly on the measure-zero interface. Holding each sampled branch fixed, differentiating it and averaging thus recovers the interior term alone and systematically misses the first-order contribution of the moving boundary[46]."
      },
      {
        "type": "paragraph",
        "text": "The same structure recurs in seemingly unrelated fields (bottom row of Figure 3). In differentiable rendering, moving an object's edge can suddenly expose a previously occluded ray. A derivative at fixed visibility misses the edge term. Li et al. recovered the boundary integral by explicitly sampling edges[46]. Loubet et al. changed integration coordinates to hold the boundary still[47], and Bangaru et al. used the divergence theorem to convert the term into an unbiased area integral[48]. In robotics and rigid-body mechanics, impacts and friction transitions cause kinks or jumps. For isolated continuous-time impacts, saltation matrices[49] or implicit differentiation of the event condition, as in Neural Event ODEs[50], account for shifts in impact time. Dojo combines interior-point methods and implicit differentiation for rigid contact with inequality constraints at discrete time steps[51]. For dense, stiff contacts, Suh et al. examined the bias–variance trade-off between local derivatives on a single trajectory and randomly smoothed gradients. Discontinuities can bias first-order estimates, while softening contact can increase gradient variance[52,53]."
      },
      {
        "type": "paragraph",
        "text": "Fluid and Earth system models encounter this boundary too. An adjoint for Euler flow with shocks needs an internal boundary condition at the shock from the Rankine–Hugoniot jump conditions and a derivative contribution from shock displacement in the $L^1$ sense[54,55]. In hydrology, thresholds for rain–snow transitions, snowmelt and saturation overflow can produce a sawtooth loss surface with many local minima under explicit operator splitting[56]. Song et al. substantially reduced this roughness with an implicit discrete adjoint[57]. The tokamak simulator TokaGrad approximates the power threshold for the low-to-high confinement transition with a smooth function[58]."
      },
      {
        "type": "image",
        "alt": "Training approaches for forward-only solvers and hard switches",
        "caption": "Figure 3. Training approaches for forward-only black boxes (top) and physical hard switches (bottom). The two rows lead into FORGE in Part II and EventFlip in Part III, respectively.",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-1/fig3_solution_landscape.png",
        "width": 6000,
        "height": 3076
      },
      {
        "type": "paragraph",
        "text": "Part III considers simulators that make hard decisions on grid cells or network elements at discrete time steps. A tripped line stays disconnected in a power-grid cascade. An activated cortical cell enters a refractory period. In a one-dimensional detonation model, each grid cell checks its ignition threshold at every step. Differentiating at fixed switches (Direct) gives the correct slope conditional on the switch history but drops the jumps. A sigmoid relaxation[58,59] allows intermediate values for irreversible switches that physically have only two states. A straight-through estimator (STE)[60] preserves hard forward decisions but introduces a smooth backward slope absent from the physics. Edge sampling and saltation matrices need known boundary geometry or assumptions of isolated events with a fixed order. In a multistep system with interacting switches, the event sequence and its downstream consequences may only become known by running the simulator to the end."
      },
      {
        "type": "paragraph",
        "text": "Smoothed perturbation analysis (SPA) in applied probability and discrete-event simulation[45], stochastic automatic differentiation (StochasticAD)[61] and conditional branch smoothing (DiscoGrad)[62] suggest another approach. A little random noise on a threshold turns a hard switch into a binary decision with a parameter-dependent probability. The derivative of the expected loss has a path term with fixed switches and a jump term for each switch. Each jump term multiplies three quantities: the slope of the activation probability near the threshold, the local parameter derivative of the trigger, and the mean downstream loss difference caused by flipping this switch. We can measure the last quantity by saving the state, forcing the current switch on or off, running both branches to the end of the window with the original simulator, and taking the difference."
      },
      {
        "type": "paragraph",
        "text": "In Part II we turn to the forward-only black box. We will see how **FORGE** trains embedded neural networks online in four two-dimensional PDEs and a three-dimensional ocean model, using the original solver code and forward runs alone."
      },
      {
        "type": "heading",
        "text": "References"
      },
      { "type": "references", "items": references }
    ],
  },
};
