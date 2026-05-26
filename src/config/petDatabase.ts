// ============================================================
// 宠物图鉴数据库 —— PET_DATABASE (完整 30 种 · 机甲风格)
//
//   赛博战争机器 (COOL)：20 种（#1 ~ #20）
//   萌系微型机甲 (CUTE)：10 种（#21 ~ #30）
//
// 机甲进化四阶段：
//   Stage 1 — Proto Core       (核心原型机：基础机械单元)
//   Stage 2 — Frame Assembly   (基础机甲框架：关节成型、初装武器)
//   Stage 3 — Full Armor       (全装战斗机甲：重装武器、能量护盾)
//   Stage 4 — Ultimate Machine (终极战争机器：泰坦装甲、量子核心)
// ============================================================

import type { PetSpecies, PetCategory } from '@/types/game';
import { ANIMAL_PETS } from './animalPets';

const LC = (n: number) => ({ materialType: 'LOGIC_CHIP' as const, count: n });
const AC = (n: number) => ({ materialType: 'ALGO_CORE' as const, count: n });
const DJ = (n: number) => ({ materialType: 'DEBUG_JUICE' as const, count: n });
const CC = (n: number) => ({ materialType: 'CODE_CRYSTAL' as const, count: n });

export const PET_DATABASE: PetSpecies[] = [

  // ================================================================
  // 赛博战争机器 (COOL) #1 ~ #20
  // ================================================================

  // ---- #1 赛博暴龙 "Cybero Rex" ----
  {
    id: 'binary_dragon', name: '赛博暴龙', category: 'COOL', iconEmoji: '🦖',
    description: '由数据核心驱动的机械恐龙。从一颗旋转的二进制核心起步，逐步组装合金骨架、加装重型武器阵列，最终进化为撕裂战场的龙皇级泰坦。',
    stages: [
      { stageId: 1, name: '数据核心', emoji: '⚙️', imagePath: './assets/pets/binary_dragon/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一颗拳头大小的暗金色金属球体，表面蚀刻着01二进制纹路，内部齿轮组缓慢旋转发出嗒嗒声。核心外侧伸出四根细小的伺服电缆，像初生的触须一样探索周围。' },
      { stageId: 2, name: '铁甲幼龙', emoji: '🤖', imagePath: './assets/pets/binary_dragon/stage-2.png', maxExp: 300, requiredMaterials: [LC(3), DJ(2)], description: '核心展开为一台35cm高的迷你机甲龙，铆接钢板构成粗短四肢，背部两排散热鳍片随动作开合。尾部末端是未激活的激光指示器，眼睛为两颗红色LED。' },
      { stageId: 3, name: '加特林暴龙', emoji: '🦖', imagePath: './assets/pets/binary_dragon/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(3), CC(1)], description: '机甲龙体型暴涨至2.5米，双臂各装载一挺六管旋转加特林机炮，肩扛双联装导弹荚舱。钛合金鳞片覆盖全身，胸部嵌入发光的能量反应堆。每一步都让地面震颤。' },
      { stageId: 4, name: '毁灭龙皇', emoji: '👑', imagePath: './assets/pets/binary_dragon/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '身高十米的机械暴龙完全体！头戴能量王冠，背挂八联装等离子炮阵列，尾部末端是一门可折叠的轨道炮。周身环绕蓝色量子能量光环，一声怒吼足以瘫痪整支无人机编队。' },
    ],
  },

  // ---- #2 脉冲星凤凰 "Pulsar Phoenix" ----
  {
    id: 'quantum_phoenix', name: '脉冲星凤凰', category: 'COOL', iconEmoji: '🔥',
    description: '由等离子体约束场诞生的能量机甲。从一团脉冲火花开始，逐步凝聚离子羽翼、激发超新星装甲，最终化为永恒燃烧的量子烈焰——每次毁灭都是一次更强大的重生。',
    stages: [
      { stageId: 1, name: '脉冲火花', emoji: '⚡', imagePath: './assets/pets/quantum_phoenix/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一个悬浮在环形电磁线圈中的明亮电火花，以精确的100Hz频率脉动。线圈外围的蓝色指示灯交替闪烁，仿佛一颗机械心脏在跳动。' },
      { stageId: 2, name: '离子火鸟', emoji: '🔥', imagePath: './assets/pets/quantum_phoenix/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '火花凝聚为一只翼展60cm的机械鸟，羽翼由数百片微型太阳能电池板层叠而成，边缘泛着橘红色离子辉光。每次振翅都会洒落一串电火花。' },
      { stageId: 3, name: '超新星凤凰', emoji: '🦅', imagePath: './assets/pets/quantum_phoenix/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(2)], description: '翼展猛增至5米！羽翼升级为耐热陶瓷装甲板，表面流动着橙金色超新星纹路。尾部拖曳三条等离子射流尾焰，双翼搭载电磁脉冲发生器，一次俯冲就能瘫痪一个雷达站。' },
      { stageId: 4, name: '永恒烈焰', emoji: '💫', imagePath: './assets/pets/quantum_phoenix/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '化为一团被磁笼约束的纯白烈焰，核心温度高达百万度。每次战斗被击毁后0.1秒内自动重组——因为它的备份核心分布在平行量子态中。真正的永生战争机器。' },
    ],
  },

  // ---- #3 暗影机甲忍 "Shadow Mech Shinobi" ----
  {
    id: 'pixel_ninja', name: '暗影机甲忍', category: 'COOL', iconEmoji: '🥷',
    description: '搭载光学迷彩系统的忍者型机甲。从一块光学折射核心起步，逐步覆盖隐身装甲、激活双刃武器系统，最终成为来去无踪的暗影统帅。',
    stages: [
      { stageId: 1, name: '光学迷彩核心', emoji: '🔮', imagePath: './assets/pets/pixel_ninja/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一颗深紫色八面体棱镜，四周悬浮着微型偏光镜片阵列。通电后能扭曲周围光线，让拳头大小的区域产生视觉模糊——隐身技术的第一步。' },
      { stageId: 2, name: '轻装忍甲', emoji: '🥷', imagePath: './assets/pets/pixel_ninja/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '核心展开为一具1.5米高的轻型人形机甲，表面覆盖哑光吸波涂层，关节处装有静音伺服电机。右手腕暗藏一支电磁手里剑发射器，移动时几乎没有声响。' },
      { stageId: 3, name: '双刃突袭机甲', emoji: '⚔️', imagePath: './assets/pets/pixel_ninja/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '机甲升级为全隐身规格，背部展开一对高频振动合金刃。光学迷彩系统可覆盖整个机体，在可见光波段完全透明。绝招"暗影突袭"——从隐身状态一刀斩出，敌人连警报都来不及触发。' },
      { stageId: 4, name: '暗影将军', emoji: '👤', imagePath: './assets/pets/pixel_ninja/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极隐身战争机器！全身纳米吸光装甲吸收99.9%电磁波，六把浮空刀刃环绕周身。据说它从不真正"出现"——当你看到它时，战斗已经结束了。' },
    ],
  },

  // ---- #4 闪电猎豹机甲 "Volt Cheetah X" ----
  {
    id: 'cyber_cheetah', name: '闪电猎豹机甲', category: 'COOL', iconEmoji: '⚡',
    description: '追求极致速度的猎豹型机甲。从一枚超导电磁核心开始，逐步装配液压关节和脉冲推进器，最终突破音障化为一道撕裂空气的蓝色电光。',
    stages: [
      { stageId: 1, name: '电磁核心', emoji: '🔌', imagePath: './assets/pets/cyber_cheetah/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一枚包裹在超导线圈中的球形电磁核心，悬浮在环形磁力底座上。接上电源后会以极高频率自转，发出低沉的嗡鸣声，周围纸张会被静电吸引过来。' },
      { stageId: 2, name: '猎豹骨架', emoji: '🐆', imagePath: './assets/pets/cyber_cheetah/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '核心驱动着一个流线型四足机械骨架，四条腿的液压关节由碳纤维连杆连接。脊椎位置嵌有12个惯性传感器，奔跑时能实时调整平衡——虽然最高时速还只有60km/h。' },
      { stageId: 3, name: '脉冲推进猎豹', emoji: '⚡', imagePath: './assets/pets/cyber_cheetah/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '猎豹全身覆盖流线型蓝色电镀装甲，背部展开一对脉冲喷射推进器。四足加装电磁吸附爪，能在垂直金属墙面上奔跑。最高时速突破400km/h，身后留下持续3秒的蓝色电弧残影。' },
      { stageId: 4, name: '光速机甲豹', emoji: '💠', imagePath: './assets/pets/cyber_cheetah/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '纯能量与机械的完美融合！蓝色电光构成半透明外甲，内部可见旋转的量子引擎核心。速度快到能在两个地点同时出现——其实只是移动太快产生的视觉暂留。' },
    ],
  },

  // ---- #5 机械蛇皇 "Mecha Serpentis" ----
  {
    id: 'neural_serpent', name: '机械蛇皇', category: 'COOL', iconEmoji: '🐍',
    description: '由数百段独立装甲节组成的机械蛇。从一颗神经节点核心开始，逐节增加装甲段和武器模块，最终展开为无限延展的钢铁洪流。',
    stages: [
      { stageId: 1, name: '神经节点核心', emoji: '🧬', imagePath: './assets/pets/neural_serpent/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一颗表面布满金色触点的球形处理器，内部运行着一个微型神经网络。通电后会自发产生随机运动模式，像一条看不见的蛇在扭动——AI的雏形正在觉醒。' },
      { stageId: 2, name: '节段机械蛇', emoji: '🐍', imagePath: './assets/pets/neural_serpent/stage-2.png', maxExp: 300, requiredMaterials: [LC(3), AC(1)], description: '核心连接着12节铰接式金属装甲段，每节由独立的微型舵机驱动。头部装有两枚红外传感器和一对小型电击牙，能在狭窄管道中灵活穿行，执行侦察任务。' },
      { stageId: 3, name: '多节重装蟒蛇', emoji: '🦾', imagePath: './assets/pets/neural_serpent/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '装甲节数暴增至64节！每节都增厚为三层复合装甲，其中每隔三节便搭载一件武器模块——电击炮、激光切割器、榴弹发射器交替排列。全长15米，能缠绕绞杀中型机甲。' },
      { stageId: 4, name: '无限蛇皇', emoji: '🌀', imagePath: './assets/pets/neural_serpent/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '突破物理限制的终极蛇皇！装甲节数以指数级自我复制，在战场上铺开为一片金属海洋。核心升级为量子神经网络，每一节都是独立的战斗单元。真正的"无限"机甲。' },
    ],
  },

  // ---- #6 堡垒神龟 "Fortress Shell X" ----
  {
    id: 'blockchain_turtle', name: '堡垒神龟', category: 'COOL', iconEmoji: '🐢',
    description: '背负多层复合装甲盾的防御型机甲龟。从一片加密核心盾开始，逐层叠加反应装甲和能量护盾，最终展开为半径百米的移动要塞。',
    stages: [
      { stageId: 1, name: '加密核心盾', emoji: '🔗', imagePath: './assets/pets/blockchain_turtle/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一片巴掌大的六边形合金护盾，内部嵌有哈希运算芯片组，表面流动着金色哈希值光纹。虽然小，但能防住一枚.22口径子弹的直接命中。' },
      { stageId: 2, name: '机甲陆龟', emoji: '🐢', imagePath: './assets/pets/blockchain_turtle/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(2)], description: '护盾扩展为直径一米的钛合金龟壳，下方伸出四条短粗的液压机械腿。龟壳由六层不同角度的复合装甲板铆接而成，能抵御手榴弹在近距离的爆炸。' },
      { stageId: 3, name: '移动堡垒', emoji: '🏰', imagePath: './assets/pets/blockchain_turtle/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '龟壳进化为直径八米的圆顶堡垒，叠加了反应装甲和主动防御系统。四腿升级为重型液压支柱，每走一步能跨越一辆小汽车。堡垒顶部升起两门自动近防炮，任何飞来的炮弹都先被拦截。' },
      { stageId: 4, name: '泰坦要塞', emoji: '🌐', imagePath: './assets/pets/blockchain_turtle/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '移动城市级防御平台！龟甲展开为半径百米的能量穹顶，内部可容纳一个完整的前线指挥中心。穹顶表面流动着多层量子加密护盾，至今没有被任何已知武器击穿的记录。' },
    ],
  },

  // ---- #7 圣盾麒麟机甲 "Aegis Qilin" ----
  {
    id: 'firewall_qilin', name: '圣盾麒麟机甲', category: 'COOL', iconEmoji: '🛡️',
    description: '以绝对防御为设计目标的麒麟型机甲。从一枚护盾发生器开始，逐步构建轻装机甲躯体、激活能量圣盾，最终展开覆盖整个战区的无敌壁垒。',
    stages: [
      { stageId: 1, name: '护盾发生器', emoji: '⚡', imagePath: './assets/pets/firewall_qilin/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一个挂在磁悬浮环上的六边形护盾投射器，能生成一块30cm见方的半透明能量屏障。虽然只能挡住水枪，但护盾的纹路已经显示出优雅的麒麟鳞片图案。' },
      { stageId: 2, name: '轻装麒麟', emoji: '🦄', imagePath: './assets/pets/firewall_qilin/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(2)], description: '护盾发生器组装为一台银白色四条腿机甲，头部的独角实为高增益天线。护盾覆盖面积扩展到全身，能过滤掉小型实弹攻击和EMP干扰。' },
      { stageId: 3, name: '圣盾骑士机甲', emoji: '🛡️', imagePath: './assets/pets/firewall_qilin/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '麒麟机甲换上金色复合装甲，独角发出耀眼光芒！周身环绕六面浮空能量盾牌，每面盾牌由独立的反应堆供能。盾牌之间由激光栅栏连接，形成360度无死角防御矩阵。' },
      { stageId: 4, name: '绝对防御神', emoji: '👼', imagePath: './assets/pets/firewall_qilin/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极护盾使者！从机甲身上展开直径数百米的穹顶形能量屏障，光束武器和动能弹在接触屏障的瞬间被分解。据说它守护的战区从未沦陷——一台真正的"不破之盾"。' },
    ],
  },

  // ---- #8 全知之眼机甲 "Omniscient Owl Mech" ----
  {
    id: 'compiler_owl', name: '全知之眼机甲', category: 'COOL', iconEmoji: '🦉',
    description: '搭载全景传感器阵列的侦察型猫头鹰机甲。从一枚多光谱扫描核心起步，逐步升级为全息战术指挥平台，最终展开覆盖整个战场的全知感知网络。',
    stages: [
      { stageId: 1, name: '扫描核心', emoji: '📡', imagePath: './assets/pets/compiler_owl/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一枚高尔夫球大小的多光谱传感器球，内部集成了红外、紫外和毫米波探测芯片。悬浮在微型反重力盘上，能360度慢速旋转扫描周围环境。' },
      { stageId: 2, name: '侦察猫头鹰', emoji: '🦉', imagePath: './assets/pets/compiler_owl/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '传感器核心配上猫头鹰形的轻型机甲躯体，头部可以270度旋转。翅膀由吸音材料制成，飞行时近乎无声。双眼中各嵌有一枚高分辨率光学镜头，能在300米外读取手机屏幕上的文字。' },
      { stageId: 3, name: '全息战术机甲', emoji: '🔭', imagePath: './assets/pets/compiler_owl/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '猫头鹰机甲背部展开折叠式全息投影阵列，能在空中投射三维战场态势图。搭载AI战术分析引擎，实时计算出最优攻击路线和敌方薄弱点。翅膀末端伸出电子战天线，可截获并解密敌方通讯。' },
      { stageId: 4, name: '全知主宰', emoji: '👁️', imagePath: './assets/pets/compiler_owl/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '感知能力超越物理极限！头顶悬浮巨大多光谱之眼，能同时追踪一万个目标。方圆百里内没有它看不到的东西——包括地下掩体和隐身单位。指挥官只需看着它的全息投影就能掌握整个战场。' },
    ],
  },

  // ---- #9 织网者机甲 "Weaver Spider Tank" ----
  {
    id: 'algorithm_spider', name: '织网者机甲', category: 'COOL', iconEmoji: '🕷️',
    description: '六足多用途蜘蛛型机甲。从一枚逻辑蛛丝核心起步，逐步装配六足底盘和捕猎装甲，最终展开覆盖整个战区的高强度合金网——任何进入网中的敌人都无处可逃。',
    stages: [
      { stageId: 1, name: '逻辑丝核心', emoji: '🕸️', imagePath: './assets/pets/algorithm_spider/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一枚蚕豆大小的金属核，顶部有一个微型吐丝喷嘴，能射出比头发丝还细的高分子合金丝。丝线虽然细，但抗拉强度已达200MPa——能吊起一台小冰箱。' },
      { stageId: 2, name: '六足蜘蛛机甲', emoji: '🕷️', imagePath: './assets/pets/algorithm_spider/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '核心驱动着六条细长金属腿的蜘蛛底盘，每条腿由四个舵机分段控制。腹部是一个合金丝储存罐，能在5秒内在两棵树之间编织出一张直径三米的网。' },
      { stageId: 3, name: '蛛网猎杀者', emoji: '🕷️', imagePath: './assets/pets/algorithm_spider/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '六足底盘重装甲化，每条腿的末端装备了可切换的合金丝喷头或激光切割器。能同时编织多层防御网和触发式陷阱网。背部加装两枚小型导弹，专门猎杀困在网中的猎物。' },
      { stageId: 4, name: '天网主宰', emoji: '🕸️', imagePath: './assets/pets/algorithm_spider/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '蜘蛛机甲升级为一座移动网阵控制中心！八条腿上伸出数百个纳米吐丝器，能在数秒内在空中编织出一张覆盖足球场的合金网。这张网连着高压电流和感应器——任何触网的敌人都无处可逃。' },
    ],
  },

  // ---- #10 暗翼机甲鸦 "Dark Wing Raven Mech" ----
  {
    id: 'hacker_raven', name: '暗翼机甲鸦', category: 'COOL', iconEmoji: '🐦‍⬛',
    description: '搭载电子战与隐身系统的渡鸦型机甲。从一枚信号拦截核心起步，逐步装配隐形外壳和电子炸弹，最终成为能在敌方雷达上完全消失的暗翼死神。',
    stages: [
      { stageId: 1, name: '信号核心', emoji: '📶', imagePath: './assets/pets/hacker_raven/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一枚嵌在吸波材料壳中的射频芯片组，能被动侦听2.4GHz到5.8GHz的无线信号。外形像一颗黑色的金属鸟蛋，表面平滑得几乎没有雷达反射。' },
      { stageId: 2, name: '侦察渡鸦', emoji: '🐦‍⬛', imagePath: './assets/pets/hacker_raven/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1), AC(1)], description: '信号核心生长出一只全黑色的轻型机甲渡鸦，翼展一米。羽毛由雷达吸波复合材料制成，飞行时电磁特征比一只真鸟还小。鸟喙内含微型信号干扰器，能让附近的WiFi和蓝牙短暂失灵。' },
      { stageId: 3, name: '隐形轰炸鸦', emoji: '🛩️', imagePath: './assets/pets/hacker_raven/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '机甲渡鸦体型增倍，翼下挂载两枚EMP炸弹和一套主动电子对抗吊舱。全身涂装升级为等离子隐身涂层，在雷达上完全消失。能以超低空突防，在敌方通讯节点上空精准投下电磁脉冲弹。' },
      { stageId: 4, name: '暗翼死神', emoji: '💀', imagePath: './assets/pets/hacker_raven/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极电子战平台！双翼展开各有三米，表面布满有源相控阵电子战天线。能同时干扰上百个频段，让敌军通讯、雷达、制导系统全部瘫痪。黑色的轮廓在夜空中若隐若现——那是敌军最怕见到的影子。' },
    ],
  },

  // ---- #11 深空利维坦 "Deep Space Leviathan" ----
  {
    id: 'vr_whale', name: '深空利维坦', category: 'COOL', iconEmoji: '🐋',
    description: '能在宇宙真空和大气层内自由航行的巨型机甲鲸。从一颗空间折叠核心起步，逐步展开机械骨架和泰坦运输舱，最终化为承载整支军队的星际巨兽。',
    stages: [
      { stageId: 1, name: '空间折叠核心', emoji: '🌌', imagePath: './assets/pets/vr_whale/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一颗悬浮在环形加速器中的暗蓝色晶体，能在微观尺度上扭曲空间曲率。虽然目前只能让一颗沙粒瞬移1毫米，但空间折叠的原理已经验证——剩下的只是能量问题。' },
      { stageId: 2, name: '机械幼鲸', emoji: '🐋', imagePath: './assets/pets/vr_whale/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '核心装入一台三米长的流线型机械幼鲸内，外壳由双层钛合金和隔热陶瓷构成。尾部的等离子推进器能让它在水中和低空两种介质中切换航行。' },
      { stageId: 3, name: '泰坦运输鲸', emoji: '🚢', imagePath: './assets/pets/vr_whale/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '机甲鲸膨胀为五十米长的巨型运输舰！腹部舱门可容纳六台中型机甲或一个连的兵力。两侧展开太阳能收集翼，能在行星轨道上持续巡航数月。舰首的力场护盾能扛住小行星的撞击。' },
      { stageId: 4, name: '星际利维坦', emoji: '🌠', imagePath: './assets/pets/vr_whale/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '体型达到数公里的星际母舰级别！内部搭载空间折叠引擎，一次跃迁能跨越整个恒星系。周身环绕蓝色切伦科夫辐射光环，如同深海巨兽在星际空间中缓缓游弋。' },
    ],
  },

  // ---- #12 钻地机甲鼠 "Borer Mole Mech" ----
  {
    id: 'data_mole', name: '钻地机甲鼠', category: 'COOL', iconEmoji: '⛏️',
    description: '专为地下作战设计的钻探型机甲。从一枚地质扫描核心起步，逐步装配合金钻头和重型履带，最终成为能从地下发起毁灭性突袭的地心泰坦。',
    stages: [
      { stageId: 1, name: '地质扫描核心', emoji: '💎', imagePath: './assets/pets/data_mole/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一枚嵌有地震波传感器和密度扫描仪的球形核心，放在地面上就能生成地下三米的地层结构图。外壳由工业级金刚石复合材料制成，耐压耐磨。' },
      { stageId: 2, name: '钻探机甲鼠', emoji: '⛏️', imagePath: './assets/pets/data_mole/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '核心装配到一台小型履带式机甲上，前端伸出两根旋转钨钢钻头。钻头转速高达10000rpm，能在沙土中每小时掘进50米。机甲两侧的排土螺杆把碎岩不断往后推。' },
      { stageId: 3, name: '重型钻探机', emoji: '🚜', imagePath: './assets/pets/data_mole/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '机甲大幅重型化，改为四履带驱动，前端升级为五联装液压钻头阵列。钻头能粉碎花岗岩层，掘进速度达到每小时200米。机体内部开辟了一个小型运兵舱——地下突袭的最佳载具。' },
      { stageId: 4, name: '地心破坏者', emoji: '🌋', imagePath: './assets/pets/data_mole/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极地下战争机器！钻头升级为等离子岩融器，前方岩石被瞬间气化。能在敌人脚下悄无声息地挖出一条隧道，然后从正下方破土而出。周身覆盖耐热陶瓷装甲，连岩浆都无法阻止它。' },
    ],
  },

  // ---- #13 护盾刺猬机甲 "Cipher Hedgehog Tank" ----
  {
    id: 'crypto_hedgehog', name: '护盾刺猬机甲', category: 'COOL', iconEmoji: '🦔',
    description: '浑身插满导弹和主动防御系统的刺猬型机甲。从一枚加密核心起步，逐根长出导弹刺和近防炮，最终化为一颗无法靠近的钢铁刺球。',
    stages: [
      { stageId: 1, name: '加密核心', emoji: '🔐', imagePath: './assets/pets/crypto_hedgehog/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一枚表面布满金色触点的正十二面体核心，内部运行着量子加密算法。外壳由多层防拆材料制成——任何未经授权尝试打开它的行为都会触发自毁熔断机制。' },
      { stageId: 2, name: '尖刺装甲车', emoji: '🦔', imagePath: './assets/pets/crypto_hedgehog/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '核心外包裹一层半球形装甲壳，壳面上伸出12根30cm长的钨钢尖刺。每根刺都是空心的，内部预装了微型烟雾弹——遇到威胁时能瞬间释放烟幕然后缩成一团滚走。' },
      { stageId: 3, name: '移动导弹平台', emoji: '🚀', imagePath: './assets/pets/crypto_hedgehog/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '刺的数量和威力大幅升级！36根导弹刺交替排列，每根内部装填一枚微型热寻的导弹。半球形装甲壳底下伸出四条短履带，可以一边移动一边向四面八方发射导弹。' },
      { stageId: 4, name: '铁壁要塞', emoji: '🏰', imagePath: './assets/pets/crypto_hedgehog/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '缩成一团就是一座无法攻破的钢铁刺球要塞！数百根刺兼具近防炮、导弹、激光拦截器功能。球体表面的主动防御系统能在任何威胁进入500米范围前将其摧毁。没有死角，没有弱点。' },
    ],
  },

  // ---- #14 风暴狮鹫机甲 "Storm Griffin Sky Lord" ----
  {
    id: 'cloud_griffin', name: '风暴狮鹫机甲', category: 'COOL', iconEmoji: '🦅',
    description: '制霸天空的狮鹫型战斗机甲。从一台风暴核心起步，逐步装配气动装甲和矢量喷口，最终展开遮天蔽日的钢铁双翼，成为天空的绝对统治者。',
    stages: [
      { stageId: 1, name: '风暴核心', emoji: '🌪️', imagePath: './assets/pets/cloud_griffin/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一台小型涡流发生器，能在一个区域内制造局部低压气旋。虽然风力只能吹动落叶，但它内部压缩空气的能量密度已是同体积锂电池的十倍。' },
      { stageId: 2, name: '机械狮鹫', emoji: '🦅', imagePath: './assets/pets/cloud_griffin/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '风暴核心装入一台鹰首狮身的双翼机甲内。翅膀由轻质合金骨架蒙上柔性太阳能膜制成，尾部的涡扇发动机提供主推力。能在5000米高空巡航，俯冲时发出尖锐的气流啸叫。' },
      { stageId: 3, name: '暴风战机', emoji: '✈️', imagePath: './assets/pets/cloud_griffin/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '狮鹫机甲全面升级为战斗机形态！双翼改为可变后掠翼，翼下挂载空对空导弹和航空炸弹。四台矢量喷口发动机让其具备垂直起降能力。尾部的气象武器能制造雷暴云，让敌方飞行器不敢升空。' },
      { stageId: 4, name: '天空霸主', emoji: '🌩️', imagePath: './assets/pets/cloud_griffin/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '制空权之王！双翼展开超过30米，周身环绕电离空气产生的蓝色辉光。能操控天气本身——雷暴、飓风、冰雹都是它的武器。当它展开双翼飞过时，敌军飞行员只能选择降落或者被击落。' },
    ],
  },

  // ---- #15 猎杀者螳螂机甲 "Hunter Mantis Exo" ----
  {
    id: 'debug_mantis', name: '猎杀者螳螂机甲', category: 'COOL', iconEmoji: '⚔️',
    description: '专精近身格斗的螳螂型机甲。从一枚猎杀算法核心起步，逐步装配外骨骼框架和液压双镰，最终进化为完美猎杀者——没有任何猎物能逃脱它的追击。',
    stages: [
      { stageId: 1, name: '猎杀算法核心', emoji: '🎯', imagePath: './assets/pets/debug_mantis/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一枚持续运行目标识别与路径预测算法的AI芯片组，封装在防震合金壳中。屏幕上实时显示它预测的目标运动轨迹——虽然目前追踪的只是一只激光笔的光点。' },
      { stageId: 2, name: '螳螂外骨骼', emoji: '🦗', imagePath: './assets/pets/debug_mantis/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(2)], description: '算法核心安装到一台高一米的螳螂形外骨骼机甲上。两条前臂是由液压驱动的可折叠镰刀，碳化钨刀刃虽然还很钝，但已经能把木板劈成两半。复眼由六个微摄像头组成。' },
      { stageId: 3, name: '双镰突击机甲', emoji: '⚔️', imagePath: './assets/pets/debug_mantis/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '螳螂机甲身高增至2.5米，两条前臂镰刀升级为高周波振动刃——每秒振动数万次，切钢板如同切纸。背部加装跳跃推进器，能在0.3秒内突进十米，双镰交叉一击斩断敌方机甲的武器臂。' },
      { stageId: 4, name: '完美猎杀者', emoji: '🗡️', imagePath: './assets/pets/debug_mantis/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极近战格斗机甲！四条前臂各持一把可伸缩的高周波长刃，全身关节由电磁肌肉驱动，反应速度超过任何人类飞行员。AI猎杀算法能预测敌人0.5秒后的所有可能动作——在它面前，无处可逃。' },
    ],
  },

  // ---- #16 纳米蜂鸟机甲 "Nano Hummingbird Drone" ----
  {
    id: 'chip_hummingbird', name: '纳米蜂鸟机甲', category: 'COOL', iconEmoji: '🐦',
    description: '以纳米技术制造的超微型机甲蜂鸟。从一颗纳米核心单元起步，逐步升级为侦察无人机和蜂群母舰，最终展开由成千上万纳米机甲组成的量子蜂群——遮天蔽日的微机械云。',
    stages: [
      { stageId: 1, name: '纳米核心单元', emoji: '🔬', imagePath: './assets/pets/chip_hummingbird/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一粒米大小的硅基微处理器核心，集成了CPU、内存和微型无线收发器。肉眼几乎看不见，但在显微镜下能看到精美的电路纹路——纳米机甲的种子。' },
      { stageId: 2, name: '微型侦察蜂鸟', emoji: '🐦', imagePath: './assets/pets/chip_hummingbird/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '核心装入一只拇指大的微型飞行器，翅膀由压电陶瓷驱动，每秒振翅80次。搭载一枚微型摄像头和麦克风，能悄无声息地飞入任何房间。续航时间30分钟——对于微型机甲已是惊人。' },
      { stageId: 3, name: '纳米蜂群母舰', emoji: '🚁', imagePath: './assets/pets/chip_hummingbird/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '母舰是一台背包大小的六旋翼无人机，内部携带并指挥着100只纳米蜂鸟。能同时控制蜂群执行侦察、干扰、甚至集群攻击。覆盖范围达一平方公里，任何角落都逃不过蜂群的感知。' },
      { stageId: 4, name: '量子蜂群主宰', emoji: '🌀', imagePath: './assets/pets/chip_hummingbird/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '纳米蜂鸟数量突破一万只！每只之间的通讯升级为量子纠缠链路，延迟为零。蜂群可以聚合成任意形状——盾牌、武器、甚至一个完整的人形。遮天蔽日的微机械云，让人望而生畏。' },
    ],
  },

  // ---- #17 深渊撕裂者 "Abyssal Ripper Sub" ----
  {
    id: 'laser_shark', name: '深渊撕裂者', category: 'COOL', iconEmoji: '🦈',
    description: '深海作战专用的鲨鱼型潜艇机甲。从一枚量子激光核心起步，逐步装配潜艇外壳和鱼雷阵列，最终成为潜伏在万米深海中随时撕裂敌舰的深渊霸主。',
    stages: [
      { stageId: 1, name: '量子激光核心', emoji: '🔦', imagePath: './assets/pets/laser_shark/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一枚硬币大小的量子点激光发生器，能在水下射出穿透力极强的蓝绿激光——这是唯一能在水中传播数十米的波长。封装在防水钛合金舱中，工作深度无限制。' },
      { stageId: 2, name: '机械鲨鱼潜艇', emoji: '🦈', imagePath: './assets/pets/laser_shark/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '核心装配到两米长的鲨鱼形潜艇上！外壳模仿真鲨鱼的流体动力学曲线，尾部推进器为静音泵喷射引擎。背鳍实为通信天线，激光发射口藏在口中，能切割水下电缆和渔网。' },
      { stageId: 3, name: '激光巡洋舰', emoji: '🚢', imagePath: './assets/pets/laser_shark/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(3), CC(1)], description: '机甲鲨鱼升级为十五米长的水下巡洋舰！舰首激光炮功率达兆瓦级，能在水下烧穿潜艇的耐压壳。两侧鱼雷发射管各装填四枚超空泡鱼雷，速度超过200节。舰体覆盖消声瓦，主动声呐也难探测。' },
      { stageId: 4, name: '深渊霸主', emoji: '⚓', imagePath: './assets/pets/laser_shark/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极水下战争机器！激光主炮升级为自由电子激光，功率大到能在水下制造一条瞬态蒸汽通道让光束直达目标。潜入万米深海沟也毫无压力——那里是它的狩猎场，任何进入的敌舰都别想离开。' },
    ],
  },

  // ---- #18 泰坦巨猿机甲 "Titan Gorilla Siege Mech" ----
  {
    id: 'mech_gorilla', name: '泰坦巨猿机甲', category: 'COOL', iconEmoji: '🦍',
    description: '纯粹为攻城而生的巨型类人猿机甲。从一台蒸汽核心起步，逐步装配重型装甲和液压巨臂，最终成长为一拳能砸穿城墙、双手能撕裂任何防御工事的泰坦毁灭者。',
    stages: [
      { stageId: 1, name: '蒸汽核心', emoji: '🔥', imagePath: './assets/pets/mech_gorilla/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一台迷你蒸汽锅炉，黄铜外壳铆接得密密麻麻，顶部安全阀间歇喷出白色蒸汽。虽然只能输出3马力，但驱动这台引擎的原理——高压蒸汽——是未来巨型机甲的动力基石。' },
      { stageId: 2, name: '重装机甲猿', emoji: '🦍', imagePath: './assets/pets/mech_gorilla/stage-2.png', maxExp: 300, requiredMaterials: [LC(3), DJ(2)], description: '蒸汽核心装入一台两米高的粗糙人形机甲。铆接的厚钢板构成胸膛和肩膀，双手是重型液压钳，能把一辆小汽车举过头顶。每走一步脚底都冒出蒸汽——这是一台行走的工业革命。' },
      { stageId: 3, name: '攻城巨猿机', emoji: '🏗️', imagePath: './assets/pets/mech_gorilla/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '机甲巨猿体型猛增至八米！动力升级为微型聚变反应堆，双臂各加装一根攻城撞槌，背部展开两组火箭助推器进行跳跃突进。全力一击的冲击力相当于一吨TNT——城门在它面前就只是木栅栏。' },
      { stageId: 4, name: '泰坦毁灭者', emoji: '🏭', imagePath: './assets/pets/mech_gorilla/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '身高二十米的终极攻城泰坦！全身覆盖间隙装甲，胸部反应堆输出足以驱动一座小型城市。双拳装备可变形的能量撞角，一拳能砸穿强化混凝土掩体。战场上最令人恐惧的存在——末日机甲。' },
    ],
  },

  // ---- #19 超时空猎鹰 "Hyperspace Falcon X" ----
  {
    id: 'pulse_falcon', name: '超时空猎鹰', category: 'COOL', iconEmoji: '🚀',
    description: '能在太空中超光速巡航的猎鹰型战斗装甲。从一颗超光速核心起步，逐步装配太空推进器和星际武器，最终撕裂时空连续体，在最远的星际战场之间瞬息往返。',
    stages: [
      { stageId: 1, name: '超光速核心', emoji: '🛰️', imagePath: './assets/pets/pulse_falcon/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一颗包裹在环形粒子加速器中的奇异物质核心，能在极短时间内弯曲周围时空。目前只能让一束激光到达比光速快万亿分之一的速度——但超光速的大门已经打开了一条缝。' },
      { stageId: 2, name: '歼击猎鹰', emoji: '🦅', imagePath: './assets/pets/pulse_falcon/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '核心安装进一架三米长的太空猎鹰战斗机。机身覆盖耐热陶瓷装甲，尾部是离子推进器阵列。能在近地轨道上以10公里/秒的速度巡航，机首的电磁炮是它的第一件太空武器。' },
      { stageId: 3, name: '星际战斗机', emoji: '🚀', imagePath: './assets/pets/pulse_falcon/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '猎鹰战机全面升级为星际战斗规格！装备聚变推进引擎，副武器升级为粒子束炮和光子鱼雷。超光速核心首次实用化——能进行短距离曲速跳跃，在敌方舰队阵型中神出鬼没。' },
      { stageId: 4, name: '时空撕裂者', emoji: '⏳', imagePath: './assets/pets/pulse_falcon/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极时空战争机器！超光速引擎完全成熟，一次曲速跳跃能穿越整个银河系。武器升级为时空鱼雷——爆炸制造一个微型时空塌缩区，任何物质被吸入后都会被撕碎。往返于星际战场之间，只在时间的裂缝中留下残影。' },
    ],
  },

  // ---- #20 裂隙行者 "Rift Walker Fox" ----
  {
    id: 'dimension_fox', name: '裂隙行者', category: 'COOL', iconEmoji: '🦊',
    description: '能在平行维度间穿梭的狐狸型量子机甲。从一枚维度锚点核心起步，逐步掌握相位穿梭和维度跃迁，最终成为在无数平行宇宙中同时存在的时空支配者。',
    stages: [
      { stageId: 1, name: '维度锚点核心', emoji: '🕳️', imagePath: './assets/pets/dimension_fox/stage-1.png', maxExp: 100, requiredMaterials: [LC(2)], description: '一块悬浮在磁阱中的暗紫色晶体，周围空间微微扭曲。它同时存在于当前空间和一个紧邻的平行维度——虽然能交换的物质仅限单个光子，但这已是维度科技的奇迹。' },
      { stageId: 2, name: '相位机甲狐', emoji: '🦊', imagePath: './assets/pets/dimension_fox/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), AC(1), DJ(1)], description: '核心装入一台流线型四条腿机甲狐狸。全身覆盖相位偏移装甲——能在两个维度之间半调谐，让实体子弹穿身而过而不造成伤害。尾巴是量子纠缠天线，始终保持与基地的跨维度通讯。' },
      { stageId: 3, name: '维度跃迁机甲', emoji: '🌌', imagePath: './assets/pets/dimension_fox/stage-3.png', maxExp: 1000, requiredMaterials: [AC(3), DJ(2), CC(1)], description: '机甲狐的九条尾巴全部展开，每条尾巴锚定一个不同的平行维度！能在九个维度之间瞬间跃迁——在A维度消失的同时从B维度出现。敌人刚瞄准，它已跳到另一个维度并从背后发起攻击。' },
      { stageId: 4, name: '时空之主', emoji: '🔮', imagePath: './assets/pets/dimension_fox/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极维度支配者！九尾全开，在无限多平行宇宙中同时存在。周身环绕时空裂隙光环，能调用所有维度的资源和知识。据说它看到的不是"现在"，而是所有可能性同时展开的全景图。' },
    ],
  },

  // ================================================================
  // 萌系微型机甲 (CUTE) #21 ~ #30
  // ================================================================

  // ---- #21 纳米凝胶机甲 "Nano Gel Mecha" ----
  {
    id: 'jelly_slime', name: '纳米凝胶机甲', category: 'CUTE', iconEmoji: '👾',
    description: '由智能纳米凝胶构成的变形机甲。从一团弹弹的纳米核心开始，逐步掌握变形重组和武器模仿，最终成为可以变成任何形态的千面机甲王。',
    stages: [
      { stageId: 1, name: '纳米凝胶核心', emoji: '🫧', imagePath: './assets/pets/jelly_slime/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一团拳头大的半透明蓝色纳米凝胶，内含数十亿个微型纳米机器人。捏起来QQ弹弹，松开立刻恢复原形。目前只会两种形态：球和椭球——但它"学"得很快。' },
      { stageId: 2, name: '弹性机械球', emoji: '🔮', imagePath: './assets/pets/jelly_slime/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '凝胶体积膨胀到足球大小，能变形成简单几何体——方块、三角锥、六边形平板。表面可以改变颜色和纹理，伪装成石头或书籍的封面。内置的纳米AI开始理解"模仿"的含义。' },
      { stageId: 3, name: '变形突击机甲', emoji: '👾', imagePath: './assets/pets/jelly_slime/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(3), CC(1)], description: '凝胶体积猛地增大到一米五，变形的精度和速度飞跃！能在3秒内变形成一把椅子、一个路障或一面防暴盾。甚至能模仿小型武器——虽然打出的"子弹"只是高速射出的硬凝胶球。' },
      { stageId: 4, name: '千面机甲王', emoji: '🎭', imagePath: './assets/pets/jelly_slime/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极变形机甲！纳米凝胶能在0.1秒内完美变形成任何看到过的物体——坦克、直升机、甚至另一个人的外形。凝胶折射率可调，能实现完美光学隐身。你永远不知道它下一次会变成什么。' },
    ],
  },

  // ---- #22 量子猫机甲 "Quantum Cat Exo" ----
  {
    id: 'cotton_cat', name: '量子猫机甲', category: 'CUTE', iconEmoji: '🐱',
    description: '由光子和量子晶体构成的猫咪机甲。从一颗发光量子核心开始，逐步长出光子装甲和月光护盾，最终化为散发星河柔光的最美机甲。',
    stages: [
      { stageId: 1, name: '量子猫核心', emoji: '💎', imagePath: './assets/pets/cotton_cat/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一颗指甲盖大小的发光量子晶体，放在手心里温暖柔软。偶极子振荡让它发出猫爪肉垫般的粉紫色柔光。通电后会发出微弱的"喵～"声——是压电陶瓷片在模仿猫叫。' },
      { stageId: 2, name: '光子猫机甲', emoji: '✨', imagePath: './assets/pets/cotton_cat/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(1)], description: '量子核心外由光纤编织出一只小猫的外形，每根光纤都是一条可编程光路。眼睛是两枚微型OLED屏幕，能显示眨眼、眯眼、瞪大等表情。尾巴尖的激光投影仪能在地上打出小光点追着自己跑。' },
      { stageId: 3, name: '月光战甲猫', emoji: '🌙', imagePath: './assets/pets/cotton_cat/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '光子猫外覆盖上月白色曲面装甲板，每块板之间的缝隙透出温柔的量子辉光。肩甲上嵌着两枚月牙形能量护盾发生器，能在猫周围展开一层透明的防护力场。战斗时优雅得如同在月下跳舞。' },
      { stageId: 4, name: '星河猫神', emoji: '🌌', imagePath: './assets/pets/cotton_cat/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极光子机甲！周身散发银河般的柔光，尾巴变成一道由数千个微型星光灯组成的光带。护盾展开后如同一个小型星云环绕身旁。有它在的地方，夜晚永远不会太暗——最美丽的机甲伙伴。' },
    ],
  },

  // ---- #23 火箭兔机甲 "Rocket Bunny Mk-II" ----
  {
    id: 'puff_bunny', name: '火箭兔机甲', category: 'CUTE', iconEmoji: '🐰',
    description: '以速度见长的兔子型轻装机甲。从一台压缩空气核心起步，逐步装配喷气推进器和火箭引擎，最终突破音障成为一道粉白色的超音速闪电。',
    stages: [
      { stageId: 1, name: '压缩空气核心', emoji: '💨', imagePath: './assets/pets/puff_bunny/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一个由碳纤维缠绕的高压气瓶，储气压力达300bar。阀门打开时能喷出强劲气流——把桌上的纸全部吹飞。虽然还不会飞，但一蹦已经能跳两米高。' },
      { stageId: 2, name: '喷气兔机甲', emoji: '🐰', imagePath: './assets/pets/puff_bunny/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '气瓶装配到一台粉白色兔子形机甲上，长耳朵实为进气道的巧妙伪装。后腿装有两个脉冲喷气推进器，跳跃距离提升到15米。落地时腿部液压减震器发出可爱的"噗哟"声。' },
      { stageId: 3, name: '火箭突击兔', emoji: '🚀', imagePath: './assets/pets/puff_bunny/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '兔子机甲背部加装两枚微型火箭引擎！从跳跃升级为真正飞行，最高时速300公里。耳朵升级为雷达天线罩，能锁定多个空中目标。爪子暗藏微型导弹——虽然看起来像胡萝卜糖。' },
      { stageId: 4, name: '超音速机甲兔', emoji: '⚡', imagePath: './assets/pets/puff_bunny/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极高速机甲！三台火箭引擎叠加出力，能在大气层内达到三倍音速。机身覆盖粉色耐热陶瓷装甲，飞行时后面拖着一道白色冷凝尾迹——在天空中画出一个巨大的兔子轮廓。超音速，超可爱。' },
    ],
  },

  // ---- #24 重锤熊机甲 "Hammer Bear Titan" ----
  {
    id: 'milkshake_bear', name: '重锤熊机甲', category: 'CUTE', iconEmoji: '🐻',
    description: '力大无穷的熊型重型机甲。从一台熔炉核心起步，逐步装配厚重装甲和巨型战锤，最终成为锻造车间与战场的双重主宰。',
    stages: [
      { stageId: 1, name: '熔炉核心', emoji: '🔥', imagePath: './assets/pets/milkshake_bear/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一台迷你感应熔炉，通电后内部温度可达1500°C，能熔化铝合金。炉体由耐火陶瓷和铜线圈构成，透过观察窗能看到里面翻滚的橘红色金属熔液。' },
      { stageId: 2, name: '装甲熊机甲', emoji: '🐻', imagePath: './assets/pets/milkshake_bear/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(2)], description: '熔炉核心组装进一台矮胖敦实的熊形机甲，身高一米二却重达半吨。圆滚滚的装甲板上铆着可爱的圆形护肩，右手持一柄50公斤的钢锤——挥动时会发出"嗡——"的低沉破风声。' },
      { stageId: 3, name: '战锤突击熊', emoji: '⚒️', imagePath: './assets/pets/milkshake_bear/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '熊机甲体型膨胀到三米，装甲增厚为三层间隙板。战锤升级为火箭动力锤——锤头内置推进器，砸下时力量放大十倍，一锤能把装甲车砸进地里！背后展开两组烟囱式散热塔，全力运转时黑烟与蒸汽滚滚而出。' },
      { stageId: 4, name: '熔炉领主', emoji: '🏭', imagePath: './assets/pets/milkshake_bear/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极重装机甲熊！身高五米，体重二十吨。熔炉核心升级为电弧炉，能将任何金属废料熔炼成新装甲。战锤的锤头可加热至3000°C——一锤下去不止砸碎，还顺带把碎片熔成铁水。既是锻造之神，也是毁灭之神。' },
    ],
  },

  // ---- #25 极地企鹅机甲 "Arctic Penguin Mech" ----
  {
    id: 'macaron_penguin', name: '极地企鹅机甲', category: 'CUTE', iconEmoji: '🐧',
    description: '专为极寒环境设计的企鹅型机甲。从一台低温核心起步，逐步装配极地装甲和冰霜武器，最终展开足以冻结整片海域的冰霜领域。',
    stages: [
      { stageId: 1, name: '低温核心', emoji: '❄️', imagePath: './assets/pets/macaron_penguin/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一台小型斯特林制冷机，能把冷端温度降到-100°C。放在桌上几分钟后周围就会结一层薄霜。铜质散热片被精心做成了雪花形状——实用又好看。' },
      { stageId: 2, name: '机械企鹅装甲', emoji: '🐧', imagePath: './assets/pets/macaron_penguin/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '低温核心装入一台矮矮胖胖的企鹅形机甲，黑白色装甲板配上橙色的鸟喙状散热格栅。脚底的冰刀能让它在冰面上高速滑行，鳍状手臂末端是两具冷冻喷雾枪——喷出的液化气体能瞬间冻结一片水面。' },
      { stageId: 3, name: '极地巡洋机', emoji: '🚢', imagePath: './assets/pets/macaron_penguin/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '企鹅机甲大幅升级为极地两栖巡洋规格！腹部改为气垫船底盘，能在冰面、水面和地面上无缝切换。背部加装冷冻导弹发射架，每枚导弹爆炸后生成半径20米的速冻区域。极地战场上的白色幽灵。' },
      { stageId: 4, name: '冰霜霸主', emoji: '🏔️', imagePath: './assets/pets/macaron_penguin/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极极地战争机器！低温核心功率达到工业级，能在赤道制造暴风雪。周身环绕永冻光环，踏入范围的任何物体表面瞬间结冰。机甲企鹅矗立在冰山之上俯瞰自己的冰冻王国——整个极地都是它的领地。' },
    ],
  },

  // ---- #26 追踪者机甲犬 "Tracker Hound Exo" ----
  {
    id: 'pudding_puppy', name: '追踪者机甲犬', category: 'CUTE', iconEmoji: '🐶',
    description: '嗅觉传感器阵列驱动的猎犬型追踪机甲。从一枚追踪核心起步，逐步装配猎犬外甲和重装武器，最终成为不追到目标绝不罢休的猎犬领主。',
    stages: [
      { stageId: 1, name: '追踪传感器核心', emoji: '🎯', imagePath: './assets/pets/pudding_puppy/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一枚集成了电子鼻、热成像和声波定位的传感器球，能识别并追踪特定的气味分子。放在地上它会自动滚向气味来源——目前最擅长追踪的是……披萨。' },
      { stageId: 2, name: '机械猎犬', emoji: '🐶', imagePath: './assets/pets/pudding_puppy/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(2)], description: '传感器核心装入一台金毛犬外形的四条腿机甲，身高60cm。尾巴是一根可弯曲的高增益天线，追踪时开心地左右摇摆。锁定目标后会发出"汪！"的电子音效——然后以40km/h的速度追上去。' },
      { stageId: 3, name: '重装追踪者', emoji: '🛡️', imagePath: './assets/pets/pudding_puppy/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '猎犬机甲增重至200公斤，全身覆盖灰色复合装甲。背部加装一台小型雷达和两枚非致命性捕捉网弹。咬合力达500公斤的钛合金下颚能咬住逃逸车辆的保险杠不放。追到天涯海角也不松口。' },
      { stageId: 4, name: '猎犬领主', emoji: '🏆', imagePath: './assets/pets/pudding_puppy/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极追踪机甲犬！传感器系统集成了卫星定位、人体热纹识别和AI行为预测。一旦锁定目标，能预判对方未来一小时内的所有可能路线。脖子上的金色勋章记录着它追踪到的所有目标——一条忠诚又强大的机械伙伴。' },
    ],
  },

  // ---- #27 工程机甲松鼠 "Engineer Squirrel Mech" ----
  {
    id: 'donut_squirrel', name: '工程机甲松鼠', category: 'CUTE', iconEmoji: '🐿️',
    description: '专精工程建造和维修的松鼠型机甲。从一套工程工具核心起步，逐步装配建造臂和移动工坊，最终成为能在战场上边打边修的工程泰坦。',
    stages: [
      { stageId: 1, name: '工程核心模块', emoji: '🔧', imagePath: './assets/pets/donut_squirrel/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一个自带全部基础工具的迷你机械臂套件——小扳手、微型螺丝刀、剪线钳和焊枪，折叠起来只有手机大小。内置AI会主动学习维修技巧，目前正在拆了装、装了拆一只闹钟。' },
      { stageId: 2, name: '工程机甲松鼠', emoji: '🐿️', imagePath: './assets/pets/donut_squirrel/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '工程核心装入一台蓬松尾巴的小型松鼠机甲。尾巴是个多功能工具库，打开后里面有50种不同的维修工具。前爪的精细马达能拧手机螺丝，也能焊桥梁钢架。尾巴翘起来像一朵铁锈色的花。' },
      { stageId: 3, name: '移动工坊', emoji: '🏗️', imagePath: './assets/pets/donut_squirrel/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '松鼠机甲升级为一个移动维修平台！尾巴展开变成可伸缩的机械臂吊车，背部携带3D金属打印背包——能在前线现场制造替换零件。身后拖着的材料集装箱堆满了钢板、电缆和弹药——一座跟着军队跑的小型工厂。' },
      { stageId: 4, name: '工程大师', emoji: '🔩', imagePath: './assets/pets/donut_squirrel/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极建造机甲！背后升起六条功能各异的机械臂——焊接、切割、吊装、精密组装、3D打印、喷涂同时进行。一台被炸毁的坦克，它能在15分钟内修好。战场上最重要的不是最强的武器，而是最可靠的工程大师。' },
    ],
  },

  // ---- #28 浮空堡垒羊 "Sky Fortress Sheep" ----
  {
    id: 'cloud_sheep', name: '浮空堡垒羊', category: 'CUTE', iconEmoji: '🐑',
    description: '悬浮在天空中的羊型空中母舰。从一台反重力核心起步，逐步扩展为浮空机甲和空中巡洋舰，最终成为遮天蔽日的天空母舰——一座飞在天上的钢铁岛屿。',
    stages: [
      { stageId: 1, name: '反重力核心', emoji: '🎈', imagePath: './assets/pets/cloud_sheep/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一块圆盘形的反重力发生器，通电后能抵消自身重量悬浮在半空中。目前升力只能带起一杯水——但它已经能自由地在房间里飘来飘去，像一只迷路的小云朵。' },
      { stageId: 2, name: '浮空机甲羊', emoji: '🐑', imagePath: './assets/pets/cloud_sheep/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(2)], description: '反重力核心驱动起一台小羊外形的浮空机甲，飘在离地三米的空中。蓬松的"羊毛"其实是一个个独立的微型反重力单元，看起来像一团会飞的棉花糖。底部装有旋转指示灯——亮绿色代表正常，红色代表……该充电了。' },
      { stageId: 3, name: '空中巡洋羊', emoji: '🛸', imagePath: './assets/pets/cloud_sheep/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '机甲羊升级为一艘小型飞艇级别的空中巡洋舰！"羊毛"变成了数十个独立反重力浮游炮台，环绕母体飞行。腹部舱门可投放补给空投舱或小型无人机。在空中悠然地飘浮，下面是它守护的城市。' },
      { stageId: 4, name: '天空母舰', emoji: '☁️', imagePath: './assets/pets/cloud_sheep/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极空中堡垒！反重力阵列扩大到能承载一座小型军事基地。数百个浮游炮台组成防御网，甲板上可以起降战斗机。从地面向上看，它就像一朵巨大的金属云——敌人看到这朵"云"飘过来时，战斗已经输了。' },
    ],
  },

  // ---- #29 尖刺防御机甲 "Spike Guard Cutter" ----
  {
    id: 'caramel_hedgehog', name: '尖刺防御机甲', category: 'CUTE', iconEmoji: '🦔',
    description: '周身环绕旋转刀锋的刺猬型机甲。从一枚蜂巢装甲核心起步，逐层加装切割刺和旋转刀锋环，最终展开一场能撕碎一切来犯之敌的钢铁风暴。',
    stages: [
      { stageId: 1, name: '蜂巢装甲核心', emoji: '⚙️', imagePath: './assets/pets/caramel_hedgehog/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一枚六边形蜂巢结构的合金核心，每个六边形单元都可独立展开。展开后像一朵银色的金属花——花瓣边缘虽然不锋利，但结构强度极高，能承受一辆自行车从上面碾过。' },
      { stageId: 2, name: '尖刺机甲刺猬', emoji: '🦔', imagePath: './assets/pets/caramel_hedgehog/stage-2.png', maxExp: 300, requiredMaterials: [LC(2), DJ(1)], description: '蜂巢核心外伸出20根不锈钢尖刺，每根长15cm，由微型电机驱动可伸缩。缩成一团时是个金属刺球，伸展时刺尖通电产生电击效果——摸一下麻麻的，像被静电打到。' },
      { stageId: 3, name: '旋转刀锋机甲', emoji: '🌀', imagePath: './assets/pets/caramel_hedgehog/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '尖刺升级为三条围绕身体高速旋转的刀锋环！每环装12把合金刀刃，转速5000rpm，形成一道密不透风的切割屏障。任何试图近身的攻击都会被旋转刀刃切碎。从远处看像一颗银色陀螺在战场上旋转。' },
      { stageId: 4, name: '钢铁风暴', emoji: '🌪️', imagePath: './assets/pets/caramel_hedgehog/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极近防机甲！六条旋转刀锋环同时展开，形成半径五米的死亡领域。球体表面增加数百个小型喷射口——能让它在刀锋旋转的同时高速机动。从远处看就是一道横扫战场的银色钢铁风暴。' },
    ],
  },

  // ---- #30 光翼鹿机甲 "Light Hoof Deer Exo" ----
  {
    id: 'honey_deer', name: '光翼鹿机甲', category: 'CUTE', iconEmoji: '🦌',
    description: '优雅与速度兼备的鹿型光翼机甲。从一枚导航核心起步，逐步装配轻装框架和光翼推进器，最终展开圣光之翼，如同天使般在战场上翩翩起舞。',
    stages: [
      { stageId: 1, name: '导航核心', emoji: '🧭', imagePath: './assets/pets/honey_deer/stage-1.png', maxExp: 100, requiredMaterials: [LC(1)], description: '一枚金色全向导航罗盘核心，内置陀螺仪、加速度计和磁力计。通电后顶部的金色指针会缓缓旋转，指向预设的目标方向——虽然目前只会指向最近的WiFi热点。' },
      { stageId: 2, name: '轻装机甲鹿', emoji: '🦌', imagePath: './assets/pets/honey_deer/stage-2.png', maxExp: 300, requiredMaterials: [LC(1), DJ(2)], description: '导航核心装入一台纤细优雅的四腿鹿形机甲，身高一米二。全身覆盖抛光铝合金装甲，四条腿由碳纤维连杆驱动，奔跑姿态优雅如同芭蕾舞者。鹿角是两根GPS天线，顶端点缀着金色LED灯光。' },
      { stageId: 3, name: '光翼突击鹿', emoji: '💫', imagePath: './assets/pets/honey_deer/stage-3.png', maxExp: 1000, requiredMaterials: [AC(2), DJ(2), CC(1)], description: '鹿机甲两侧展开半透明光翼——由数百片发光太阳能电池膜组成，既收集能量又提供升力。鹿角升级为粒子束发射器，奔跑时身后洒落一串星光粉末般的冷却粒子。优雅与致命完美结合。' },
      { stageId: 4, name: '圣光机甲鹿', emoji: '👼', imagePath: './assets/pets/honey_deer/stage-4.png', maxExp: Infinity, requiredMaterials: [], description: '终极光翼机甲！周身环绕温暖的圣光光环，光翼展开后翼展达十米。鹿角发射的粒子束升级为净化光束——能精确烧毁敌方武器而不伤害驾驶员。战场上最优雅的战士，如同天使降临凡间。' },
    ],
  },
  ...ANIMAL_PETS,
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
