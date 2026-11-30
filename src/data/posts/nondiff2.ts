import type { BlogPost } from "../blogTypes";
import { nondiff2Metadata } from "../blogIndex";

const references = [
  "Um, K., Brand, R., Fei, Y. R., Holl, P., & Thuerey, N. (2020). Solver-in-the-Loop: Learning from Differentiable Physics to Interact with Iterative PDE-Solvers. *Advances in Neural Information Processing Systems*, 33, 6111–6122.",
  "Kochkov, D., Yuval, J., Langmore, I., et al. (2024). Neural general circulation models for weather and climate. *Nature*, 632(8027), 1060–1066. https://doi.org/10.1038/s41586-024-07744-y",
  "Salimans, T., Ho, J., Chen, X., Sidor, S., & Sutskever, I. (2017). Evolution Strategies as a Scalable Alternative to Reinforcement Learning. *arXiv preprint*, arXiv:1703.03864.",
  "Kovachki, N. B., & Stuart, A. M. (2019). Ensemble Kalman inversion: a derivative-free technique for machine learning tasks. *Inverse Problems*, 35(9), 095005. https://doi.org/10.1088/1361-6420/ab1c3a",
  "Lopez-Gomez, I., Christopoulos, C., Langeland Ervik, H. L., Dunbar, O. R. A., Cohen, Y., & Schneider, T. (2022). Training physics-based machine-learning parameterizations with gradient-free ensemble Kalman methods. *Journal of Advances in Modeling Earth Systems*, 14(8), e2022MS003105. https://doi.org/10.1029/2022MS003105",
  "Schulman, J., Wolski, F., Dhariwal, P., Radford, A., & Klimov, O. (2017). Proximal Policy Optimization Algorithms. *arXiv preprint*, arXiv:1707.06347.",
  "Novati, G., de Laroussilhe, H. L., & Koumoutsakos, P. (2021). Automating turbulence modelling by multi-agent reinforcement learning. *Nature Machine Intelligence*, 3, 87–96. https://doi.org/10.1038/s42256-020-00272-0",
  "von Bassewitz, J.-P., Kaltenbach, S., & Koumoutsakos, P. (2025). Closure Discovery for Coarse-Grained Partial Differential Equations Using Grid-based Reinforcement Learning. *Proceedings of the Conference on Parsimony and Learning (PMLR)*, 280, 960–984.",
  "Frezat, H., Fablet, R., Balarac, G., & Le Sommer, J. (2026). Gradient-free online learning of subgrid-scale dynamics with neural emulators. *Journal of Advances in Modeling Earth Systems*, 18(8), e2023MS004140. https://doi.org/10.1029/2023MS004140",
  "Blumberg, A. F., & Mellor, G. L. (1987). A description of a three-dimensional coastal ocean circulation model. In *Three-Dimensional Coastal Ocean Models*, Coastal and Estuarine Sciences, 4, 1–16. https://doi.org/10.1029/CO004p0001"
];

