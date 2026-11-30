import type { BlogPost } from "../blogTypes";
import { nondiff3Metadata } from "../blogIndex";

const references = [
  "Soltan, S., Mazauric, D., & Zussman, G. (2014). Cascading failures in power grids: analysis and algorithms. *Proceedings of the 5th International Conference on Future Energy Systems*, 195–206.",
  "Oran, E. S., & Gamezo, V. N. (2007). Origins of the deflagration-to-detonation transition in gas-phase combustion. *Combustion and Flame*, 148(1–2), 4–47.",
  "Dreier, J. P. (2011). The role of spreading depression, spreading depolarization and spreading ischemia in neurological disease. *Nature Medicine*, 17(4), 439–447.",
  "Feng, D., Liu, J., Lawson, K., & Shen, C. (2022). Differentiable, learnable, regionalized process-based models with multiphysical outputs can approach state-of-the-art hydrologic prediction accuracy. *Water Resources Research*, 58(10), e2022WR032404.",
  "Seo, J. (2026). TokaGrad: End-to-end differentiable tokamak simulator for L-to-H full scenario optimization. *arXiv preprint*, arXiv:2607.09088.",
  "Bengio, Y., Léonard, N., & Courville, A. (2013). Estimating or propagating gradients through stochastic neurons for conditional computation. *arXiv preprint*, arXiv:1308.3432.",
  "Salimans, T., Ho, J., Chen, X., Sidor, S., & Sutskever, I. (2017). Evolution strategies as a scalable alternative to reinforcement learning. *arXiv preprint*, arXiv:1703.03864.",
  "Iglesias, M. A., Law, K. J. H., & Stuart, A. M. (2013). Ensemble Kalman methods for inverse problems. *Inverse Problems*, 29(4), 045001.",
  "Hansen, N., & Ostermeier, A. (2001). Completely derandomized self-adaptation in evolution strategies. *Evolutionary Computation*, 9(2), 159–195.",
  "Fu, M. C., & Hu, J.-Q. (2012). *Conditional Monte Carlo: Gradient Estimation and Optimization Applications*. Springer.",
  "Arya, G., Schauer, M., Schäfer, F., & Rackauckas, C. (2022). Automatic differentiation of programs with discrete randomness. *Advances in Neural Information Processing Systems*, 35, 10435–10447."
];

