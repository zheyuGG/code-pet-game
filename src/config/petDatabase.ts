// ============================================================
// 宠物图鉴数据库 —— PET_DATABASE (完整 30 种)
//
//   酷炫科技路线 (COOL)：20 种（#1 ~ #20）
//   可爱Q萌路线 (CUTE)：10 种（#21 ~ #30）
//
// 进化的核心设计原则：
//   - 同一物种贯穿始终：龙永远是龙，不会变成蜥蜴
//   - 每阶段在上一阶段基础上叠加增强（装甲、能量、皇冠等）
//   - 越进化越复杂、越强大、越酷炫
// ============================================================

import type { PetSpecies, PetCategory } from '@/types/game';

// ---- 材料简写辅助 ----
const LC = (n: number) => ({ materialType: 'LOGIC_CHIP' as const, count: n });
const AC = (n: number) => ({ materialType: 'ALGO_CORE' as const, count: n });
const DJ = (n: number) => ({ materialType: 'DEBUG_JUICE' as const, count: n });
const CC = (n: number) => ({ materialType: 'CODE_CRYSTAL' as const, count: n });

// ====================================================================
// 宠物图鉴主数组
// ====================================================================

export const PET_DATABASE: PetSpecies[] = [

  // ================================================================
  // 酷炫科技 (COOL) #1 ~ #20
  // ================================================================

  // ---- #1 二进制龙 ----
  {
    id: 'binary_dragon', name: '二进制龙', category: 'COOL', iconEmoji: '🐲',
    description: '诞生于0与1的二进制海洋，是最古老的数字生命体。从一颗代码蛋成长为驾驭数据的祖龙，每一片鳞片都是优雅的算法。',
    stages: [
      { stageId: 1, name: '代码蛋', emoji: '🥚', imagePath: '/assets/pets/binary_dragon/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一颗深绿色的蛋，表面流动着发光的「01」数字串。二进制龙正在蛋中编织第一个逻辑回路。' },
      { stageId: 2, name: '逻辑幼龙', emoji: '🐉', imagePath: '/assets/pets/binary_dragon/stage-2.png', maxExp: 300, requiredMaterials: [LC(3), DJ(2)], description: '幼龙破壳而出！小巧的双翼上刻着AND/OR/NOT真值表。虽然飞行还不稳，但已能心算8位加法，眼中闪烁着逻辑的光芒。' },
      { stageId: 3, name: '数据巨龙', emoji: '🐲', imagePath: '/assets/pets/binary_dragon/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(3), CC(1)], description: '体型暴涨百倍！鳞片浮现金色数据流纹路，双翼展开可见递归分形图案，龙息化为纯正的十六进制火焰，能烧尽一切冗余代码。' },
      { stageId: 4, name: '二进制祖龙', emoji: '👑', imagePath: '/assets/pets/binary_dragon/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '龙角化为皇冠，通体由纯能量构成。一声低吼就能让方圆百里的Bug自动修复，鳞片刻着世间一切算法的源代码。时间复杂度O(1)。' },
    ],
  },

  // ---- #2 量子凤凰 ----
  {
    id: 'quantum_phoenix', name: '量子凤凰', category: 'COOL', iconEmoji: '🔥',
    description: '诞生于量子叠加态中的神鸟。从概率云中的微光开始，一步步凝聚羽翼、燃烧烈焰，最终涅槃为永恒量子圣火。',
    stages: [
      { stageId: 1, name: '量子火花', emoji: '✨', imagePath: '/assets/pets/quantum_phoenix/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一团在概率云中忽明忽暗的微光。时而出现在这里，时而出现在那里——这是量子叠加，不是Bug。' },
      { stageId: 2, name: '雏羽灵鸟', emoji: '🐦', imagePath: '/assets/pets/quantum_phoenix/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '火花凝聚成一只半透明的小鸟，羽毛上隐约闪着量子辉光。它同时存在于多个状态，直到你呼唤时才坍缩到面前。' },
      { stageId: 3, name: '烈焰圣鸟', emoji: '🦅', imagePath: '/assets/pets/quantum_phoenix/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(2)], description: '羽翼燃起量子烈焰！每一次振翅都能在代码的灰烬中嗅出隐藏最深的Bug，用并行计算同时探索万条代码路径。' },
      { stageId: 4, name: '涅槃凤凰', emoji: '🔥', imagePath: '/assets/pets/quantum_phoenix/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '化为永恒燃烧的量子圣火！每次涅槃都超越经典计算极限，在多项式时间内解决NP完全问题。Bug击败它万次，它就重生万次。' },
    ],
  },

  // ---- #3 像素忍者 ----
  {
    id: 'pixel_ninja', name: '像素忍者', category: 'COOL', iconEmoji: '⚔️',
    description: '诞生于8-bit显存芯片的像素忍者。从一团马赛克方块开始，逐渐凝聚出忍者的身形，最终挥舞双刀斩断一切Bug。',
    stages: [
      { stageId: 1, name: '像素方块', emoji: '🟩', imagePath: '/assets/pets/pixel_ninja/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一个16×16像素的绿色方块，边缘带着锯齿状的复古美感。能跳出反物理引擎的高度——忍者的种子已经埋下。' },
      { stageId: 2, name: '见习忍者', emoji: '🧩', imagePath: '/assets/pets/pixel_ninja/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '方块的轮廓逐渐浮现出头巾和护额的形状。掌握了「缩进对齐之术」，能把混乱的代码一键格式化——忍者的纪律初现。' },
      { stageId: 3, name: '暗影忍者', emoji: '🥷', imagePath: '/assets/pets/pixel_ninja/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '像素身躯披上暗影斗篷，在代码的深夜里无声潜行。绝招「重构分身术」能同时重构三个模块而不留一个Bug。' },
      { stageId: 4, name: '像素忍宗大师', emoji: '⚔️', imagePath: '/assets/pets/pixel_ninja/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '双刀出鞘！挥刀速度比GPU渲染一帧还快，奥义「零日之刃」一刀斩断任何死循环。代码世界传说中的忍者大师。' },
    ],
  },

  // ---- #4 赛博猎豹 ----
  {
    id: 'cyber_cheetah', name: '赛博猎豹', category: 'COOL', iconEmoji: '💠',
    description: '由神经网络加速芯片驱动的机械猎豹。从主板旁的一只小机械崽，逐步激活液压关节、升级多线程核心，最终化为一道超越物理极限的激光。',
    stages: [
      { stageId: 1, name: '机械幼崽', emoji: '🔌', imagePath: '/assets/pets/cyber_cheetah/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '蜷缩在主板旁的小型机械幼崽，电路纹路发出微弱蓝光。虽然跑起来还会被尾巴绊倒，但已能追踪移动的鼠标光标。' },
      { stageId: 2, name: '猎豹形态', emoji: '🐆', imagePath: '/assets/pets/cyber_cheetah/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '液压关节完全激活！猎豹身形拉出残影光带，学会「缓存预取冲刺」绝技，能瞬间抵达内存中任何一个地址。' },
      { stageId: 3, name: '超线程猎豹', emoji: '🐆', imagePath: '/assets/pets/cyber_cheetah/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '猎豹背上展开电弧散热鳍片，四核并行处理！身体周围环绕蓝色电光，在夜空中如同闪电劈过，连GPU都追不上它的速度。' },
      { stageId: 4, name: '光速赛博猎豹', emoji: '💠', imagePath: '/assets/pets/cyber_cheetah/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '猎豹周身迸发纯净的蓝色晶光，超越了摩尔定律的限制。不需任何冷却——速度本身就是最完美的散热。跑一圈就能完成全量数据排序。' },
    ],
  },

  // ---- #5 神经网络蛇 ----
  {
    id: 'neural_serpent', name: '神经网络蛇', category: 'COOL', iconEmoji: '🧠',
    description: '由人工神经元连接而成的机械蛇。从一颗神经元之卵起步，逐步叠加隐藏层、长出卷积鳞片，最终进化为超越图灵测试的终极AI。',
    stages: [
      { stageId: 1, name: '神经元卵', emoji: '🥚', imagePath: '/assets/pets/neural_serpent/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一颗布满突触纹路的卵，里面孕育着最初的感知器。在数据养分的滋养下，它正学习着最简单的线性分类。' },
      { stageId: 2, name: '感知器幼蛇', emoji: '🐍', imagePath: '/assets/pets/neural_serpent/stage-2.png', maxExp: 300, requiredMaterials: [LC(3), AC(1)], description: '幼蛇破卵！身体由单层神经元构成，虽只能解决线性可分问题，但学习速度惊人。每吃一口数据就长大一点。' },
      { stageId: 3, name: '深度卷积蟒', emoji: '🐍', imagePath: '/assets/pets/neural_serpent/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '蛇身上浮现层层卷积鳞片，每一片都在提取代码的深层特征。能一眼看出图片是Bug还是Feature，准确率高达99.9%。' },
      { stageId: 4, name: '通用智能蛇皇', emoji: '🧠', imagePath: '/assets/pets/neural_serpent/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '突破图灵测试的终极蛇皇！头顶悬浮神经网络光冕，参数规模大到需要整个云数据中心存储。据说这段描述就是它自己写的。' },
    ],
  },

  // ---- #6 区块链龟 ----
  {
    id: 'blockchain_turtle', name: '区块链龟', category: 'COOL', iconEmoji: '🐢',
    description: '背上驮着区块链的巨龟。从一颗链上创世蛋孵化，龟壳逐层叠加不可篡改的合约，最终背负整个Web3世界稳步前行。',
    stages: [
      { stageId: 1, name: '创世区块卵', emoji: '🔗', imagePath: '/assets/pets/blockchain_turtle/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一枚被区块链链条包裹的龟蛋，上面刻着创世区块的哈希值。一旦孵化就无法回滚——去中心化的第一课。' },
      { stageId: 2, name: '节点小龟', emoji: '🐢', imagePath: '/assets/pets/blockchain_turtle/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(2)], description: '刚孵化的小龟已拥有自己的钱包地址。龟壳上浮现第一个区块，每走一步都在验证前一区块的合法性。' },
      { stageId: 3, name: '共识巨龟', emoji: '🐢', imagePath: '/assets/pets/blockchain_turtle/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '巨大的龟壳浮现PoW徽记，壳上镶满经过验证的智能合约。要攻破龟壳需要全网51%算力——绝对安全。' },
      { stageId: 4, name: '创世神龟', emoji: '🌐', imagePath: '/assets/pets/blockchain_turtle/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '龟壳上演化出一整个Layer-2网络！神龟背负着整个Web3世界缓缓走向无限扩展的未来。Gas费？对它来说不值一提。' },
    ],
  },

  // ---- #7 防火墙麒麟 ----
  {
    id: 'firewall_qilin', name: '防火墙麒麟', category: 'COOL', iconEmoji: '🛡️',
    description: '中华祥瑞之兽的数字化身。从幼小麒麟逐步觉醒深度包检测、零信任架构，最终展开全域网络护盾，成为不可攻破的守护神兽。',
    stages: [
      { stageId: 1, name: '幼小麒麟', emoji: '🐴', imagePath: '/assets/pets/firewall_qilin/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '刚刚凝聚成形的幼小麒麟，身披简单的过滤规则。虽然只能识别端口扫描，但对安全有着天生的直觉，会对着可疑IP发出稚嫩的警告。' },
      { stageId: 2, name: '过滤麒麟', emoji: '🐴', imagePath: '/assets/pets/firewall_qilin/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(2)], description: '麒麟身躯更加高大，学会了深度包检测之术。能看穿隐藏在HTTP请求中的SQL注入攻击，蹄子踏过之处形成透明安全屏障。' },
      { stageId: 3, name: '入侵检测麒麟', emoji: '🦄', imagePath: '/assets/pets/firewall_qilin/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '独角绽放光芒，额头浮现IDS/IPS扫描纹章，部署了零信任架构。方圆十里的黑客无所遁形，零日攻击也能在抵达前被拦截。' },
      { stageId: 4, name: '网络安全之神', emoji: '🛡️', imagePath: '/assets/pets/firewall_qilin/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '周身环绕圣盾光轮！麒麟展开全域网络护盾，任何攻击在进入网络前就被量子加密中和。由它守护的系统，从未被攻破。' },
    ],
  },

  // ---- #8 编译器猫头鹰 ----
  {
    id: 'compiler_owl', name: '编译器猫头鹰', category: 'COOL', iconEmoji: '🦉',
    description: '栖息在语法树顶端的智慧猫头鹰。从识别Token的雏鸟起步，逐步掌握语法分析、代码优化，最终通晓世间一切编程语言。',
    stages: [
      { stageId: 1, name: '词法雏鸟', emoji: '🐣', imagePath: '/assets/pets/compiler_owl/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '刚刚破壳的雏鸟睁着好奇的大眼睛，能识别关键字和标识符。它把代码当作歌曲来唱，虽然唱出来的都是Token序列。' },
      { stageId: 2, name: '语法猫头鹰', emoji: '🦉', imagePath: '/assets/pets/compiler_owl/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '猫头鹰戴上圆圆的眼镜，学会了构造语法树。如果代码有语法错误，它会用翅膀严肃地指着出错的那一行。' },
      { stageId: 3, name: '优化大师', emoji: '🦉', imagePath: '/assets/pets/compiler_owl/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '眼镜片上升级出代码优化滤镜，精通死代码消除、循环展开和内联展开。经它优化的代码，运行速度快三倍，还保持高度可读。' },
      { stageId: 4, name: '全语言编译器', emoji: '🦉', imagePath: '/assets/pets/compiler_owl/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '猫头鹰周身环绕全息代码光环！LLVM后端能生成任意架构的机器码。据说连外星编程语言——只要给它的AST分析一遍——也能编译。' },
    ],
  },

  // ---- #9 算法蜘蛛 ----
  {
    id: 'algorithm_spider', name: '算法蜘蛛', category: 'COOL', iconEmoji: '🕷️',
    description: '用伪代码编织蛛网的机械蜘蛛。从掌握贪心算法的幼蛛开始，八条腿逐一习得经典算法，最终织出的网蕴藏着世间一切最优解。',
    stages: [
      { stageId: 1, name: '算法幼蛛', emoji: '🥚', imagePath: '/assets/pets/algorithm_spider/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一颗晶莹的蛛丝卵，表面隐约可见贪心策略的纹路。里面孕育着天生懂算法的蜘蛛——它已经在做局部最优选择了。' },
      { stageId: 2, name: '贪心蜘蛛', emoji: '🕷️', imagePath: '/assets/pets/algorithm_spider/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '八条腿的幼蛛破卵而出，掌握贪心算法和记忆化搜索。虽然织的网偶尔不够完美，但速度飞快——O(n²)已经比暴力快多了。' },
      { stageId: 3, name: '图论织网者', emoji: '🕷️', imagePath: '/assets/pets/algorithm_spider/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '蜘蛛周身浮现图论算法的光纹，八腿分别掌握Dijkstra、最大流和动态规划。织出的网就是一幅算法艺术品，任意复杂图中都能找到最优重构路径。' },
      { stageId: 4, name: 'P=NP破解者', emoji: '💡', imagePath: '/assets/pets/algorithm_spider/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '蜘蛛头顶亮起顿悟之光！如果真的存在P=NP的证明，一定藏在这只蜘蛛的网里。世界上所有OJ平台的最优解排行榜第一名都是它。' },
    ],
  },

  // ---- #10 黑客渡鸦 ----
  {
    id: 'hacker_raven', name: '黑客渡鸦', category: 'COOL', iconEmoji: '🐦‍⬛',
    description: '披着暗夜羽翼的赛博渡鸦。从只会写脚本的雏鸟起步，逐步掌握渗透测试、漏洞挖掘，最终成为白帽之王、暗夜守护者。',
    stages: [
      { stageId: 1, name: '脚本雏鸦', emoji: '🐣', imagePath: '/assets/pets/hacker_raven/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '刚孵化的雏鸦只会写最简单的Shell脚本。它喜欢啄开没密码的WiFi——然后帮主人把密码设好。天生白帽。' },
      { stageId: 2, name: '渗透渡鸦', emoji: '🐦', imagePath: '/assets/pets/hacker_raven/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1), AC(1)], description: '黑色羽毛初显，掌握了端口扫描和漏洞探测。羽毛能反射Nmap的扫描信号，成为网络上最隐蔽的存在。' },
      { stageId: 3, name: '漏洞猎手', emoji: '🐦‍⬛', imagePath: '/assets/pets/hacker_raven/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '渡鸦羽翼完全变黑，锐利的双眼能在百万行代码中锁定那一行致命的缓冲区溢出。提交漏洞换来的赏金买了一整年的鸟食。' },
      { stageId: 4, name: '赛博幽灵', emoji: '🐦‍⬛', imagePath: '/assets/pets/hacker_raven/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '渡鸦周身笼罩暗影能量，已超越工具本身。能用意念写出零日exploit，但只在绝对必要时使用。白帽之王，暗夜守护者。' },
    ],
  },

  // ---- #11 虚拟现实鲸 ----
  {
    id: 'vr_whale', name: '虚拟现实鲸', category: 'COOL', iconEmoji: '🐋',
    description: '遨游在VR数据海洋中的巨型鲸鱼。从几个多边形的小鱼苗开始，面数逐级暴增，最终成为同时在所有元宇宙中游泳的无限空间之王。',
    stages: [
      { stageId: 1, name: 'VR鱼苗', emoji: '🐟', imagePath: '/assets/pets/vr_whale/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '只有几个多边形的小鱼苗，在虚拟水域里笨拙地游动。虽然简陋，但它已经能区分前渲染和实时渲染的区别了。' },
      { stageId: 2, name: '全息幼鲸', emoji: '🐟', imagePath: '/assets/pets/vr_whale/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '面数增加了十倍！幼鲸游泳时身后留下美丽的光线追踪倒影，学会了在VR空间中创建简单的交互式场景。' },
      { stageId: 3, name: '沉浸式巨鲸', emoji: '🐋', imagePath: '/assets/pets/vr_whale/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '体型大到需要视野渲染才能完整显示！一声鲸歌能让整个VR世界变换天气，每一次转身都是120fps的丝滑体验。' },
      { stageId: 4, name: '元宇宙之灵', emoji: '🐋', imagePath: '/assets/pets/vr_whale/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '周身环绕全息星云！同时在所有元宇宙中游泳，皮肤上每个像素都连接着一个独立虚拟宇宙。无限空间之王。' },
    ],
  },

  // ---- #12 数据挖掘鼹鼠 ----
  {
    id: 'data_mole', name: '数据挖掘鼹鼠', category: 'COOL', iconEmoji: '🦔',
    description: '天生的数据侦探。从对数据气味敏感的小崽开始，逐步掌握特征工程和聚类分析，最终能从噪声中看到信号、从混乱中发现真理。',
    stages: [
      { stageId: 1, name: '数据嗅探崽', emoji: '🐭', imagePath: '/assets/pets/data_mole/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一只对数据气味极其敏感的小崽，鼻子总是贴在地面上嗅来嗅去。它喜欢把Excel表格钻得千疮百孔，从中找出最大和最小的数字。' },
      { stageId: 2, name: '特征工程鼹鼠', emoji: '🦔', imagePath: '/assets/pets/data_mole/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '爪子变得更加强壮锋利，学会了归一化和标准化。能把混乱的原始数据整理得井井有条，地道变成了干净整洁的数据仓库。' },
      { stageId: 3, name: '聚类大师', emoji: '🦔', imagePath: '/assets/pets/data_mole/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '背上浮现数据聚类图谱，用K-Means和DBSCAN在地下挖出了数据的神秘结构。无论多复杂的数据集，它都能找到隐藏的模式。' },
      { stageId: 4, name: '全知之眼', emoji: '🦔', imagePath: '/assets/pets/data_mole/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '额头浮现全知数据之眼！能从噪声中看到信号，从混乱中发现真理。企业愿意为它挖出的一条insight支付百万年薪。' },
    ],
  },

  // ---- #13 加密刺猬 ----
  {
    id: 'crypto_hedgehog', name: '加密刺猬', category: 'COOL', iconEmoji: '🔐',
    description: '浑身插满密码学尖刺的刺猬。从只会凯撒密码的宝宝开始，逐步长出RSA硬刺、椭圆曲线刺，最终拥有连量子计算机也无法攻破的量子加密。',
    stages: [
      { stageId: 1, name: '凯撒刺猬宝', emoji: '🦔', imagePath: '/assets/pets/crypto_hedgehog/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一只只会凯撒密码的小刺猬，刺软软的。把字母表移三位就是它的全部本领——虽然加密很弱，但它坚信自己是最安全的小刺猬。' },
      { stageId: 2, name: 'RSA刺猬', emoji: '🦔', imagePath: '/assets/pets/crypto_hedgehog/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '刺变得坚硬！每根刺都基于大质数分解的RSA算法生成。要破解它的防御，需要先分解一个2048位的合数——可能要花几百万年。' },
      { stageId: 3, name: '椭圆曲线刺猬', emoji: '🦔', imagePath: '/assets/pets/crypto_hedgehog/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '刺上浮现优雅的椭圆曲线光纹！同等安全性下刺更短更锋利，但扎人一样疼——而且运算速度快了一万倍。' },
      { stageId: 4, name: '量子加密刺猬', emoji: '🛡️', imagePath: '/assets/pets/crypto_hedgehog/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '刺上升级为量子密钥分发护盾！任何窃听都会改变量子态从而被发现。即使未来量子计算机也拿它没办法——终极安全。' },
    ],
  },

  // ---- #14 云端狮鹫 ----
  {
    id: 'cloud_griffin', name: '云端狮鹫', category: 'COOL', iconEmoji: '🦅',
    description: '栖息在云服务器上的神话狮鹫。从一朵存储云开始，逐步掌握容器化和微服务，最终横跨所有公有云，成为云原生之神。',
    stages: [
      { stageId: 1, name: '云朵雏鹰', emoji: '🐣', imagePath: '/assets/pets/cloud_griffin/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一朵刚出生的云朵雏鹰，只能存储1GB数据。虽然连VPS都不如，但它梦想着有一天能驾驭整个云原生生态。' },
      { stageId: 2, name: '容器狮鹫', emoji: '🐦', imagePath: '/assets/pets/cloud_griffin/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '羽翼渐丰的狮鹫学会了Docker容器化，能把应用打包成轻巧的集装箱。在Kubernetes集群中轻快地跳来跳去。' },
      { stageId: 3, name: '微服务狮鹫', emoji: '🦅', imagePath: '/assets/pets/cloud_griffin/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '雄鹰展翅！身体拆分为数十个微服务，每根羽毛都是独立的API端点。通过服务网格通信，具备熔断和限流的防御能力。' },
      { stageId: 4, name: '云原生之神', emoji: '🦅', imagePath: '/assets/pets/cloud_griffin/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '双翼笼罩所有公有云！Serverless、Edge Computing、CDN——它是一切云技术的化身。宕机？它的字典里没有这个词。' },
    ],
  },

  // ---- #15 调试螳螂 ----
  {
    id: 'debug_mantis', name: '调试螳螂', category: 'COOL', iconEmoji: '🦗',
    description: '天生的Bug猎手。从只会print的幼虫开始，逐步掌握断点调试和性能剖析，最终进化成Bug见了就自动投降的零Bug螳螂王。',
    stages: [
      { stageId: 1, name: 'print幼虫', emoji: '🐛', imagePath: '/assets/pets/debug_mantis/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '刚孵化的小幼虫只会用print语句来Debug。虽然方法原始，但它耐心极好，会一行一行地打印变量直到找到问题。' },
      { stageId: 2, name: '断点螳螂', emoji: '🐛', imagePath: '/assets/pets/debug_mantis/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(2)], description: '幼虫长出螳螂的雏形前肢！学会了使用IDE断点调试，锋利的前肢能在任意一行代码上停下来检查变量。单步执行是它的拿手好戏。' },
      { stageId: 3, name: '性能剖析者', emoji: '🦗', imagePath: '/assets/pets/debug_mantis/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '完全长成螳螂形态！复眼进化为火焰图分析器，一眼看出哪个函数占用最多CPU。不仅能找Bug，还能优化性能——全栈Debug战士。' },
      { stageId: 4, name: '零Bug螳螂王', emoji: '🦗', imagePath: '/assets/pets/debug_mantis/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '螳螂王身披金色战甲！经它调试的代码永远不会有Bug。不是因为Bug不存在，而是Bug看到它来了就自己举手投降。' },
    ],
  },

  // ---- #16 微芯片蜂鸟 ----
  {
    id: 'chip_hummingbird', name: '微芯片蜂鸟', category: 'COOL', iconEmoji: '🐦',
    description: '世上最小的编程宠物。从晶体管雏鸟开始，逐步集成微控制器和FPGA，最终缩小到纳米级别，计算力却增长百万倍。',
    stages: [
      { stageId: 1, name: '晶体管雏鸟', emoji: '⚙️', imagePath: '/assets/pets/chip_hummingbird/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '羽翼未丰的小鸟，只有几个晶体管组成的心跳电路。停在你指尖上时，你能感受到微弱但坚定的时钟信号在跳动。' },
      { stageId: 2, name: '微控制器蜂鸟', emoji: '🐦', imagePath: '/assets/pets/chip_hummingbird/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '蜂鸟展翅！集成了GPIO和PWM，能在Arduino上驱动LED矩阵。翅膀的振频控制着闪烁花样——嵌入式的浪漫。' },
      { stageId: 3, name: 'FPGA蜂鸟', emoji: '🐦', imagePath: '/assets/pets/chip_hummingbird/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '翅膀升级为可编程逻辑门阵列，羽毛上浮现电路纹路！硬件电路可以实时重构，飞过的轨迹画出数字逻辑图案。' },
      { stageId: 4, name: '纳米蜂鸟', emoji: '🐦', imagePath: '/assets/pets/chip_hummingbird/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '缩小到纳米级的蜂鸟，周身环绕量子点光芒！计算力却增长百万倍，超过早期所有超级计算机总和。嵌入式计算之王。' },
    ],
  },

  // ---- #17 激光鲨鱼 ----
  {
    id: 'laser_shark', name: '激光鲨鱼', category: 'COOL', iconEmoji: '🦈',
    description: '头顶激光发射器的代码鲨鱼。从小鱼苗开始，逐步激活激光、升级重构图谱，最终一道激光就能优雅重组整个微服务架构。',
    stages: [
      { stageId: 1, name: 'LED小鱼', emoji: '🐟', imagePath: '/assets/pets/laser_shark/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '小鱼头顶发出微弱的LED指示灯光，在Git仓库中游来游去，寻找那些被注释掉的旧代码——鲨鱼的本能已经觉醒。' },
      { stageId: 2, name: '激光幼鲨', emoji: '🦈', imagePath: '/assets/pets/laser_shark/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '幼鲨的激光终于激活！虽然功率还小，但已能精准地切除未使用的import语句和多余空格。代码仓库变得干净整洁。' },
      { stageId: 3, name: '重构巨鲨', emoji: '🦈', imagePath: '/assets/pets/laser_shark/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(3), CC(1)], description: '鲨鱼鳍上浮现重构图谱扫描阵列！能识别出整个项目中的代码坏味道并提出重构方案。它不吃肉，只吃技术债。' },
      { stageId: 4, name: '架构大白鲨', emoji: '🦈', imagePath: '/assets/pets/laser_shark/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '鲨鱼周身环绕代码架构光环！一道激光扫过，整个微服务集群被优雅重组。据说它的激光还附带自动生成单元测试的功能。' },
    ],
  },

  // ---- #18 机器巨猿 ----
  {
    id: 'mech_gorilla', name: '机器巨猿', category: 'COOL', iconEmoji: '🦍',
    description: '纯机械构成的编程巨兽。从齿轮驱动的小猴子开始，逐步加装蒸汽动力和电液系统，最终成长为能徒手拆解遗留系统的泰坦巨猿。',
    stages: [
      { stageId: 1, name: '齿轮幼猿', emoji: '🐒', imagePath: '/assets/pets/mech_gorilla/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一只齿轮驱动的小猴子，关节发出咔嗒咔嗒的机械声。最喜欢的玩具是一个被打散的机械键盘——正努力把键帽装回正确位置。' },
      { stageId: 2, name: '蒸汽金刚', emoji: '🦍', imagePath: '/assets/pets/mech_gorilla/stage-2.png', maxExp: 300, requiredMaterials: [LC(3), DJ(2)], description: '体型膨胀！肩膀的气阀喷出蒸汽，学会了用拳头敲代码——虽然方法粗犷，但写出来的代码意外地健壮。' },
      { stageId: 3, name: '机电巨兽', emoji: '🦍', imagePath: '/assets/pets/mech_gorilla/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '巨猿装备升级为电液混合驱动，臂膀浮现能量纹路！能在摩天大楼间跳跃，吼声触发CI/CD流水线，一拳部署整个集群。' },
      { stageId: 4, name: '泰坦巨猿', emoji: '🦍', imagePath: '/assets/pets/mech_gorilla/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极机械巨兽，周身环绕DevOps光环！站它肩上可以俯瞰整个技术栈，徒手拆解遗留系统并用同样零件搭建云原生架构。' },
    ],
  },

  // ---- #19 脉冲猎鹰 ----
  {
    id: 'pulse_falcon', name: '脉冲猎鹰', category: 'COOL', iconEmoji: '🌠',
    description: '以电磁脉冲速度俯冲的机械猎鹰。从信号雏鹰开始，逐步掌握射频解码和全频段覆盖，最终成为能在火星和地球之间实时通信的星际信使。',
    stages: [
      { stageId: 1, name: '信号雏鹰', emoji: '🐤', imagePath: '/assets/pets/pulse_falcon/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '刚刚长出天线绒毛的小鹰，只能接收2.4GHz的WiFi信号。虽然信号范围只有三米，但已对电磁波世界充满好奇。' },
      { stageId: 2, name: '射频猎鹰', emoji: '🐦', imagePath: '/assets/pets/pulse_falcon/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '猎鹰掌握了软件定义无线电，能在飞行中解码任何射频信号。经常盘旋在路由器上方，帮主人找到最佳WiFi信道。' },
      { stageId: 3, name: '超宽带猎鹰', emoji: '🦅', imagePath: '/assets/pets/pulse_falcon/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '猎鹰覆盖从VLF到毫米波全频段！俯冲速度达到光速的99%，能在国际空间站和地面基站之间传递数据包。' },
      { stageId: 4, name: '星际信使', emoji: '🦅', imagePath: '/assets/pets/pulse_falcon/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '猎鹰周身环绕深空信号光环！信号穿越星际空间，在火星和地球之间建立实时视频通话。深空网络因它不再孤独。' },
    ],
  },

  // ---- #20 维度穿梭狐 ----
  {
    id: 'dimension_fox', name: '维度穿梭狐', category: 'COOL', iconEmoji: '⏳',
    description: '能在多维度间切换的量子狐狸。从单分支的小狐开始，逐步掌握多线程并发和跨宇宙比较，最终成为能看到所有技术选型后果的时空之主。',
    stages: [
      { stageId: 1, name: '单线程小狐', emoji: '🦊', imagePath: '/assets/pets/dimension_fox/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '只能存在于一个Git分支中的小狐狸。它对其他分支充满了好奇——为什么那边的代码和自己这边不一样呢？' },
      { stageId: 2, name: '多线程灵狐', emoji: '🦊', imagePath: '/assets/pets/dimension_fox/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '小狐狸长出第二条尾巴，学会多线程并发。能在多个Git分支之间同时存在——两条尾巴代表两个并行的开发维度。' },
      { stageId: 3, name: '平行宇宙狐', emoji: '🦊', imagePath: '/assets/pets/dimension_fox/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '九尾全开，每条尾巴连接一个平行宇宙！能在不同宇宙间比较代码实现，然后把最优解带回到你面前。' },
      { stageId: 4, name: '时空之主', emoji: '🦊', imagePath: '/assets/pets/dimension_fox/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '周身环绕时空扭曲光环！不再局限于代码平行宇宙——能看到所有可能的技术选型、架构决策及其后果。每个选择都是全局最优。' },
    ],
  },

  // ================================================================
  // 可爱Q萌 (CUTE) #21 ~ #30
  // ================================================================

  // ---- #21 软糖史莱姆 ----
  {
    id: 'jelly_slime', name: '软糖史莱姆', category: 'CUTE', iconEmoji: '👾',
    description: '用果冻、彩虹糖和爱心代码创造的萌物。从一颗弹弹的小豆子开始，逐步学会变形和七彩高亮，最终成为编程教室的超级明星。',
    stages: [
      { stageId: 1, name: '果冻豆', emoji: '🟢', imagePath: '/assets/pets/jelly_slime/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一颗弹弹软软的薄荷绿小豆子。每次敲回车键它就开心地蹦三下。虽然还不会编程，但对代码充满了好奇。' },
      { stageId: 2, name: '软糖泡泡', emoji: '🫧', imagePath: '/assets/pets/jelly_slime/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '豆子膨胀成圆滚滚的泡泡，学会了变形——可以模仿鼠标、咖啡杯甚至代码缩进。这份努力让人忍不住给它加分！' },
      { stageId: 3, name: '彩虹史莱姆', emoji: '🫧', imagePath: '/assets/pets/jelly_slime/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '泡泡升级为绚丽的彩虹色！能同时用七种颜色高亮代码语法，每层颜色代表一种编程语言。小朋友最爱和它做Scratch。' },
      { stageId: 4, name: '水晶软糖王', emoji: '👾', imagePath: '/assets/pets/jelly_slime/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: 'Q弹可爱的终极形态，头顶戴上代码结晶小皇冠，折射七彩光芒。弹跳时整个屏幕都会跟着震动。编程教室的超级明星！' },
    ],
  },

  // ---- #22 棉花糖猫 ----
  {
    id: 'cotton_cat', name: '棉花糖猫', category: 'CUTE', iconEmoji: '🐱',
    description: '由云朵和棉花糖编译而成的软萌小猫。从一团白软团子开始，逐步睁眼、点亮星光，最终散发银河柔光，让编程变成甜蜜浪漫的事。',
    stages: [
      { stageId: 1, name: '奶糖团子', emoji: '🧶', imagePath: '/assets/pets/cotton_cat/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一团白白软软的棉花糖，还没长出眼睛和耳朵。但它已经会笨拙地滚来滚去，滚过的代码行神奇地自动对齐。' },
      { stageId: 2, name: '奶猫程序', emoji: '🐱', imagePath: '/assets/pets/cotton_cat/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(1)], description: '终于睁开了圆溜溜的大眼睛！小奶猫喜欢趴在温暖的笔记本键盘上，偶尔按出一串"asdfghjkl"——那是它的第一行代码。' },
      { stageId: 3, name: '星辰猫', emoji: '🐱', imagePath: '/assets/pets/cotton_cat/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '猫咪毛发间闪烁起点点星光，每颗星星代表一个成功运行的程序。夜晚关灯后它就像一团移动的星空，温柔陪伴深夜编程的小主人。' },
      { stageId: 4, name: '银河猫神', emoji: '🐱', imagePath: '/assets/pets/cotton_cat/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '周身散发银河般的柔光，尾巴变成了一串彩虹灯带。有它的陪伴，编程变成了一件甜蜜又浪漫的事——最治愈的代码伙伴。' },
    ],
  },

  // ---- #23 泡芙兔 ----
  {
    id: 'puff_bunny', name: '泡芙兔', category: 'CUTE', iconEmoji: '🐰',
    description: '轻轻一戳就会弹出代码片段的泡芙兔。从一颗奶油泡芙球开始，逐步长耳、觉醒代码补全魔法，最终代码库变成无限大的甜点架。',
    stages: [
      { stageId: 1, name: '泡芙球', emoji: '🍡', imagePath: '/assets/pets/puff_bunny/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一颗圆圆的奶油泡芙，体温比室温略高一点点。戳一下会弹出"Hello World"，再戳一下弹出"Hello again!"。' },
      { stageId: 2, name: '跳跳兔', emoji: '🐰', imagePath: '/assets/pets/puff_bunny/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '泡芙长出蓬松的耳朵和弹力十足的后腿！一跳从HTML跳到CSS，再一跳从React跳到Vue——帮你在不同技术间找到灵感。' },
      { stageId: 3, name: '代码精灵兔', emoji: '🐰', imagePath: '/assets/pets/puff_bunny/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '长耳朵能接收IDE的智能提示信号，学会了代码自动补全魔法！在你想输入之前就弹出你需要的代码，比Copilot还快0.1秒。' },
      { stageId: 4, name: '奶油魔法兔', emoji: '🐰', imagePath: '/assets/pets/puff_bunny/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '耳朵上环绕着魔法代码光环！它的代码库像一个无限大的甜点架，随便取一块都是完美的设计模式。编程从未如此甜美。' },
    ],
  },

  // ---- #24 奶昔小熊 ----
  {
    id: 'milkshake_bear', name: '奶昔小熊', category: 'CUTE', iconEmoji: '🐻',
    description: '最爱喝算法奶昔的编程小熊。从比奶昔杯还小的熊宝宝开始，逐步启动搅拌功能、酿造蜂蜜编译器，最终戴上王冠管理整个代码森林。',
    stages: [
      { stageId: 1, name: '奶滴熊崽', emoji: '🧸', imagePath: '/assets/pets/milkshake_bear/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '比奶昔杯还小的熊宝宝，总是想爬到键盘上却每次都滑下来。最爱的奶昔口味是香草算法味——喝一口就能写出冒泡排序。' },
      { stageId: 2, name: '搅拌大师', emoji: '🐻', imagePath: '/assets/pets/milkshake_bear/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(2)], description: '肚子里的搅拌功能启动了！能把混乱的代码块搅拌成层次分明的MVC结构。搅拌时发出的咕噜声能让附近的人都感到平静。' },
      { stageId: 3, name: '蜂蜜编译器', emoji: '🐻', imagePath: '/assets/pets/milkshake_bear/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '学会了酿造蜂蜜编译器——把源代码酿成甜甜的可执行文件。小熊的蜂蜜罐里装的不仅是蜂蜜，还有经过充分测试的API接口。' },
      { stageId: 4, name: '老板熊', emoji: '🐻', imagePath: '/assets/pets/milkshake_bear/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '戴上蜂蜜色的王冠！管理着整个代码森林的甜蜜秩序，熊掌一挥就能调度千军万马。有它在的团队，永远不缺零食和代码灵感。' },
    ],
  },

  // ---- #25 马卡龙企鹅 ----
  {
    id: 'macaron_penguin', name: '马卡龙企鹅', category: 'CUTE', iconEmoji: '🐧',
    description: '来自南极数据中心的可爱居民。从一颗粉绿的蛋开始，逐步掌握运维和DevOps，最终SLA常年保持99.999%，整个数据中心的服务器都听它指挥。',
    stages: [
      { stageId: 1, name: '马卡龙蛋', emoji: '🥚', imagePath: '/assets/pets/macaron_penguin/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一颗粉绿色相间的马卡龙蛋，放在服务器出风口保温。工程师们都很喜欢这颗蛋——自从它来了，服务器再也没死机过。' },
      { stageId: 2, name: '小企鹅运维', emoji: '🐧', imagePath: '/assets/pets/macaron_penguin/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '破壳的小企鹅迈着经典企鹅步在数据中心巡逻。学会了用鳍状翅膀敲打uptime命令，确保所有服务正常运行。' },
      { stageId: 3, name: 'DevOps企鹅', emoji: '🐧', imagePath: '/assets/pets/macaron_penguin/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '企鹅系上粉红蝴蝶结，能在CI/CD流水线之间优雅滑行。肚皮颜色随部署状态变化——绿色成功，红色需要回滚。' },
      { stageId: 4, name: '数据中心之王', emoji: '🐧', imagePath: '/assets/pets/macaron_penguin/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '头戴运维皇冠！SLA常年保持99.999%的秘诀就是它。整个南极数据中心的服务器都听它指挥——最可靠的企鹅国王。' },
    ],
  },

  // ---- #26 布丁狗狗 ----
  {
    id: 'pudding_puppy', name: '布丁狗狗', category: 'CUTE', iconEmoji: '🐶',
    description: '摇着尾巴帮你找Bug的忠实小狗。从晃悠悠的布丁团开始，逐步觉醒嗅觉Debug和单元测试，最终项目Bug数量永远为零。',
    stages: [
      { stageId: 1, name: '布丁团', emoji: '🍮', imagePath: '/assets/pets/pudding_puppy/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一块晃悠悠的焦糖布丁，偶尔发出软萌的「汪」声。虽然还不能跑，但已经会对Syntax Error做出抖动反应了。' },
      { stageId: 2, name: '嗅探幼犬', emoji: '🐶', imagePath: '/assets/pets/pudding_puppy/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(2)], description: '长出了四条小短腿和湿漉漉的鼻子！能在一万行代码中嗅出导致NullPointerException的罪魁祸首，找到Bug后尾巴摇成螺旋桨。' },
      { stageId: 3, name: '测试猎犬', emoji: '🐶', imagePath: '/assets/pets/pudding_puppy/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '狗狗学会了单元测试和集成测试，能在代码提交前拦截99%的Bug。尾巴摇动频率与测试覆盖率成正比——越高摇得越快。' },
      { stageId: 4, name: 'Bug终结者', emoji: '🐶', imagePath: '/assets/pets/pudding_puppy/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '脖子戴上金色Bug猎手勋章！项目里Bug数量永远为零。不是因为不写Bug，而是Bug还没诞生就被它提前嗅出来了。Good boy！' },
    ],
  },

  // ---- #27 甜甜圈松鼠 ----
  {
    id: 'donut_squirrel', name: '甜甜圈松鼠', category: 'CUTE', iconEmoji: '🐿️',
    description: '在代码树上跳来跳去储存数据的小松鼠。从一颗糖霜坚果开始，逐步长出甜甜圈尾巴、掌握索引查询，最终管理由无数甜甜圈组成的分布式数据库集群。',
    stages: [
      { stageId: 1, name: '糖霜小吱', emoji: '🌰', imagePath: '/assets/pets/donut_squirrel/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一颗戴着糖霜帽的小坚果，被早晨的第一行代码唤醒。它把学到的东西都存在壳里——目前容量约等于一个未压缩的文本文件。' },
      { stageId: 2, name: '数据收集鼠', emoji: '🐿️', imagePath: '/assets/pets/donut_squirrel/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '坚果长出了小松鼠的身体，尾巴变成了一个大甜甜圈！每收集一条数据，甜甜圈上就多一颗糖珠。学会了用树状结构整理数据——它自己就住在树上。' },
      { stageId: 3, name: '索引大师', emoji: '🐿️', imagePath: '/assets/pets/donut_squirrel/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '松鼠精通了B+树和哈希索引！查询速度达到O(log n)级别。无论你问哪条数据，它都能在眨眼间从甜甜圈尾巴里找出来递给你。' },
      { stageId: 4, name: '数据库守护者', emoji: '🐿️', imagePath: '/assets/pets/donut_squirrel/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '松鼠戴上数据库王冠！管理着由无数甜甜圈组成的分布式集群。ACID特性？它就是ACID本酸——Atomic, Consistent, Isolated, Durable甜甜圈。' },
    ],
  },

  // ---- #28 棉花云羊 ----
  {
    id: 'cloud_sheep', name: '棉花云羊', category: 'CUTE', iconEmoji: '🐑',
    description: '在服务器云端悠闲吃草的棉花糖羊。从一小朵迷路的云开始，逐步扩容羊毛存储、掌握自动备份，最终成为帮主人把成本优化到最低的云端守护神。',
    stages: [
      { stageId: 1, name: '小棉球', emoji: '☁️', imagePath: '/assets/pets/cloud_sheep/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一小朵迷路的云，被善良的程序员捡到后养在服务器机房里。它喜欢跳到屏幕上假装是加载动画的小图标。' },
      { stageId: 2, name: '棉羊新手', emoji: '🐑', imagePath: '/assets/pets/cloud_sheep/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(2)], description: '小云朵长出了绵羊的身体！蓬松的羊毛已能存储5GB数据。它喜欢在多个硬盘之间跳来跳去，把文件分散存储——虽然还不太懂RAID。' },
      { stageId: 3, name: '云存储羊', emoji: '🐑', imagePath: '/assets/pets/cloud_sheep/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '羊毛容量扩展到PB级别，还自带数据去重和压缩功能。小羊走到哪里，自动备份就跟到哪里，是最贴心的数据管家。' },
      { stageId: 4, name: '云端守护神', emoji: '🐑', imagePath: '/assets/pets/cloud_sheep/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '周身环绕彩虹云环！身上停满SaaS、PaaS和IaaS的小鸟，一口一口吃着云服务商的账单草，帮主人把成本优化到最低。' },
    ],
  },

  // ---- #29 焦糖刺猬 ----
  {
    id: 'caramel_hedgehog', name: '焦糖刺猬', category: 'CUTE', iconEmoji: '🦔',
    description: '背上扎满甜蜜代码糖果的小刺猬。从一粒焦糖豆子开始，逐步长出规范检测刺、代码审查刺，最终成为代码质量评分永远A+的架构守护使。',
    stages: [
      { stageId: 1, name: '焦糖豆子', emoji: '🍬', imagePath: '/assets/pets/caramel_hedgehog/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一粒裹着焦糖外衣的小豆子，在桌面上慢慢滚来滚去。碰到键盘时发出清脆嗒嗒声，好像在敲摩斯电码。' },
      { stageId: 2, name: '小糖刺猬', emoji: '🦔', imagePath: '/assets/pets/caramel_hedgehog/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '豆子长出短短甜甜的小刺，变成了一只可爱刺猬。每根刺都能检测一种简单的代码规范——变量命名、缩进一致性。' },
      { stageId: 3, name: '代码审查官', emoji: '🦔', imagePath: '/assets/pets/caramel_hedgehog/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '刺上升级为Lint规则糖衣。刺猬团成球滚过代码仓库时，自动标注不符合最佳实践的地方，还附上修改建议。' },
      { stageId: 4, name: '架构守护使', emoji: '🦔', imagePath: '/assets/pets/caramel_hedgehog/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '刺猬周身浮现架构守护光环！刺上涵盖了所有已知设计模式和架构原则。有它在的项目，代码质量评分永远是A+。' },
    ],
  },

  // ---- #30 蜜糖小鹿 ----
  {
    id: 'honey_deer', name: '蜜糖小鹿', category: 'CUTE', iconEmoji: '🦌',
    description: '跟随花蜜香气找到最优路径的蜜糖小鹿。从一滴蜜露开始，逐步学会BFS寻路和A*算法，最终成为所有路径的集合——跟随它永远不会在代码森林里迷失方向。',
    stages: [
      { stageId: 1, name: '蜜露小点', emoji: '🍯', imagePath: '/assets/pets/honey_deer/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '滴落在花瓣上的一滴蜜露，被早晨的第一行代码唤醒。它会沿着花茎慢慢向上爬，目标是到达最甜的那朵花。' },
      { stageId: 2, name: '斑比小鹿', emoji: '🦌', imagePath: '/assets/pets/honey_deer/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(2)], description: '蜜露中诞生出一只纤细的小鹿！四条小腿能跳出最优路径，学会了BFS广度优先搜索，在迷宫里从不走回头路。' },
      { stageId: 3, name: '寻路大师', emoji: '🦌', imagePath: '/assets/pets/honey_deer/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '鹿角发出金色A*算法之光，能在地图上瞬间计算出绕过所有障碍的最优路径。小鹿跑过的地方开满算法之花。' },
      { stageId: 4, name: '智慧之鹿', emoji: '🦌', imagePath: '/assets/pets/honey_deer/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '鹿角绽放星光！不再需要地图——因为鹿角本身就是所有路径的集合。跟随蜜糖小鹿，你永远不会在代码的森林里迷失方向。' },
    ],
  },
];

// ============================================================
// 辅助函数
// ============================================================

export function getPetsByCategory(category: PetCategory | 'ALL'): PetSpecies[] {
  if (category === 'ALL') return PET_DATABASE;
  return PET_DATABASE.filter((p) => p.category === category);
}

export function getPetById(id: string): PetSpecies | undefined {
  return PET_DATABASE.find((p) => p.id === id);
}

export function getPetStage(speciesId: string, stageId: number): PetSpecies['stages'][number] | undefined {
  const pet = getPetById(speciesId);
  return pet?.stages.find((s) => s.stageId === stageId);
}