export const nondiff2: BlogPost = {
  ...nondiff2Metadata,
  content: {
    zh: [
      {
        "type": "paragraph",
        "text": "把神经网络塞进三维海洋模式里，每小时调用一次网络输出动量和温盐修正，再交给物理求解器向前推进——如果模式本身可微，最直接的办法是让几小时后的预报误差穿过求解器一路反向传播回去（Solver BPTT）[1,2]。"
      },
      {
        "type": "paragraph",
        "text": "现在把自动微分彻底关掉，只留一个纯前向接口：训练程序可以重置初态、读出网络输入、改写网络送进求解器的输出、再看求解器跑完后的流场，却拿不到求解器的任何导数。"
      },
      {
        "type": "paragraph",
        "text": "遇到这种纯前向黑箱，常见替代路线各有卡壳的地方。进化策略（ES）[3] 把整条时空轨迹压成一个标量总损失去试探，参数一多便慢得受不了；集合卡尔曼反演（EKI）[4,5] 留住了误差向量，却始终跳不出初始集合的线性组合；强化学习（PPO、Closure-RL）[6–8] 缺少跨步空间状态雅可比，面对稠密多通道物理场很难把误差准确指回每个网格；神经代理器方法（Neural Emulator Method）[9] 先训一个可微替代模型代打反向传播，可代理模型在多步滚动里一旦漂移，算出来的梯度方向也跟着偏了。"
      },
      {
        "type": "paragraph",
        "text": "**FORGE（Forward-Only Response and Gauss–Newton Estimation）** 换了一种打法。论文主标题叫 *Sounding the Black Box*（叩响黑箱），借的是声学探测的意象：想摸清一片海域底下的声道结构，不必把海水抽干，只要往里发射几道已知的声波脉冲，听回波怎么变就能反推出来。训练嵌入黑箱里的神经网络也是同一个道理——网络自己的导数本来就能算，缺的只是求解器对网络输出的响应；与其把黑箱当铁板一块，不如往闭合输出里注入少量受控微扰，从前向轨迹的“回声”里把局部因果响应测出来。"
      },
      {
        "type": "heading",
        "text": "把梯度拆成能算的和要测的两半"
      },
      {
        "type": "paragraph",
        "text": "粗网格积分偏微分方程时，分辨不出来的次网格通量、反应速率或界面力会让轨迹越走越偏。把一次包含神经闭合的前向推进拆成三步（图 1a）：先从当前物理状态 $q_t$ 算出闭合输入 $x_t = F(q_t)$；再在可选的基础物理参数化 $g_0$ 上叠加神经网络 $G_\\theta$（参数 $\\theta \\in \\mathbb{R}^p$），输出 $a_t = g_0(x_t) + G_\\theta(x_t)$；最后交给物理步进算子推进到下一步 $q_{t+1} = H(q_t, a_t)$。"
      },
      {
        "type": "paragraph",
        "text": "把时间窗内各步状态相对细网格参考解的误差堆成残差向量 $r(\\theta) \\in \\mathbb{R}^N$，闭环训练最小化均方误差 $\\mathcal{L}(\\theta) = \\frac{1}{N}\\|r(\\theta)\\|_2^2$。记窗口里闭合输出对误差向量的跨步轨迹响应雅可比为 $\\mathcal{J}_a = \\mathrm{d}r/\\mathrm{d}a$，固定输入时网络输出对参数的雅可比为 $\\partial G_\\theta/\\partial\\theta$。哪怕用完全白盒的 Solver BPTT，算出来的精确梯度其实也不过是这两块相乘："
      },
      {
        "type": "equation",
        "text": "\\frac{\\mathrm{d}\\mathcal{L}(\\theta)}{\\mathrm{d}\\theta}\n= \\frac{2}{N}\\,\n\\underbrace{\\left(\\frac{\\partial G_\\theta}{\\partial\\theta}\\right)^{\\!\\top}}_{\\substack{\\text{网络雅可比}\\\\\\text{（自动微分直接给出）}}}\\;\n\\underbrace{\\mathcal{J}_a^{\\top}\\,r(\\theta)}_{\\substack{\\text{求解器响应}\\\\\\text{（前向接口未提供）}}}."
      },
      {
        "type": "paragraph",
        "text": "这个拆解把问题一刀切成了两半。前面那一半完全在白盒神经网络内部，直接自动微分就能拿到，不消耗一次物理求解；真正藏在黑箱里的是后面那一半，但它天然遵守时间因果律——某一步注进去的扰动只会影响后面的状态，绝不会倒流回过去。"
      },
      {
        "type": "image",
        "alt": "前向黑箱混合仿真设定与FORGE两阶段在线训练框架",
        "caption": "图 1：前向黑箱混合仿真设定与 FORGE 两阶段在线训练框架。（a）嵌入粗网格求解器 $F \\to g_\\theta \\to H$ 的神经闭合 $G_\\theta$，外部求解器仅返回前向轨迹。（b）每轮更新分两阶段：阶段一沿低维权重方向迈出第一步得到 $\\theta^{\\mathrm{I}}$；阶段二在 $\\theta^{\\mathrm{I}}$ 附近微扰闭合输出，拟合局部因果响应算子 $\\mathcal{R}$，反推出目标输出 $a_t^\\star$ 后经网络反向传播更新全部权重。来源：[FORGE 论文](https://arxiv.org/abs/2611.31964)图 2。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-2/fig1_overview.png",
        "width": 2200,
        "height": 962
      },
      {
        "type": "paragraph",
        "text": "围绕这个拆解，FORGE 每轮在线更新分两步推进（图 1b）：先在低维权重子空间里走出能稳住轨迹的第一步 $\\theta^{\\mathrm{I}}$，再围绕新轨迹叩响黑箱，在输出空间测出局部因果响应算子 $\\mathcal{R} \\approx \\mathcal{J}_a$，把黑箱闭环优化转化成神经网络上的有监督更新。"
      },
      {
        "type": "heading",
        "text": "先在低维子空间破冰，再听回声更新全网"
      },
      {
        "type": "paragraph",
        "text": "既然阶段二就能测出输出响应并更新全部权重，为什么还要先跑一个阶段一？原因很简单：零输出冷启动或者初期误差很大时，粗网格轨迹已经偏离参考解很远，非线性非常强；直接在这条跑偏的轨迹附近做局部线性响应拟合，很容易测歪方向、原地卡死。阶段一的任务就是先花少量前向计算，把轨迹往参考解那边稳稳推进一步。"
      },
      {
        "type": "paragraph",
        "text": "在几万、几十万参数的网络里随机挑权重方向并不划算，绝大部分扰动都会落在“权重动了、输出几乎没动”的方向上，白跑求解器。阶段一先借网络自身的可微性构造出少量互不重叠的权重方向，保证每次探测都真正推动输出。但步子迈出有限大小 $\\Delta\\theta$ 后，隐藏层非线性又会让实际输出偏离线性切线，产生非线性偏差 $R_{\\mathrm{nl}}(\\Delta\\theta)$。把网络写成最后一层线性读出 $h$ 乘上主干特征 $\\Phi(b;x)$，在送进物理求解器之前，就可以直接在缓存样本上用最小二乘反算一笔**读出层补偿**，把非线性漂移抵消掉："
      },
      {
        "type": "equation",
        "text": "\\Delta h_{\\mathrm{comp}}(\\Delta\\theta) = -\\Phi(b')^+\\,R_{\\mathrm{nl}}(\\Delta\\theta),"
      },
      {
        "type": "paragraph",
        "text": "其中 $b'$ 是移动后的主干权重，$\\Phi(b')^+$ 为特征矩阵的伪逆。沿着补偿后的这组低维方向做正负配对前向差分、解一个小规模阻尼高斯–牛顿步并用真实前向筛选步长，就得到了第一阶段权重 $\\theta^{\\mathrm{I}}$。"
      },
      {
        "type": "paragraph",
        "text": "阶段一用来破冰很趁手，可每轮只动少数几个参数方向，远远推不动高维的傅里叶神经算子（FNO）或三维卷积网络。阶段二于是换到闭合输出空间，真正开始“叩响黑箱”。"
      },
      {
        "type": "paragraph",
        "text": "围绕刚走出的轨迹，从同一初态出发，我们往闭合输出里注入几十组空间平滑、时间正交的正负配对小微扰 $\\pm\\delta a_t$，记录求解器返回的状态半差 $d_t = (q_t^+ - q_t^-)/2$。成对取半差会自动抵消二次非线性项，干干净净分离出一阶线性回声。"
      },
      {
        "type": "paragraph",
        "text": "靠区区几十组微扰当然拟合不出毫无结构的稠密大矩阵，但物理演化的回声自带清晰结构。二维周期算例里，状态扰动按时间一步步往下传：算子 $A_t$ 推进已有扰动，算子 $B_t$ 注入当步输出扰动，合起来构成因果响应算子 $\\mathcal{R} \\approx \\mathcal{J}_a$；三维封闭海盆不满足周期边界，则按小时耦合区间拟合分块因果响应。为了让算子贴近真实流场，局部响应系数允许随当前背景场空间变化——毕竟急流区和静水区的传波方式本来就不同。"
      },
      {
        "type": "paragraph",
        "text": "响应算子 $\\mathcal{R}$ 拟合好之后，给定阻尼 $\\mu > 0$，解一次阻尼正规方程就能反推出每一步理想的输出修正量 $\\Delta a$："
      },
      {
        "type": "equation",
        "text": "d_{t+1} = A_t d_t + B_t\\,\\delta a_t, \\qquad (\\mathcal{R}^\\top\\mathcal{R} + \\mu I)\\,\\Delta a = -\\mathcal{R}^\\top r(\\theta^{\\mathrm{I}})."
      },
      {
        "type": "paragraph",
        "text": "拿到每一步的目标输出 $a_t^\\star = a_t^{\\mathrm{I}} + \\Delta a_t$ 后，黑箱求解器就功成身退了。接下来直接在缓存输入上把 $a_t^\\star$ 当作监督目标，用普通的神经网络反向传播同步更新主干和读出层的全部参数（在三维海洋实现里则穿过拟合好的分块响应算子直接反传更新全网）："
      },
      {
        "type": "equation",
        "text": "\\theta_{\\mathrm{proj}} = \\arg\\min_\\theta \\frac{1}{T}\\sum_{t=0}^{T-1}\\ell_{\\mathrm{proj}}\\!\\bigl(g_\\theta(x_t^{\\mathrm{I}}),\\,a_t^\\star\\bigr) + \\lambda_\\theta\\|\\theta - \\theta^{\\mathrm{I}}\\|_2^2."
      },
      {
        "type": "paragraph",
        "text": "整段目标反演与全网权重更新**不消耗一次物理求解器调用**；更新完后，只需拿真实前向试两三个步长，挑误差最低的落子即可。这套做法在理论上并不要求 $\\mathcal{R}$ 完美复刻整个求解器——只要它在当前这一步要走的方向上响应测得够准，配合阻尼 $\\mu$ 就能把步长牢牢锁在安全范围内，保证真实黑箱闭环损失严格下降。"
      },
      {
        "type": "heading",
        "text": "从二维湍流到三维海洋：闭环精度、外推与算力账"
      },
      {
        "type": "paragraph",
        "text": "我们在五个纯前向混合算例上检验了 FORGE（图 2）：四个二维周期算例均以 FNO 作闭合，涵盖 Cahn–Hilliard 相分离、Gray–Scott 反应扩散、Kolmogorov 流体湍流和导向场磁流体（Guide-Field MHD）湍流；第五个是有界海盆上的三维原始方程海洋模式（POM）[10]，在 15 个垂向 $\\sigma$ 层上嵌入三维卷积闭合，预测斜压动量与温盐倾向。训练期间，所有求解器一律只提供前向轨迹，不向训练端暴露任何导数。"
      },
      {
        "type": "image",
        "alt": "五个二维与三维物理基准的闭环参考场及误差对比",
        "caption": "图 2：五个混合 PDE 算例的闭环参考场与误差对比。第一行为参考物理场；第二行与第三行在同列共享色标下分别给出未加闭合的粗网格物理基线与 FORGE 的逐点绝对误差。来源：[FORGE 论文](https://arxiv.org/abs/2611.31964)图 1。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-2/fig2_benchmarks_fields.png",
        "width": 2960,
        "height": 1152
      },
      {
        "type": "paragraph",
        "text": "表 1 汇总了主要纯前向对照与充分调优收敛后的白盒 Solver BPTT 参考。最末行的“相对白盒恢复率”，衡量的是 FORGE 相对粗网格基线打下来的测试误差降幅，占白盒 Solver BPTT 同一降幅的百分比。"
      },
      {
        "type": "table",
        "headers": [
          "方法",
          "2D Cahn–Hilliard ($\\times 10^{-5}$)",
          "2D Gray–Scott ($\\times 10^{-3}$)",
          "2D Kolmogorov NS ($\\times 10^{-3}$)",
          "2D Guide-Field MHD ($\\times 10^{-2}$)",
          "3D POM 4 小时测试 MSE",
          "3D POM 48 小时综合 NRMSE ($\\times 10^{-2}$)"
        ],
        "rows": [
          [
            "粗网格物理基线（$G_\\theta \\equiv 0$）",
            "$45.2$",
            "$125.8$",
            "$17.07$",
            "$6.81$",
            "$1.159$",
            "$8.67$"
          ],
          [
            "冻结离线预训练起点（$G_{\\theta_0}$）",
            "$26.6$",
            "未设置",
            "未设置",
            "未设置",
            "未设置",
            "未设置"
          ],
          [
            "Closure-RL[8]",
            "$17.9$",
            "$91.3$",
            "$13.97$",
            "$6.39$",
            "$1.118$",
            "$8.54$"
          ],
          [
            "Neural Emulator Method[9]",
            "$20.6$",
            "$77.2$",
            "$6.99$",
            "$6.80$",
            "$0.614$",
            "$7.72$"
          ],
          [
            "ES[3]",
            "$11.8$",
            "$105.1$",
            "$9.97$",
            "$5.50$",
            "$1.132$",
            "$8.58$"
          ],
          [
            "EKI[4,5]",
            "$10.3$",
            "$16.7$",
            "$6.80$",
            "$4.01$",
            "$1.159$",
            "$8.67$"
          ],
          [
            "**FORGE（本文方法）**",
            "**$4.1$**",
            "**$5.2$**",
            "**$4.35$**",
            "**$3.38$**",
            "**$0.347$**",
            "**$7.39$**"
          ],
          [
            "*Solver BPTT（白盒参考）*",
            "*$2.91$*",
            "*$1.01$*",
            "*$2.97$*",
            "*$2.90$*",
            "*$0.332$*",
            "*$9.27$*"
          ],
          [
            "*FORGE 相对白盒恢复率*",
            "*$97.1\\%$*",
            "*$96.6\\%$*",
            "*$90.2\\%$*",
            "*$87.7\\%$*",
            "*约 $98\\%$*",
            "*未定义*"
          ]
        ],
        "caption": "表 1：五个二维与三维算例上的闭环测试表现（同算例内各方法共享初始化；2D Cahn–Hilliard 采用共享离线预训练起点，其余四算例从零输出起步；Solver BPTT 取充分调优收敛后的最终参考值）。来源：[FORGE 论文](https://arxiv.org/abs/2611.31964)表 1–2 与附录表 D.1。"
      },
      {
        "type": "paragraph",
        "text": "结果很直白。在最难的三维海洋模式 4 小时测试里，粗网格基线 MSE 是 $1.159$，零阶权重搜索（ES、EKI）和强化学习几乎原地踏步，最强纯前向对照 Neural Emulator Method 压到了 $0.614$；FORGE 一步降到 $0.347$，离白盒 Solver BPTT 的 $0.332$ 只差一线，收回了约 $98\\%$ 的白盒降幅。四个二维算例走势一致，FORGE 全部拿到纯前向方法里的最低误差，恢复率都在 $88\\%$–$97\\%$ 之间。"
      },
      {
        "type": "paragraph",
        "text": "短窗精度达标还不算完，把二维 $20$ 步、三维 $4$ 小时窗口里训好的闭合直接外推到 $8\\times$–$12\\times$ 长度（二维 $160$ 步、三维 $48$ 小时），长时效表现更有意思（图 3）。在二维湍流和磁流体里，粗网格耗散不掉高波数截断波段（$k \\in [22, 31]$）的能量堆积，强化学习和神经代理器也没压住，FORGE 则稳稳压低了截断波段误差、贴近参考能谱。到了三维 POM 的 48 小时外推，白盒和黑盒甚至出现了分化：白盒 Solver BPTT 的海表动能谱误差最低（$2.77\\%$），但缓慢累积的自由面漂移把综合 NRMSE 推到了 $9.27\\times 10^{-2}$，反倒高过粗网格基线的 $8.67\\times 10^{-2}$；FORGE 在 24 小时和 48 小时都稳稳低于粗网格基线（48 小时降至 $7.39\\times 10^{-2}$），同时把 48 小时动能谱误差压低了 $12.3\\%$。"
      },
      {
        "type": "image",
        "alt": "长时效闭环滚动稳定性与高波数能谱诊断",
        "caption": "图 3：二维 Kolmogorov NS 与 Guide-Field MHD 上的长时效滚动稳定性与波数谱诊断。（a, b）跨越训练窗口（蓝底 $1$–$20$ 步）延展至 $160$ 步的累积验证误差。（c, d）第 $80$ 步的径向拟涡能谱 $Z(k)$ 与总能量谱 $E_u(k)+E_B(k)$，灰底标出网格截断波段 $k \\in [22, 31]$。来源：[FORGE 论文](https://arxiv.org/abs/2611.31964)图 3。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-2/fig3_longhorizon_spectra.png",
        "width": 4440,
        "height": 1488
      },
      {
        "type": "paragraph",
        "text": "再看最现实的算力账：每轮既要做阶段一破冰，又要做阶段二微扰探测，前向开销会不会反而更高？图 4 给出了实测答案——追平各算例最强纯前向对照的最终精度时，FORGE 反而少跑了约 $42\\%$–$80\\%$ 的前向窗口。在三维 POM 上用同一套 GPU 按实际训练时间来算，FORGE 只花 $3.9\\text{ GPU}\\cdot\\text{h}$ 就追平了 Neural Emulator Method 跑了 $11.4\\text{ GPU}\\cdot\\text{h}$ 才拿到的精度。之所以反而更省算力，是因为每一轮找出的更新方向足够准：在拟合时没见过的测试扰动上校验，因果算子 $\\mathcal{R}$ 和真实求解器差分的余弦相似度中位数达到 $0.89$–$0.98$（在 Kolmogorov 流上与精确白盒切线响应的余弦相似度中位数也有 $0.91$），省去了海量盲目试错。"
      },
      {
        "type": "image",
        "alt": "查询效率与三维POM同硬件实际训练耗时对比",
        "caption": "图 4：查询效率与同硬件算力成本对比。（a–c）2D Cahn–Hilliard、2D Kolmogorov NS 与 3D POM 上验证 MSE 随累计前向窗口滚动次数的变化，虚线为最强纯前向对照的最终精度，蓝圈标出 FORGE 首次达到该精度的位置。（d）3D POM 同硬件 GPU-小时开销对比。来源：[FORGE 论文](https://arxiv.org/abs/2611.31964)图 4。",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-2/fig4_efficiency_cost.png",
        "width": 4440,
        "height": 1512
      },
      {
        "type": "paragraph",
        "text": "FORGE 能靠前向运行就追平白盒，背后立着一个前提：物理轨迹对微小扰动的响应是平滑的。顺着这条思路往下走，把局部因果响应识别推向耦合气候模式、非结构网格和稀疏观测，还有很大的空间。可一旦面对带硬阈值的物理系统——比如同样微小的一点扰动，恰好让一条过载输电线路跳了闸，整条轨迹瞬间拐上另一条完全不同的分支——平滑响应的前提就不成立了。下一篇，我们来看怎么穿过硬开关去量出这个跨分支的损失差。"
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
        "text": "Imagine placing a neural network inside a three-dimensional ocean model. Once an hour, the network supplies momentum, temperature and salinity corrections, and the physical solver advances the state. If the model is differentiable, the most direct way to train the network is to backpropagate the forecast error several hours later through the solver (Solver BPTT)[1,2]."
      },
      {
        "type": "paragraph",
        "text": "Now turn off automatic differentiation through the solver. The training program can reset the initial state, read the network inputs, change the outputs passed to the solver and observe the flow field after a run. It has no access to solver derivatives."
      },
      {
        "type": "paragraph",
        "text": "Each familiar alternative has a limitation. Evolution strategies (ES)[3] compress an entire space-time trajectory into a scalar loss and become prohibitively slow as the parameter count grows. Ensemble Kalman inversion (EKI)[4,5] retains the residual vector, but its iterates stay in the span of the initial ensemble. Reinforcement learning (PPO, Closure-RL)[6–8] lacks a cross-step spatial state Jacobian, making it difficult to assign errors to individual cells of a dense multichannel field. The Neural Emulator Method[9] trains a differentiable surrogate for the backward pass, but when the surrogate drifts over a rollout, its gradient direction can drift too."
      },
      {
        "type": "paragraph",
        "text": "**FORGE (Forward-Only Response and Gauss–Newton Estimation)** takes a different approach. The title of our paper, *Sounding the Black Box*, borrows an idea from acoustics. To learn about an underwater sound channel, we can transmit a few known pulses and listen to the echoes. Training an embedded network poses a similar problem. We already know how to differentiate the network. What is missing is the solver's response to its outputs. A few controlled perturbations to those outputs let us measure a local causal response from the forward trajectories."
      },
      {
        "type": "heading",
        "text": "Splitting the gradient into what we can compute and what we must measure"
      },
      {
        "type": "paragraph",
        "text": "In coarse-grid PDE simulations, unresolved subgrid fluxes, reaction rates or interface forces can drive the trajectory away from the reference. Consider a forward step with a neural closure (Figure 1a). First compute the closure inputs $x_t = F(q_t)$ from the physical state $q_t$. Then add a neural network $G_\\theta$ with parameters $\\theta \\in \\mathbb{R}^p$ to an optional baseline physical parameterization $g_0$, producing $a_t = g_0(x_t) + G_\\theta(x_t)$. Finally, the physical update operator advances to $q_{t+1} = H(q_t, a_t)$."
      },
      {
        "type": "paragraph",
        "text": "Stack the differences between simulated states and fine-grid reference states over the window into a residual vector $r(\\theta) \\in \\mathbb{R}^N$. Closed-loop training minimizes the mean squared error $\\mathcal{L}(\\theta) = \\frac{1}{N}\\|r(\\theta)\\|_2^2$. Write $\\mathcal{J}_a = \\mathrm{d}r/\\mathrm{d}a$ for the cross-step Jacobian mapping closure-output perturbations to residual changes, and $\\partial G_\\theta/\\partial\\theta$ for the Jacobian of network outputs with respect to parameters at fixed inputs. Even the exact gradient from white-box Solver BPTT factors into these two pieces:"
      },
      {
        "type": "equation",
        "text": "\\frac{\\mathrm{d}\\mathcal{L}(\\theta)}{\\mathrm{d}\\theta}\n= \\frac{2}{N}\\,\n\\underbrace{\\left(\\frac{\\partial G_\\theta}{\\partial\\theta}\\right)^{\\!\\top}}_{\\substack{\\text{network Jacobian}\\\\\\text{(available from AD)}}}\\;\n\\underbrace{\\mathcal{J}_a^{\\top}\\,r(\\theta)}_{\\substack{\\text{solver response}\\\\\\text{(unavailable from forward runs)}}}."
      },
      {
        "type": "paragraph",
        "text": "The first factor is entirely inside the neural network. Ordinary AD computes it without a physical solve. The second is hidden inside the solver, but it obeys causality. A perturbation injected at a given step can affect only future states."
      },
      {
        "type": "image",
        "alt": "FORGE two-stage training with a forward-only hybrid simulator",
        "caption": "Figure 1. The forward-only hybrid solver and FORGE's two-stage online training. (a) A neural closure $G_\\theta$ is embedded in a coarse solver $F \\to g_\\theta \\to H$, which returns forward trajectories only. (b) Stage I takes a step along low-dimensional weight directions to obtain $\\theta^{\\mathrm{I}}$. Stage II perturbs closure outputs around $\\theta^{\\mathrm{I}}$, fits a local causal response operator $\\mathcal{R}$, infers target outputs $a_t^\\star$, and backpropagates through the network to update all weights. From Figure 2 of [the FORGE paper](https://arxiv.org/abs/2611.31964).",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-2/fig1_overview.png",
        "width": 2200,
        "height": 962
      },
      {
        "type": "paragraph",
        "text": "Each online update follows this factorization (Figure 1b). A first step in a low-dimensional weight subspace gives $\\theta^{\\mathrm{I}}$ and stabilizes the trajectory. We then probe the solver around the new trajectory, measure a local causal response operator $\\mathcal{R} \\approx \\mathcal{J}_a$ in output space, and turn the closed-loop optimization into a supervised network update."
      },
      {
        "type": "heading",
        "text": "Starting in a small subspace, then updating the full network from the echoes"
      },
      {
        "type": "paragraph",
        "text": "If Stage II can already measure output responses and update every weight, why start with Stage I? With a zero-output cold start or a large initial error, the coarse trajectory may lie far from the reference, where the response is highly nonlinear. Fitting a local linear model around this trajectory can give a poor direction and stall. Stage I spends a few forward runs moving the trajectory closer to the reference first."
      },
      {
        "type": "paragraph",
        "text": "Choosing random directions in a network with tens or hundreds of thousands of parameters wastes solver calls. Most perturbations change the weights considerably more than the outputs. Stage I uses the network derivative to construct a few nonoverlapping directions that each move the outputs appreciably. For a finite step $\\Delta\\theta$, hidden-layer nonlinearity introduces a deviation $R_{\\mathrm{nl}}(\\Delta\\theta)$ from the tangent prediction. Write the network as a final linear readout $h$ applied to backbone features $\\Phi(b;x)$. Before calling the physical solver, we can fit a **readout compensation** by least squares on cached samples to cancel that drift:"
      },
      {
        "type": "equation",
        "text": "\\Delta h_{\\mathrm{comp}}(\\Delta\\theta) = -\\Phi(b')^+\\,R_{\\mathrm{nl}}(\\Delta\\theta),"
      },
      {
        "type": "paragraph",
        "text": "Here $b'$ denotes the updated backbone weights and $\\Phi(b')^+$ is the pseudoinverse of the feature matrix. We take paired positive and negative forward differences along the compensated directions, solve a small damped Gauss–Newton problem, and screen step lengths with actual forward runs. This gives the Stage I weights $\\theta^{\\mathrm{I}}$."
      },
      {
        "type": "paragraph",
        "text": "Updating a handful of parameter directions per iteration is a good way to start, but it is too restrictive for a high-dimensional Fourier neural operator (FNO) or a three-dimensional convolutional network. Stage II moves to closure-output space to probe the black box directly."
      },
      {
        "type": "paragraph",
        "text": "Starting each run from the same initial state, we inject a few dozen pairs of small, spatially smooth and temporally orthogonal perturbations $\\pm\\delta a_t$ around the new trajectory. We record the half-difference $d_t = (q_t^+ - q_t^-)/2$ between the states returned for opposite perturbations. Taking the half-difference cancels quadratic terms and isolates the first-order response."
      },
      {
        "type": "paragraph",
        "text": "A few dozen probes cannot identify an arbitrary dense matrix. Physical evolution, however, gives the response structure. In our two-dimensional periodic examples, $A_t$ advances an existing state perturbation and $B_t$ injects the current output perturbation. Together they form the causal response operator $\\mathcal{R} \\approx \\mathcal{J}_a$. The three-dimensional enclosed basin is nonperiodic, so we fit a block-causal response across hourly coupling intervals. Local response coefficients can vary spatially with the background field. A jet and a patch of still water propagate disturbances differently."
      },
      {
        "type": "paragraph",
        "text": "Given the fitted response operator $\\mathcal{R}$ and damping $\\mu > 0$, a damped normal-equation solve gives the desired output correction $\\Delta a$ at each step:"
      },
      {
        "type": "equation",
        "text": "d_{t+1} = A_t d_t + B_t\\,\\delta a_t, \\qquad (\\mathcal{R}^\\top\\mathcal{R} + \\mu I)\\,\\Delta a = -\\mathcal{R}^\\top r(\\theta^{\\mathrm{I}})."
      },
      {
        "type": "paragraph",
        "text": "Once the target outputs $a_t^\\star = a_t^{\\mathrm{I}} + \\Delta a_t$ are available, we can set the solver aside. Using $a_t^\\star$ as supervision on cached inputs, ordinary network backpropagation updates all backbone and readout weights together. In the three-dimensional ocean implementation, we update the entire network by backpropagating directly through the fitted block response:"
      },
      {
        "type": "equation",
        "text": "\\theta_{\\mathrm{proj}} = \\arg\\min_\\theta \\frac{1}{T}\\sum_{t=0}^{T-1}\\ell_{\\mathrm{proj}}\\!\\bigl(g_\\theta(x_t^{\\mathrm{I}}),\\,a_t^\\star\\bigr) + \\lambda_\\theta\\|\\theta - \\theta^{\\mathrm{I}}\\|_2^2."
      },
      {
        "type": "paragraph",
        "text": "Target inversion and the full-network update together require **zero physical solver calls**. Afterward, we evaluate two or three step lengths with the real solver and choose the one with the smallest loss. The theory does not require $\\mathcal{R}$ to reproduce the entire solver. It needs sufficient accuracy along the proposed update direction. With suitable damping $\\mu$, the step can then stay within a range that strictly decreases the true closed-loop loss."
      },
      {
        "type": "heading",
        "text": "From two-dimensional turbulence to a three-dimensional ocean"
      },
      {
        "type": "paragraph",
        "text": "We evaluated FORGE on five forward-only hybrid problems (Figure 2). Four periodic two-dimensional cases use FNO closures: Cahn–Hilliard phase separation, Gray–Scott reaction–diffusion, Kolmogorov turbulence and guide-field magnetohydrodynamic (MHD) turbulence. The fifth is a three-dimensional primitive-equation ocean model (POM) in a bounded basin[10]. Its three-dimensional convolutional closure predicts baroclinic momentum, temperature and salinity tendencies on 15 vertical $\\sigma$ layers. All five solvers expose only forward trajectories during training."
      },
      {
        "type": "image",
        "alt": "Reference fields and pointwise errors for five PDE benchmarks",
        "caption": "Figure 2. Closed-loop reference fields and errors for five hybrid PDEs. The first row shows the reference fields. The second and third rows show pointwise absolute errors for the coarse physical baseline without a closure and for FORGE, using the same color scale within each column. From Figure 1 of [the FORGE paper](https://arxiv.org/abs/2611.31964).",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-2/fig2_benchmarks_fields.png",
        "width": 2960,
        "height": 1152
      },
      {
        "type": "paragraph",
        "text": "Table 1 compares the main forward-only methods with a fully tuned, converged white-box Solver BPTT reference. The final row gives the fraction of the white-box improvement recovered by FORGE. It divides FORGE's reduction in test error relative to the coarse baseline by the reduction achieved by Solver BPTT from that same baseline."
      },
      {
        "type": "table",
        "headers": [
          "Method",
          "2D Cahn–Hilliard ($\\times 10^{-5}$)",
          "2D Gray–Scott ($\\times 10^{-3}$)",
          "2D Kolmogorov NS ($\\times 10^{-3}$)",
          "2D Guide-Field MHD ($\\times 10^{-2}$)",
          "3D POM 4-hour test MSE",
          "3D POM 48-hour aggregate NRMSE ($\\times 10^{-2}$)"
        ],
        "rows": [
          [
            "Coarse physical baseline ($G_\\theta \\equiv 0$)",
            "$45.2$",
            "$125.8$",
            "$17.07$",
            "$6.81$",
            "$1.159$",
            "$8.67$"
          ],
          [
            "Frozen offline initialization ($G_{\\theta_0}$)",
            "$26.6$",
            "N/A",
            "N/A",
            "N/A",
            "N/A",
            "N/A"
          ],
          [
            "Closure-RL[8]",
            "$17.9$",
            "$91.3$",
            "$13.97$",
            "$6.39$",
            "$1.118$",
            "$8.54$"
          ],
          [
            "Neural Emulator Method[9]",
            "$20.6$",
            "$77.2$",
            "$6.99$",
            "$6.80$",
            "$0.614$",
            "$7.72$"
          ],
          [
            "ES[3]",
            "$11.8$",
            "$105.1$",
            "$9.97$",
            "$5.50$",
            "$1.132$",
            "$8.58$"
          ],
          [
            "EKI[4,5]",
            "$10.3$",
            "$16.7$",
            "$6.80$",
            "$4.01$",
            "$1.159$",
            "$8.67$"
          ],
          [
            "**FORGE (this work)**",
            "**$4.1$**",
            "**$5.2$**",
            "**$4.35$**",
            "**$3.38$**",
            "**$0.347$**",
            "**$7.39$**"
          ],
          [
            "*Solver BPTT (white-box reference)*",
            "*$2.91$*",
            "*$1.01$*",
            "*$2.97$*",
            "*$2.90$*",
            "*$0.332$*",
            "*$9.27$*"
          ],
          [
            "*Fraction of white-box improvement recovered by FORGE*",
            "*$97.1\\%$*",
            "*$96.6\\%$*",
            "*$90.2\\%$*",
            "*$87.7\\%$*",
            "*about $98\\%$*",
            "*undefined*"
          ]
        ],
        "caption": "Table 1. Closed-loop test results on the five two- and three-dimensional problems. Methods share an initialization within each problem. The two-dimensional Cahn–Hilliard case uses a common offline-pretrained starting point, while the other four start from zero output. Solver BPTT values are the final tuned, converged references. From Tables 1–2 and Appendix Table D.1 of [the FORGE paper](https://arxiv.org/abs/2611.31964)."
      },
      {
        "type": "paragraph",
        "text": "On the demanding four-hour three-dimensional ocean test, the coarse baseline had an MSE of $1.159$. Zeroth-order weight search (ES, EKI) and reinforcement learning barely improved on it. The strongest forward-only baseline, the Neural Emulator Method, reached $0.614$. FORGE reached $0.347$, close to the white-box Solver BPTT value of $0.332$, recovering about $98\\%$ of the white-box improvement. FORGE also had the lowest forward-only error in all four two-dimensional cases, recovering $88\\%$–$97\\%$ of the improvement."
      },
      {
        "type": "paragraph",
        "text": "We then extended rollouts to $8\\times$–$12\\times$ the training length, from $20$ to $160$ steps in two dimensions and from $4$ to $48$ hours in three (Figure 3). In two-dimensional turbulence and MHD, energy accumulated near the coarse-grid cutoff ($k \\in [22, 31]$). Reinforcement learning and the emulator left this buildup largely intact. FORGE reduced the cutoff-band error and tracked the reference spectra. In the 48-hour POM test, white-box Solver BPTT gave the lowest surface kinetic-energy spectral error ($2.77\\%$), yet gradual free-surface drift raised its aggregate NRMSE to $9.27\\times 10^{-2}$, above the coarse baseline of $8.67\\times 10^{-2}$. FORGE stayed below the baseline at both 24 and 48 hours, reaching $7.39\\times 10^{-2}$ at 48 hours and reducing 48-hour kinetic-energy spectral error by $12.3\\%$."
      },
      {
        "type": "image",
        "alt": "Long-horizon rollout errors and wavenumber spectra",
        "caption": "Figure 3. Long-rollout stability and wavenumber spectra for two-dimensional Kolmogorov Navier–Stokes and guide-field MHD. (a, b) Cumulative validation errors over $160$ steps, beyond the shaded training window of steps $1$–$20$. (c, d) Radial enstrophy spectrum $Z(k)$ and total energy spectrum $E_u(k)+E_B(k)$ at step $80$. Gray shading marks the grid cutoff band $k \\in [22, 31]$. From Figure 3 of [the FORGE paper](https://arxiv.org/abs/2611.31964).",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-2/fig3_longhorizon_spectra.png",
        "width": 4440,
        "height": 1488
      },
      {
        "type": "paragraph",
        "text": "Do the probes in two stages make training more expensive? To match the final accuracy of the strongest forward-only baseline in each case, FORGE used about $42\\%$–$80\\%$ fewer forward windows (Figure 4). On identical GPUs for three-dimensional POM, FORGE matched in $3.9\\text{ GPU}\\cdot\\text{h}$ the accuracy that took the Neural Emulator Method $11.4\\text{ GPU}\\cdot\\text{h}$. The measured responses explain this efficiency. On held-out perturbations, the median cosine similarity between the fitted causal operator $\\mathcal{R}$ and true solver differences was $0.89$–$0.98$. On Kolmogorov flow, the median similarity to the exact white-box tangent response was $0.91$. Such directions require far less trial and error."
      },
      {
        "type": "image",
        "alt": "Forward queries and GPU-hours required for training",
        "caption": "Figure 4. Query efficiency and computational cost on identical hardware. (a–c) Validation MSE versus cumulative forward-window rollouts for two-dimensional Cahn–Hilliard, two-dimensional Kolmogorov Navier–Stokes and three-dimensional POM. Dashed lines mark the strongest forward-only baseline's final accuracy. Blue circles mark where FORGE first reaches it. (d) GPU-hours on the same hardware for three-dimensional POM. From Figure 4 of [the FORGE paper](https://arxiv.org/abs/2611.31964).",
        "src": "/images/blog/when-physics-solvers-stop-being-differentiable-2/fig4_efficiency_cost.png",
        "width": 4440,
        "height": 1512
      },
      {
        "type": "paragraph",
        "text": "FORGE can approach white-box accuracy with forward runs under one condition: the trajectory must respond smoothly to small perturbations. Extending local causal response identification to coupled climate models, unstructured grids and sparse observations is an open direction. A hard threshold breaks that premise. A tiny change can trip an overloaded transmission line and send the rest of the trajectory down a different branch. In Part III we measure the loss difference across such switches."
      },
      {
        "type": "heading",
        "text": "References"
      },
      { "type": "references", "items": references }
    ],
  },
};