export const nondiff3: BlogPost = {
  ...nondiff3Metadata,
  content: {
    zh: [
      {
        "type": "paragraph",
        "text": "上一篇的 FORGE 解决的是轨迹本身光滑、只是求解器不给导数的问题。可在不少真实物理仿真器里，即使连续更新部分完全支持自动微分，梯度还是会在另一处断掉——**硬开关**。"
      },
      {
        "type": "paragraph",
        "text": "拿电网级联故障模拟打个比方。某条输电线路已经逼近过载，此时微微调动参数，只要还没把它推过额定容量，整张网的跳闸名单就原封不动，潮流分布和停电规模丝毫不变，自动微分会老老实实返回零梯度。可参数再往前挪一点，这条线路一旦跳闸，潮流瞬间重新分配，邻近线路接连过载断开，最终停电损失一下子跳到另一个台阶上。跨过临界点那一跳造成的损失变化，局部斜率里根本没有。"
      },
      {
        "type": "paragraph",
        "text": "粗网格爆轰波点火和脑皮层扩散性去极化里，遇到的都是同一个问题[1–3]。面对这类带硬开关的仿真器，常见做法各有硬伤：钉死当前开关只对连续部分求导（Direct）[4]，直接漏掉了翻转跳变；用 Sigmoid 把开关软化成小数[5]，会让原本非开即关的不可逆开关出现半开半关的中间状态；直通估计（STE）[6] 前向保留硬开关、反向硬塞进一个光滑斜率；零阶搜索或强化学习[7–9] 则干脆放弃了求解器连续部分的导数。"
      },
      {
        "type": "paragraph",
        "text": "一次开关翻面会在后面的非线性演化里引发多大变化，靠开关处的人造斜率猜不出来。**EventFlip** 的想法很朴素：既然原仿真器本身就在手里，不如不软化开关，直接从存档点把这一个开关翻面、用原仿真器跑到窗口末尾，把真实后果量出来。"
      },
      {
        "type": "heading",
        "text": "从硬开关到一枚带概率的硬币"
      },
      {
        "type": "paragraph",
        "text": "考虑定义在网格或网络元件上的离散时间物理系统。第 $n$ 步的状态记为 $\\mathbf{u}_n$（包括已经跳闸的线路这类离散状态），第 $i$ 个单元或元件的开关取值为 $b_{n,i} \\in \\{0,1\\}$，整步开关向量记为 $\\mathbf{b}_n$，可学习组件参数为 $\\theta$。每个开关由一个连续量 $m_i(\\mathbf{u}_n;\\theta)$ 决定——它表示当前物理量超出临界阈值的多少：大于等于零时开关触发，小于零时保持关闭，随后步进映射 $F_\\theta$ 推进状态："
      },
      {
        "type": "equation",
        "text": "\\mathbf{u}_{n+1} = F_\\theta(\\mathbf{u}_n, \\mathbf{b}_n), \\qquad b_{n,i} = \\mathbf{1}\\bigl[m_i(\\mathbf{u}_n;\\theta) \\ge 0\\bigr]."
      },
      {
        "type": "paragraph",
        "text": "在三个测试场景里，$m_i$ 各自对应直观的物理量：电网里看线路潮流相对额定容量的超载比例，爆轰波里看单元温度减去点火温度，脑皮层模拟里看胞外 $\\mathrm{K}^+$ 浓度相对局部激活阈值的超出比例。沿 $K$ 步训练窗口累计的损失记作 $J_{\\mathrm{hard}}(\\theta) = \\sum_{n=1}^{K}\\ell_n(\\mathbf{u}_n)$。如果把整条轨迹上所有开关取值钉死，自动微分给出的是**路径梯度 $g_{\\mathrm{path}}$**——它只反映连续演化的平滑变化，看不见开关翻面时的跳变。"
      },
      {
        "type": "paragraph",
        "text": "要把跳变算回梯度里，EventFlip 的随机化版本 **EventFlip-Rand** 不去软化开关本身，而是在训练期间给每个开关事件 $e$（即某个单元在某一步的判定）的阈值加上独立高斯噪声 $\\sigma\\xi_e$，由 $\\sigma > 0$ 控制宽度。于是开关变成一枚以概率 $\\Phi(m_e/\\sigma)$ 朝上的硬币（$\\Phi$ 为标准正态分布函数）：单次前向运行时，线路照旧只有接通和断开两种状态，物理方程照旧是原仿真器 $F_\\theta$；优化的目标则变成噪声平均后的期望损失 $J_\\sigma(\\theta) = \\mathbb{E}_\\xi[J_{\\mathrm{hard}}]$。"
      },
      {
        "type": "paragraph",
        "text": "单个开关就能把求导结构看明白：设开关关闭与开启分别对应损失 $L_0$ 和 $L_1$，开启概率为 $\\Phi(m/\\sigma)$，期望损失就是 $L_0 + \\Phi(m/\\sigma)(L_1 - L_0)$。对参数求导立刻得到 $\\kappa_\\sigma(m)(L_1 - L_0)\\nabla_\\theta m$，其中 $\\kappa_\\sigma(m) = \\phi(m/\\sigma)/\\sigma$（$\\phi$ 为标准正态密度）衡量阈值附近开启概率的变化率，越贴近临界值权重越大。"
      },
      {
        "type": "paragraph",
        "text": "推广到多步多开关耦合的整段轨迹，期望损失的梯度正好拆成两项（形式上与离散事件仿真中的平滑扰动分析和随机自动微分一致[10,11]）："
      },
      {
        "type": "equation",
        "text": "\\nabla_\\theta J_\\sigma(\\theta)\n= \\mathbb{E}_\\xi\\left[g_{\\mathrm{path}} + \\sum_{e=1}^{N_{\\mathrm{evt}}} \\kappa_\\sigma(m_e)\\,\\mathcal{A}_e\\,\\nabla_\\theta^{\\mathrm{path}} m_e\\right],\n\\qquad \\mathcal{A}_e = \\mathbb{E}\\bigl[G_e(1) - G_e(0) \\mid H_e\\bigr]."
      },
      {
        "type": "paragraph",
        "text": "这里 $G_e(1)$ 和 $G_e(0)$ 分别是从事件 $e$ 之前的同一历史状态 $H_e$ 出发、强行把该开关设为开和关后跑到窗口末尾的后续损失，两者平均之差 $\\mathcal{A}_e$ 就是这一开关翻面对后续轨迹造成的净影响；$\\nabla_\\theta^{\\mathrm{path}} m_e$ 是先前开关固定时该触发量对参数的导数。原本丢失的跨界跳变，就这样被清晰地写回了梯度里。"
      },
      {
        "type": "heading",
        "text": "存档、翻转与重跑"
      },
      {
        "type": "paragraph",
        "text": "跑完一条基础轨迹后，我们只看到了实际取值 $b_e$ 对应的那条分支。想拿到另一条分支，只需在事件 $e$ 处从保存好的状态重启原仿真器，把这一个开关翻到相反值 $1 - b_e$，再跑到窗口末尾（图 1）。两条分支复用事件 $e$ 之后的同一组随机噪声，但各自按更新后的状态重新判断后续所有开关，一次翻转连带引发的连锁反应都会如实算进“开减关”的损失差 $\\Delta_e$ 里。而且翻转分支只跑纯前向，不建计算图。"
      },
      {
        "type": "image",
        "alt": "EventFlip翻转重跑机制与梯度更新图解",
        "caption": "图 1：EventFlip 用原仿真器测量开关翻转后果。（a）硬损失分段光滑且在开关翻转处跳变，标准自动微分只返回局部斜率；描边网格处于近阈值带内。（b）基础轨迹（蓝）与翻转分支（橙）共享事件 $e$ 之前的前缀，在选中的近阈值开关处取相反值。（c）两条分支各自重新判定后续开关并跑至窗口末尾，所得损失差 $\\Delta_e$ 经权重 $\\kappa_\\sigma(m_e)$ 与局部导数 $\\nabla_\\theta^{\\mathrm{path}} m_e$ 加权后，与路径梯度合并更新参数 $\\theta$。来源：[EventFlip 论文](https://arxiv.org/abs/2611.33716)图 2。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-3/fig1_method_overview.png",
        "width": 5000,
        "height": 2375
      },
      {
        "type": "paragraph",
        "text": "窗口里开关成百上千，逐个重跑开销太大。好在 $\\kappa_\\sigma(m_e)$ 远离阈值时按高斯函数迅速衰减，真正起作用的只有紧贴临界值的少数开关。因此我们只筛出落在近阈值窄带 $|m_e| < \\tau\\sigma$（主实验取 $\\tau = 4$）内的有效事件；若窄带内没有事件，本次更新只保留路径梯度 $g_{\\mathrm{path}}$；否则按抽样概率 $\\pi_e$ 随机抽 $M$ 个事件做翻转重跑，拼出无偏或近无偏的梯度估计："
      },
      {
        "type": "equation",
        "text": "\\widehat{g}_\\sigma = g_{\\mathrm{path}} + \\frac{1}{M}\\sum_{j=1}^{M}\\frac{\\kappa_\\sigma(m_{e_{(j)}})\\,\\Delta_{e_{(j)}}\\,\\nabla_\\theta^{\\mathrm{path}} m_{e_{(j)}}}{\\pi_{e_{(j)}}}."
      },
      {
        "type": "paragraph",
        "text": "由于实际测试跑的是确定性硬开关仿真器，我们也同时考察了不加随机噪声的确定性版本 **EventFlip-Hard**。它的基础轨迹和翻转分支都运行原确定性仿真器，$\\sigma$ 只用来划定近阈值窄带和核权重 $\\kappa_\\sigma(m_e)$，把硬翻转测得的损失差加权后与路径梯度合并更新。在单次清晰跨过阈值的常见情形下，当 $\\sigma \\to 0$ 时，这套确定性更新沿参数路径积分也能同时收回光滑变化与绝大部分跳变（$\\tau = 4$ 时收回比例超过 $99.99\\%$）。"
      },
      {
        "type": "heading",
        "text": "三个硬开关场景的同预算对比"
      },
      {
        "type": "paragraph",
        "text": "我们在三个结构差别很大的物理仿真器上测试了 EventFlip："
      },
      {
        "type": "paragraph",
        "text": "**电网级联（IEEE 118 节点）**：线路过载跳闸后一直保持断开，闭合网络直接输出线路额定容量（训练中从未见过真实额定值），固定跳闸名单后路径梯度恒为零；"
      },
      {
        "type": "paragraph",
        "text": "**一维爆轰波**：粗网格刚性源项反应流，闭合网络修正相邻单元通量，点火开关每步按温度重新判定、不保留历史状态；"
      },
      {
        "type": "paragraph",
        "text": "**二维脑皮层扩散性去极化**：$64 \\times 64$ 网格上的胞外 $\\mathrm{K}^+$ 扩散，细胞激活后释放储钾并进入不应期不再触发，闭合网络修正单元间 $\\mathrm{K}^+$ 通量。"
      },
      {
        "type": "paragraph",
        "text": "十种对照覆盖了三类主流思路：钉死开关求导（Direct）、光滑替代（前反向松弛 Sigmoid、直通估计 STE），以及七种不依赖求解器导数的方法（扰动参数的 ES、SPSA、CMA-ES、EKI，以及策略梯度类的 RLOO、GRPO-clip、PPO）。所有方法分配完全相同的总前向求解步数预算（电网 $750\\text{k}$ 步，爆轰波与脑皮层 $800\\text{k}$ 步，翻转分支、集合成员和扰动滚动全部计入），测试统一在确定性硬开关仿真器上从初态跑到终点（表 1）。"
      },
      {
        "type": "table",
        "headers": [
          "方法",
          "电网级联（滚动损失 $\\downarrow$）",
          "爆轰波（波速误差 $\\%$ $\\downarrow$）",
          "皮层扩散性去极化（激活时间误差 $\\%$ $\\downarrow$）"
        ],
        "rows": [
          [
            "未训练初始闭合",
            "$0.181$",
            "$13.569$",
            "$13.465$"
          ],
          [
            "Direct（固定开关求导）",
            "$0.181$",
            "$0.641$",
            "*$1.068$*"
          ],
          [
            "Sigmoid（前反向松弛）",
            "$0.144$",
            "*$0.150$*",
            "$13.319$"
          ],
          [
            "STE（前硬后软直通）",
            "$0.179$",
            "$12.945$",
            "$13.319$"
          ],
          [
            "ES",
            "$0.116$",
            "$13.188$",
            "$2.302$"
          ],
          [
            "SPSA",
            "$0.177$",
            "$13.030$",
            "$4.245$"
          ],
          [
            "CMA-ES",
            "*$0.101$*",
            "$13.016$",
            "$9.371$"
          ],
          [
            "EKI",
            "$0.145$",
            "$13.677$",
            "$1.237$"
          ],
          [
            "RLOO",
            "$0.118$",
            "$12.734$",
            "$11.563$"
          ],
          [
            "GRPO-clip",
            "$0.136$",
            "$13.023$",
            "$8.462$"
          ],
          [
            "PPO",
            "$0.143$",
            "$12.915$",
            "$13.390$"
          ],
          [
            "**EventFlip-Rand**",
            "**$0.072$**",
            "**$0.120$**",
            "**$0.759$**"
          ],
          [
            "**EventFlip-Hard**",
            "**$0.067$**",
            "**$0.104$**",
            "**$0.793$**"
          ]
        ],
        "caption": "表 1：相同前向步数预算下三个场景的主指标测试误差（后两项指标先在测试算例间取中位数，再对 3 个随机种子取均值；斜体为各场景最强对照，粗体为 EventFlip 两个变体）。来源：[EventFlip 论文](https://arxiv.org/abs/2611.33716)表 1。"
      },
      {
        "type": "paragraph",
        "text": "十种对照里，每一种都至少在一个场景上几乎原地踏步：Direct 在电网上因路径梯度恒为零而完全不动；七种不用求解器导数的方法在爆轰波上几乎推不动；Sigmoid 和 STE 在脑皮层去极化上几乎停在未训练水平附近。光滑替代在脑皮层上失效，背后的物理原因很清楚：爆轰波的点火开关每步重判、没有记忆，取个小数相当于放慢燃烧；脑皮层细胞一旦激活就会抬高阈值并进入不应期，硬塞进小数值后，人造斜率会在多步反馈里不断放大（实测梯度高达真实数值差分的 $10^4$–$10^7$ 倍）。"
      },
      {
        "type": "paragraph",
        "text": "相比之下，EventFlip 的两个变体各自在三个场景上都低于全部十种对照，较优变体相比各场景最强对照（电网 CMA-ES、爆轰波 Sigmoid、脑皮层 Direct）把误差又压低了约 $29\\%$–$34\\%$。"
      },
      {
        "type": "image",
        "alt": "电网级联与皮层扩散性去极化算例可视化对比",
        "caption": "图 2：电网级联（上行）与脑皮层扩散性去极化（下行）各一个测试算例。上行严重算例中，EventFlip-Hard 复现了与参考相同的 $25$ 条跳闸线路与 $33.0\\%$ 切负荷，Sigmoid 在 $4$ 次跳闸后停止，CMA-ES 与 Direct 预测零跳闸。下行中，EventFlip-Rand 的激活时间误差大多在两步以内。来源：[EventFlip 论文](https://arxiv.org/abs/2611.33716)图 1。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-3/fig2_teaser_cases.png",
        "width": 2063,
        "height": 726
      },
      {
        "type": "paragraph",
        "text": "从具体物理场里能更直观地看到差距。在切负荷至少 $5\\%$ 的严重停电测试集上，EventFlip-Hard 的损失比 CMA-ES 低 $38\\%$，图 2 上行的严重算例里准确复现了全部 $25$ 条跳闸线路和 $33.0\\%$ 切负荷，而 CMA-ES 和 Direct 甚至预测零跳闸；而且在全靠跳变项驱动的电网上，EventFlip-Hard 将参考跳闸召回率从 Direct 的 $8.5\\%$ 提高到了 $71\\%$。在脑皮层去极化中（图 2 下行），一个训练窗口累计会出现三百多次近阈值判定，正是让翻转分支和基础轨迹共享后续噪声、把无关噪声起伏互相抵消掉，才稳住了跳变梯度，把激活时间误差压低到 $0.76\\%$。"
      },
      {
        "type": "image",
        "alt": "一维爆轰波时空压力演化与波速误差对比",
        "caption": "图 3：一维爆轰波测试算例。（a）相对未燃气体参考压强 $p_0$ 归一化的时空压强场，白色虚线为参考激波阵面。（b）各方法测试波速误差均值，黑点为 3 个随机种子各自的结果。（c）相对参考解的压强绝对误差（低于 $0.3\\,p_0$ 为白色）。来源：[EventFlip 论文](https://arxiv.org/abs/2611.33716)附录图 C.1A。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-3/fig3_detonation_fields.png",
        "width": 1598,
        "height": 1052
      },
      {
        "type": "paragraph",
        "text": "在一维爆轰波上，路径梯度和跳变项缺一不可，两者合用才能把波速误差降到约 $0.1\\%$，完整测试集上的激波后峰值压力误差也降至 $0.92\\%$（低于 Sigmoid 的 $1.77\\%$ 和 Direct 的 $11.3\\%$，见图 3 及原论文附录表 C.2）。从同预算收敛曲线来看（图 4），在电网和爆轰波上，EventFlip 远未用完总前向预算就已经追平最强对照满预算时的误差。"
      },
      {
        "type": "image",
        "alt": "相同前向求解步数预算下的测试误差收敛曲线",
        "caption": "图 4：测试误差随累计前向求解步数预算的变化（双对数坐标，虚线标出最强对照满预算误差）。来源：[EventFlip 论文](https://arxiv.org/abs/2611.33716)图 3。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-3/fig4_budget.png",
        "width": 990,
        "height": 510
      },
      {
        "type": "paragraph",
        "text": "把这套做法往更大规模的物理仿真器推进，还有几件事值得继续做：窗口拉长时，翻转分支从抽中步重跑到末尾的计算开销会随之增加，如何与基础轨迹共享更多前向计算是直接的减耗方向；确定性变体 EventFlip-Hard 在一般条件下的收敛理论也有待补齐；三维仿真器、更大的闭合网络以及稀疏传感器观测同样需要进一步检验。"
      },
      {
        "type": "paragraph",
        "text": "写到这里，这一系列三篇笔记也就收尾了。回到最初的问题——当物理求解器不再可微，我们并不必一头退回到纯数据模型或盲目随机搜索。轨迹光滑但求解器只给前向接口时，**FORGE** 靠敲击闭合输出空间听回声，把局部因果响应测出来；连续方程可微但内含硬阈值开关时，**EventFlip** 靠存档翻转、用原仿真器亲自量出跨界跳变。两套工作指向同一个朴素原则：尊重物理仿真器本身的结构，把能算的留给自动微分，把算不出来的交回给真实的前向物理演化。"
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
        "text": "In Part II, FORGE addressed a smooth trajectory whose solver supplied no derivatives. Many physical simulators have a different break in the gradient, even when their continuous updates fully support automatic differentiation: a **hard switch**."
      },
      {
        "type": "paragraph",
        "text": "Consider a simulated power-grid cascade. A transmission line is close to its rating. As long as a small parameter change leaves it below that rating, the same lines trip, the flow distribution and outage size are unchanged, and AD correctly returns zero. Move a little farther and the line trips. Flows redistribute, neighboring lines may trip in turn, and the final outage loss jumps. The local slope contains none of the change across the threshold."
      },
      {
        "type": "paragraph",
        "text": "Coarse-grid detonation ignition and cortical spreading depolarization pose the same mathematical problem[1–3]. Direct differentiation with switches held fixed (Direct)[4] misses their jumps. A sigmoid relaxation[5] gives irreversible binary switches physically ambiguous intermediate states. A straight-through estimator (STE)[6] keeps the hard forward switch but substitutes a smooth backward slope. Zeroth-order search and reinforcement learning[7–9] give up the derivatives of the solver's continuous dynamics as well."
      },
      {
        "type": "paragraph",
        "text": "An artificial slope at the switch tells us little about how a flip affects the subsequent nonlinear evolution. **EventFlip** measures that effect. We save the state, flip one switch and run the original simulator to the end of the window, keeping the switch hard."
      },
      {
        "type": "heading",
        "text": "From a hard switch to a weighted coin"
      },
      {
        "type": "paragraph",
        "text": "Consider a discrete-time physical system on grid cells or network elements. At step $n$ the state is $\\mathbf{u}_n$, including discrete information such as which lines have tripped. The switch at element $i$ takes value $b_{n,i} \\in \\{0,1\\}$, the full vector of switches is $\\mathbf{b}_n$, and the trainable parameters are $\\theta$. Each decision depends on a continuous margin $m_i(\\mathbf{u}_n;\\theta)$, the amount by which a physical quantity exceeds its threshold. The switch fires at a nonnegative margin and stays off otherwise. The step map $F_\\theta$ then advances the state:"
      },
      {
        "type": "equation",
        "text": "\\mathbf{u}_{n+1} = F_\\theta(\\mathbf{u}_n, \\mathbf{b}_n), \\qquad b_{n,i} = \\mathbf{1}\\bigl[m_i(\\mathbf{u}_n;\\theta) \\ge 0\\bigr]."
      },
      {
        "type": "paragraph",
        "text": "The margin $m_i$ has a physical meaning in each example. In the grid it is the flow overload relative to the line rating, in the detonation model it is cell temperature minus the ignition temperature, and in the cortical model it is the relative excess of extracellular $\\mathrm{K}^+$ concentration over the local activation threshold. Denote the loss accumulated over a window of $K$ steps by $J_{\\mathrm{hard}}(\\theta) = \\sum_{n=1}^{K}\\ell_n(\\mathbf{u}_n)$. Holding every switch on the trajectory fixed gives the **path gradient $g_{\\mathrm{path}}$**. It captures smooth changes along the branch while missing jumps between branches."
      },
      {
        "type": "paragraph",
        "text": "To recover the jumps, the randomized version, **EventFlip-Rand**, adds independent Gaussian noise $\\sigma\\xi_e$ to the threshold of each switch event $e$ (one decision at one element and time step) during training, with width controlled by $\\sigma > 0$. Each switch is now a coin that comes up heads with probability $\\Phi(m_e/\\sigma)$, where $\\Phi$ is the standard normal cumulative distribution function. In any individual run a line remains either connected or disconnected, and the physical update still uses the original simulator $F_\\theta$. The objective is the expected loss $J_\\sigma(\\theta) = \\mathbb{E}_\\xi[J_{\\mathrm{hard}}]$ averaged over the noise."
      },
      {
        "type": "paragraph",
        "text": "A single switch illustrates the derivative. Let $L_0$ and $L_1$ be the losses with the switch off and on, and $\\Phi(m/\\sigma)$ its probability of turning on. The expected loss is $L_0 + \\Phi(m/\\sigma)(L_1 - L_0)$. Differentiation gives $\\kappa_\\sigma(m)(L_1 - L_0)\\nabla_\\theta m$, where $\\kappa_\\sigma(m) = \\phi(m/\\sigma)/\\sigma$ is the slope of the activation probability and $\\phi$ is the standard normal density. Switches close to the threshold carry the largest weight."
      },
      {
        "type": "paragraph",
        "text": "For a trajectory with many interacting switches and time steps, the gradient of the expected loss splits into two terms, as in smoothed perturbation analysis for discrete-event simulation and stochastic AD[10,11]:"
      },
      {
        "type": "equation",
        "text": "\\nabla_\\theta J_\\sigma(\\theta)\n= \\mathbb{E}_\\xi\\left[g_{\\mathrm{path}} + \\sum_{e=1}^{N_{\\mathrm{evt}}} \\kappa_\\sigma(m_e)\\,\\mathcal{A}_e\\,\\nabla_\\theta^{\\mathrm{path}} m_e\\right],\n\\qquad \\mathcal{A}_e = \\mathbb{E}\\bigl[G_e(1) - G_e(0) \\mid H_e\\bigr]."
      },
      {
        "type": "paragraph",
        "text": "Here $G_e(1)$ and $G_e(0)$ are the downstream losses when event $e$ is forced on and off, starting from the same pre-event history $H_e$ and running to the end of the window. Their mean difference $\\mathcal{A}_e$ is the net downstream effect of the switch. The quantity $\\nabla_\\theta^{\\mathrm{path}} m_e$ is the parameter derivative of the local margin with preceding switches fixed. The missing cross-boundary jump now appears explicitly in the gradient."
      },
      {
        "type": "heading",
        "text": "Checkpoint, flip and replay"
      },
      {
        "type": "paragraph",
        "text": "A base trajectory shows only the branch corresponding to the realized value $b_e$. To observe the other branch, restart the original simulator at the saved state for event $e$, force this single switch to its opposite value $1 - b_e$, and run to the end of the window (Figure 1). Both branches reuse the same future noise after event $e$, but each reevaluates every subsequent switch from its own updated state. The on-minus-off loss difference $\\Delta_e$ therefore includes any chain reaction caused by the flip. The alternate branch is forward-only and needs no computation graph."
      },
      {
        "type": "image",
        "alt": "Checkpoint, switch flip and replay in EventFlip",
        "caption": "Figure 1. Measuring a switch flip with the original simulator. (a) The hard loss is piecewise smooth and jumps at a flip. Ordinary AD returns only the local slope. Outlined cells are in the near-threshold band. (b) The base trajectory (blue) and flipped branch (orange) share the prefix before event $e$ and take opposite decisions at the selected switch. (c) Each branch reevaluates subsequent decisions until the window ends. The loss difference $\\Delta_e$ is weighted by $\\kappa_\\sigma(m_e)$ and the local derivative $\\nabla_\\theta^{\\mathrm{path}} m_e$, then combined with the path gradient to update $\\theta$. From Figure 2 of [the EventFlip paper](https://arxiv.org/abs/2611.33716).",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-3/fig1_method_overview.png",
        "width": 5000,
        "height": 2375
      },
      {
        "type": "paragraph",
        "text": "A window can contain hundreds or thousands of switches. Replaying every one would be expensive. The Gaussian factor $\\kappa_\\sigma(m_e)$ decays rapidly away from the threshold, so only a few nearby switches contribute appreciably. We retain eligible events in the narrow band $|m_e| < \\tau\\sigma$, using $\\tau = 4$ in the main experiments. If the band is empty, the update uses only the path gradient $g_{\\mathrm{path}}$. Otherwise we draw $M$ events with sampling probability $\\pi_e$ for flip replays, giving an unbiased or nearly unbiased gradient estimate:"
      },
      {
        "type": "equation",
        "text": "\\widehat{g}_\\sigma = g_{\\mathrm{path}} + \\frac{1}{M}\\sum_{j=1}^{M}\\frac{\\kappa_\\sigma(m_{e_{(j)}})\\,\\Delta_{e_{(j)}}\\,\\nabla_\\theta^{\\mathrm{path}} m_{e_{(j)}}}{\\pi_{e_{(j)}}}."
      },
      {
        "type": "paragraph",
        "text": "Our tests use deterministic hard switches, so we also studied a deterministic variant, **EventFlip-Hard**. Both its base and flipped trajectories use the original deterministic simulator. The bandwidth $\\sigma$ sets the near-threshold band and kernel weight $\\kappa_\\sigma(m_e)$. The update combines the weighted loss difference measured by a hard flip with the path gradient. For an isolated, clean threshold crossing, integrating this deterministic update along a parameter path recovers the smooth contribution and most of the jump as $\\sigma \\to 0$. At $\\tau = 4$, it recovers more than $99.99\\%$ of the jump."
      },
      {
        "type": "heading",
        "text": "Comparing three hard-switch systems on an equal budget"
      },
      {
        "type": "paragraph",
        "text": "We tested EventFlip on three physical simulators with different switch structures."
      },
      {
        "type": "paragraph",
        "text": "**Power-grid cascade (IEEE 118-bus system).** An overloaded line trips and stays disconnected. The closure network outputs line ratings directly, without seeing the true ratings during training. Once the list of tripped lines is fixed, the path gradient is identically zero."
      },
      {
        "type": "paragraph",
        "text": "**One-dimensional detonation wave.** In a coarse-grid reactive-flow model with a stiff source term, the closure corrects fluxes between adjacent cells. The ignition switch is reevaluated from temperature at each step and has no memory."
      },
      {
        "type": "paragraph",
        "text": "**Two-dimensional cortical spreading depolarization.** Extracellular $\\mathrm{K}^+$ diffuses on a $64 \\times 64$ grid. Activated cells release stored potassium and enter a refractory state that prevents retriggering. The closure corrects intercellular $\\mathrm{K}^+$ fluxes."
      },
      {
        "type": "paragraph",
        "text": "Ten baselines cover three approaches: fixed-switch differentiation (Direct), smooth substitutes (sigmoid relaxation in both passes and STE), and seven methods without solver derivatives. The latter include parameter perturbations (ES, SPSA, CMA-ES, EKI) and policy gradients (RLOO, GRPO-clip, PPO). Every method received the same total forward-step budget: $750\\text{k}$ steps for the grid and $800\\text{k}$ for each of the other systems, counting flipped branches, ensemble members and perturbed rollouts. Every test ran the deterministic hard-switch simulator from its initial state to the end (Table 1)."
      },
      {
        "type": "table",
        "headers": [
          "Method",
          "Grid cascade (rollout loss $\\downarrow$)",
          "Detonation wave (wave-speed error $\\%$ $\\downarrow$)",
          "Cortical spreading depolarization (activation-time error $\\%$ $\\downarrow$)"
        ],
        "rows": [
          [
            "Untrained initial closure",
            "$0.181$",
            "$13.569$",
            "$13.465$"
          ],
          [
            "Direct (fixed switches)",
            "$0.181$",
            "$0.641$",
            "*$1.068$*"
          ],
          [
            "Sigmoid (relaxed forward and backward passes)",
            "$0.144$",
            "*$0.150$*",
            "$13.319$"
          ],
          [
            "STE (hard forward, soft backward)",
            "$0.179$",
            "$12.945$",
            "$13.319$"
          ],
          [
            "ES",
            "$0.116$",
            "$13.188$",
            "$2.302$"
          ],
          [
            "SPSA",
            "$0.177$",
            "$13.030$",
            "$4.245$"
          ],
          [
            "CMA-ES",
            "*$0.101$*",
            "$13.016$",
            "$9.371$"
          ],
          [
            "EKI",
            "$0.145$",
            "$13.677$",
            "$1.237$"
          ],
          [
            "RLOO",
            "$0.118$",
            "$12.734$",
            "$11.563$"
          ],
          [
            "GRPO-clip",
            "$0.136$",
            "$13.023$",
            "$8.462$"
          ],
          [
            "PPO",
            "$0.143$",
            "$12.915$",
            "$13.390$"
          ],
          [
            "**EventFlip-Rand**",
            "**$0.072$**",
            "**$0.120$**",
            "**$0.759$**"
          ],
          [
            "**EventFlip-Hard**",
            "**$0.067$**",
            "**$0.104$**",
            "**$0.793$**"
          ]
        ],
        "caption": "Table 1. Primary test errors at equal forward-step budgets. For the last two metrics, we first take the median over test cases and then the mean over three random seeds. Italics mark the strongest baseline in each system and bold marks the two EventFlip variants. From Table 1 of [the EventFlip paper](https://arxiv.org/abs/2611.33716)."
      },
      {
        "type": "paragraph",
        "text": "Each baseline made little progress on at least one system. Direct could not move on the grid because the path gradient was zero. The seven methods without solver derivatives barely improved the detonation result, while sigmoid and STE stayed close to the untrained cortical model. The physical difference matters. The detonation ignition switch is reevaluated each step without memory, so a fractional value slows the reaction. An activated cortical cell raises its threshold and enters a refractory period. With fractional activations, the artificial slope can amplify over repeated feedback. Measured gradients reached $10^4$–$10^7$ times the actual numerical differences."
      },
      {
        "type": "paragraph",
        "text": "Both EventFlip variants had smaller errors than all ten baselines in all three systems. The better variant reduced error by a further $29\\%$–$34\\%$ relative to the strongest baseline in each case: CMA-ES for the grid, sigmoid for detonation and Direct for the cortical model."
      },
      {
        "type": "image",
        "alt": "Predicted and reference grid cascades and cortical activation times",
        "caption": "Figure 2. One test case each for the power-grid cascade (top) and cortical spreading depolarization (bottom). In the severe grid case, EventFlip-Hard reproduced the same $25$ tripped lines and $33.0\\%$ load shedding as the reference. Sigmoid stopped after $4$ trips, and CMA-ES and Direct predicted none. In the cortical case, most EventFlip-Rand activation times were within two steps of the reference. From Figure 1 of [the EventFlip paper](https://arxiv.org/abs/2611.33716).",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-3/fig2_teaser_cases.png",
        "width": 2063,
        "height": 726
      },
      {
        "type": "paragraph",
        "text": "The physical fields help explain these errors. On severe outages with at least $5\\%$ load shedding, EventFlip-Hard's loss was $38\\%$ below CMA-ES. In the upper example in Figure 2 it reproduced all $25$ tripped lines and $33.0\\%$ load shedding, whereas CMA-ES and Direct predicted no trips. On the grid, where learning depends entirely on jump terms, EventFlip-Hard raised recall of reference trips from $8.5\\%$ for Direct to $71\\%$. In the cortical model (lower row), a training window contains more than 300 near-threshold decisions. Sharing future noise between the base and flipped trajectories cancels unrelated fluctuations, stabilizing the jump gradient and bringing activation-time error down to $0.76\\%$."
      },
      {
        "type": "image",
        "alt": "Space–time pressure fields and wave-speed errors",
        "caption": "Figure 3. One-dimensional detonation test. (a) Space-time pressure fields normalized by the unburned-gas reference pressure $p_0$. The dashed white line marks the reference shock front. (b) Mean test wave-speed error by method, with black dots for the three individual seeds. (c) Absolute pressure error relative to the reference, with values below $0.3\\,p_0$ shown in white. From Appendix Figure C.1A of [the EventFlip paper](https://arxiv.org/abs/2611.33716).",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-3/fig3_detonation_fields.png",
        "width": 1598,
        "height": 1052
      },
      {
        "type": "paragraph",
        "text": "On the one-dimensional wave, both the path gradient and the jump term were necessary to reduce wave-speed error to about $0.1\\%$. Across the full test set, post-shock peak-pressure error fell to $0.92\\%$, below $1.77\\%$ for sigmoid and $11.3\\%$ for Direct (Figure 3 and Appendix Table C.2 of the paper). In the matched-budget convergence curves (Figure 4), EventFlip matched the best baseline's final error well before exhausting its budget on both the grid and detonation tasks."
      },
      {
        "type": "image",
        "alt": "Test error versus cumulative forward steps",
        "caption": "Figure 4. Test error against cumulative forward solver steps on logarithmic axes. Dashed lines mark the strongest baseline's full-budget error. From Figure 3 of [the EventFlip paper](https://arxiv.org/abs/2611.33716).",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-3/fig4_budget.png",
        "width": 990,
        "height": 510
      },
      {
        "type": "paragraph",
        "text": "Several questions remain for larger simulators. Longer windows make each replay from a sampled event to the end more expensive. Sharing more forward computation with the base trajectory could reduce that cost. A general convergence theory for EventFlip-Hard is still open. Three-dimensional simulators, larger closure networks and sparse sensor observations also need testing."
      },
      {
        "type": "paragraph",
        "text": "This brings the three notes back to their starting question. When a physical solver ceases to be differentiable, we still have options beyond a purely data-driven model or blind random search. For smooth trajectories behind a forward-only interface, **FORGE** probes the closure outputs and measures a local causal response. For differentiable continuous equations with hard thresholds, **EventFlip** restores a checkpoint, flips a switch and measures the loss jump with the original simulator. In both approaches the simulator's structure determines the division of work: use automatic differentiation for the pieces we can differentiate and actual forward evolution for the pieces we cannot."
      },
      {
        "type": "heading",
        "text": "References"
      },
      { "type": "references", "items": references }
    ],
  },
};
