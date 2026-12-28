/* ==========================================================================
   10-Layer Full-Stack CS Knowledge Data & End-to-End Trace Script
   Tailored to the user's Feynman CS Curriculum (L1 Silicon -> L10 AI Tools)
   ========================================================================== */

window.CS_ATLAS_DATA = {
  layers: [
    {
      id: 1,
      code: "L01",
      short: "晶体管",
      name: "晶体管与物理开关",
      en: "Transistors & Voltage",
      color: "#f59e0b",
      rgb: "245, 158, 11",
      historyNote: "历史已学（复习巩固）",
      isFrontier: false,
      latency: "0.3 ns",
      latencyHuman: "0.3 秒（基准）",
      latencyPct: 8,
      labTitle: "MOSFET 场效应管 & CMOS 反相器开关台",
      summary: "用栅极电压控制硅沟道导通与截止，把连续不稳定的物理电信号「整形」成抗干扰的 0 和 1。",
      firstPrinciple: "计算机底层没有「数字」，只有电压高低。晶体管就是一个由电信号控制的超高速微观水龙头（每秒开关数十亿次），并且通过「高/低电平阈值」容忍噪声，让数字世界从模拟物理中诞生。",
      below: null,
      above: { id: 2, text: "提供稳定的高/低电平（1 与 0），支撑二进制编码" },
      intuition: "把 MOSFET 想象成一个没有机械磨损的电磁阀门：栅极（Gate）像控制手柄，只要加上足够高的电压，就能在源极（Source）和漏极（Drain）之间吸出一条电子通道让电流通过。",
      mechanism: "现代芯片采用 CMOS（互补金属氧化物半导体）：把 P-MOS（低电平通）和 N-MOS（高电平通）上下串联。稳态时总有一端关闭，几乎不耗静态电流，只在 0↔1 翻转瞬间耗电——这就是为什么 CPU 频率越高越发热。",
      pitfalls: [
        "误以为 1 必须严格等于 5.00V：实际上只要高于高电平阈值（如 >3.0V）就被识别为 1，低于低电平阈值（如 <1.5V）就是 0，中间留出抗噪缓冲带。",
        "误以为晶体管里存着数字：它只是开关状态，断电后普通逻辑晶体管不记忆数据。"
      ],
      feynmanQuestions: [
        "为什么真实电路里电压总有微小波动，但计算机却几乎不会把 0 认成 1？",
        "为什么 CPU 算力越强（主频越高、晶体管越多）发热量越大？"
      ],
      feynmanRubric: "要点：① 数字电路规定了高低电平区间与禁区（噪声容限），轻微干扰会被逻辑门重新整形回标准电平；② CMOS 每次 0/1 翻转都要对寄生电容充放电，频率越高、翻转越密，动态功耗 P ∝ C·V²·f 越大，全部变成热能。",
      horizon: {
        tag: "芯片演进 · 算力底座",
        title: "从 3nm GAAFET 到 AI 时代的「能耗墙」",
        body: "传统摩尔定律（晶体管越缩越小）已逼近原子物理极限（硅原子直径约 0.2nm）。如今 AI 芯片的突破不再只靠缩小晶体管，而是靠先进封装（如 CoWoS 把计算芯粒与高带宽显存 HBM 紧贴拼装）以及前沿的「存算一体 / 光计算」探索——理解物理开关的功耗瓶颈，你就懂了为什么全球科技巨头都在抢电和自研 AI 芯片。"
      }
    },
    {
      id: 2,
      code: "L02",
      short: "二进制",
      name: "二进制与万物编码",
      en: "Binary & Encoding",
      color: "#f97316",
      rgb: "249, 115, 22",
      historyNote: "历史已过费曼检查",
      isFrontier: false,
      latency: "1 ns",
      latencyHuman: "1 秒",
      latencyPct: 14,
      labTitle: "8-bit 万物解码透视仪（同一串比特的 4 种化身）",
      summary: "同一串 01 比特本身没有含义：按整数读是 13，按编码读是字符，按像素读是颜色——含义取决于解释规则。",
      firstPrinciple: "万物皆可离散化为二进制（文字→Unicode/UTF-8，图像→RGB 像素矩阵，音频→PCM 采样序列）。比特本身是盲的，必须搭配「格式协议/类型定义」才知道它代表什么。",
      below: { id: 1, text: "依赖晶体管提供可靠的双稳态（0 与 1）" },
      above: { id: 3, text: "把数字与状态送入逻辑门电路执行布尔运算与加法" },
      intuition: "同样一串数字「01000001」，在成绩单里它是 65 分，在 ASCII 密码本里它是字母 'A'，在灰度图里它是一个偏暗的像素点。没有密码本（类型/编码），比特只是无意义的开关。",
      mechanism: "位权展开让二进制能表示任意整数（例如 13 = 8 + 4 + 0 + 1 = 1101₂）；负数用「补码」统一加减法电路；文本用 UTF-8 变长编码兼容 ASCII 与中文；医学影像（DICOM）本质是带元数据的 12–16 bit 灰度矩阵。",
      pitfalls: [
        "中文乱码不是文件坏了，而是「写入时用的编码表（如 UTF-8）」和「读取时用的编码表（如 GBK）」不匹配。",
        "浮点数（如 0.1 + 0.2 ≠ 0.3）是因为二进制无法有限位精确表示 1/10，就像十进制写不尽 1/3。"
      ],
      feynmanQuestions: [
        "为什么说「同一串二进制 01000001 既可以是 65 也可以是字母 A」？到底是谁决定它是什么？",
        "医学 CT 图像（DICOM）在硬盘里本质上是怎么存成 0 和 1 的？"
      ],
      feynmanRubric: "要点：① 比特本身不带语义，由程序的数据类型、文件头/协议规范（解释规则）决定如何解读；② CT 图像先在空间上划分为二维/三维体素网格，再把每个体素的 X 射线衰减值（HU 值）量化为固定位宽的二进制整数存储。",
      horizon: {
        tag: "医学影像 & 大模型量化",
        title: "DICOM 12-bit 灰阶 & 大模型 BF16 / INT4 量化",
        body: "① 普通照片每通道只有 8 bit（256 级灰阶），但医院 CT（DICOM）用 12–16 bit 记录数千级 HU 衰减值，才能分辨骨骼与软组织的微小病变（窗宽/窗位本质是把 12 bit 映射到 8 bit 屏幕）。② 大模型「量化」就是把每个权重从 32-bit 浮点压缩到 BF16 甚至 INT4（4 bit），精度几乎不掉，显存直接省 4–8 倍——让你未来在单张消费级显卡上也能跑医学大模型。"
      }
    },
    {
      id: 3,
      code: "L03",
      short: "逻辑门",
      name: "逻辑门与加法器电路",
      en: "Logic Gates & Adders",
      color: "#ef4444",
      rgb: "239, 68, 68",
      historyNote: "历史已巩固加法器",
      isFrontier: false,
      latency: "2 ns",
      latencyHuman: "2 秒",
      latencyPct: 20,
      labTitle: "半加器 / 全加器 & 4-bit 行波进位加法器电路台",
      summary: "几个晶体管拼出 AND / OR / XOR / NOT，再用 XOR 算本位、AND 算进位，电路居然就能做算术运算。",
      firstPrinciple: "算术不是「背口诀」，而是布尔逻辑的组合：1 位加法中，和 S = A ⊕ B（异或），进位 C = A · B（与）。把 4 个、64 个全加器级联，硬件就拥有了计算能力。",
      below: { id: 2, text: "接收二进制位流作为逻辑门的高/低电平输入" },
      above: { id: 4, text: "组合成 ALU（算术逻辑单元）与触发器（寄存器）构成 CPU" },
      intuition: "半加器就像小学竖式加法里只算个位：1+1 写 0（XOR）进 1（AND）；而全加器多了一根线，负责把右边传过来的「低位进位」一起加进来。",
      mechanism: "4-bit 行波进位加法器将第 i 位的进位输出 Cout 连到第 i+1 位的 Cin。减法通过「加补码（按位取反 + 1）」复用同一套加法器；乘法则是移位与累加；触发器（Flip-Flop）用反馈回路让电路能「锁存」1 bit 状态。",
      pitfalls: [
        "半加器不能直接拼多位数加法，因为它没有 Cin 输入端，接不住低位传来的进位，必须用全加器（两个半加器 + 一个 OR 门）。",
        "行波进位存在传播延迟（Carry Propagation Delay），现代 CPU 会用超前进位加法器加速。"
      ],
      feynmanQuestions: [
        "半加器为什么用 XOR 算本位和、用 AND 算进位？升级成全加器需要多处理什么？",
        "既然硬件只有加法器，为什么 4-bit 无符号数 15 + 1 会变成 0？"
      ],
      feynmanRubric: "要点：① 只有 0+1 和 1+0 本位是 1（正好是 XOR），只有 1+1 产生进位（正好是 AND）；全加器额外接收低位进位 Cin；② 4-bit 只能表示 0–15，15+1=10000₂，最高位溢出被丢弃（触发 Overflow 标志），低 4 位归零。",
      horizon: {
        tag: "AI 硬件核心 · 脉动阵列",
        title: "从 4-bit 加法器到 Tensor Core 与 TPU 脉动阵列",
        body: "神经网络训练 90% 以上都在做矩阵乘法（本质是海量「乘加操作 MAC：a×b + c」）。Google TPU 和 NVIDIA Tensor Core 的硬件秘密，就是把成千上万个乘法器与加法器排成 2D 网格（脉动阵列），让数据像心跳血液一样流过阵列，一个时钟周期同时算出几千次乘加——你手里点亮的加法器，正是大模型算力核爆的最小积木。"
      }
    },
    {
      id: 4,
      code: "L04",
      short: "CPU与存储",
      name: "CPU、寄存器与存储层级",
      en: "CPU, Registers & Memory Hierarchy",
      color: "#ec4899",
      rgb: "236, 72, 153",
      historyNote: "历史已过费曼检查",
      isFrontier: false,
      latency: "1–100 ns",
      latencyHuman: "1 秒 ~ 1.7 分钟",
      latencyPct: 30,
      labTitle: "单步执行迷你 CPU（Fetch-Decode-Execute）& 存储速度望远镜",
      summary: "CPU 永不停歇地重复「取指 → 译码 → 执行」三拍循环；寄存器是手心，RAM 是书桌，SSD 是书架。",
      firstPrinciple: "冯·诺依曼架构的核心秘密：指令和数据都以二进制形式存在内存（RAM）里。CPU 靠程序计数器（PC）指向下一条指令，搬进指令寄存器（IR）译码，再驱动 ALU 对寄存器里的数据做运算。",
      below: { id: 3, text: "由数亿个逻辑门构成 ALU、控制单元、寄存器与时钟同步电路" },
      above: { id: 5, text: "暴露机器指令集（ISA），成为一切编程语言最终执行的终点" },
      intuition: "做饭时：寄存器是厨师手里正拿着的勺子和盐（最快、容量极小），L1/L2 缓存是灶台边的小料盒，RAM 是整个厨房操作台（断电清空），SSD 硬盘是客厅储藏室（大容量、断电保留、但拿取慢得多）。",
      mechanism: "每个时钟周期推进微操作：① Fetch：按 PC 地址从 RAM 读指令到 IR，PC+1；② Decode：控制单元解析操作码与操作数；③ Execute：ALU 算结果写回寄存器或内存，必要时跳转 PC（实现 if 与循环）。",
      pitfalls: [
        "内存（RAM）大不等于存储空间（SSD）大：RAM 决定同时能摊开跑多少程序，SSD 决定关机后能存多少资料。",
        "CPU 不能直接对硬盘里的数据做加法，必须先经操作系统加载进 RAM，再搬进 Cache 和寄存器。"
      ],
      feynmanQuestions: [
        "程序计数器（PC）、指令寄存器（IR）和 ALU 在执行一条加法指令时各自干了什么？",
        "既然寄存器这么快，为什么不干脆把整台电脑 1TB 都做成寄存器？"
      ],
      feynmanRubric: "要点：① PC 记录下一条指令地址，取指后指令进 IR 供译码，ALU 负责实际算术/逻辑计算；② 寄存器由多晶体管触发器构成，造价极贵、面积大且离核心越远电信号延迟越大，因此必须用「金字塔存储层级」平衡速度、容量与成本。",
      horizon: {
        tag: "GPU 架构 & FlashAttention",
        title: "为什么大模型推理卡在「显存墙」？",
        body: "CPU 像少数几位全能教授（大缓存、强分支预测，擅长复杂逻辑）；GPU 像上万名同时算同一道题的小学生（海量简单 ALU，专攻并行矩阵）。但真正的瓶颈往往不是算得慢，而是从显存（HBM）搬数据到片上 SRAM 太慢！顶会明星算法 FlashAttention 的核心突破，竟然不是改数学公式，而是把计算切块塞进超快片上缓存，大幅减少显存读写——懂存储层级，就能读懂顶级系统论文。"
      }
    },
    {
      id: 5,
      code: "L05",
      short: "语言与运行",
      name: "编程语言、编译器与解释器",
      en: "Languages, Compilers & Interpreters",
      color: "#a855f7",
      rgb: "168, 85, 247",
      historyNote: "历史已过费曼检查",
      isFrontier: false,
      latency: "µs 级",
      latencyHuman: "数分钟 ~ 数小时",
      latencyPct: 40,
      labTitle: "Python → 字节码 → 机器指令 三层代码显微镜",
      summary: "CPU 根本看不懂 Python 源码，它只认规定格式的机器码；编译器提前翻译，解释器边跑边翻译。",
      firstPrinciple: "高级语言是写给人看的抽象。所有代码最终都必须跨越翻译层——要么编译成原生机器指令（C/Rust），要么由解释器（CPython）转成字节码再驱动底层 C 编写的机器指令循环。",
      below: { id: 4, text: "最终落成 CPU 可直接取指执行的二进制机器指令与内存数值" },
      above: { id: 6, text: "提供变量、函数、对象与控制流，让开发者表达数据结构与算法" },
      intuition: "编译器像「提前整本翻译出版」：发书慢一步，但读者（CPU）拿起来飞快直读；解释器像「现场同声传译」：写完立刻能说（开发爽），但每句都要经过翻译官中转，循环一百万次就明显变慢。",
      mechanism: "运行 `python app.py` 时，CPython 先做词法/语法分析生成 AST，再编译成 `.pyc` 字节码，由虚拟机主循环逐条分发执行。这也是为什么 PyTorch/NumPy 把核心矩阵运算用 C++/CUDA 写好，Python 只负责「发号施令」。",
      pitfalls: [
        "澄清常见误解：CPU 并非「不能处理数字」，而是不能直接理解 Python 源码文本语法；一旦翻译为机器码与规定格式的二进制数值，CPU 处理极快。",
        "Python 在 AI 领域慢不耽误训练大模型，因为真正重计算的矩阵乘法全在底层 C++/CUDA 核函数里跑。"
      ],
      feynmanQuestions: [
        "运行一段 Python 代码时，CPU 真正执行的是你写的 `.py` 文本吗？中间发生了什么？",
        "既然 Python 比 C++ 慢几十倍，为什么医学 AI 和深度学习几乎清一色用 Python？"
      ],
      feynmanRubric: "要点：① CPU 不认识 `.py` 字符，运行的是 CPython 解释器自身的机器码，由它读取字节码并调用底层操作；② Python 作为「胶水/调度层」开发效率极高，而耗时 99% 的张量运算实际由底层编译好的 C++/CUDA 库在 CPU/GPU 上全速执行。",
      horizon: {
        tag: "AI 编译器 · PyTorch 2.x & Triton",
        title: "Python 写壳、AI 编译器熔合算子提速",
        body: "未来做科研写 PyTorch 时你会遇到 `torch.compile()` 和 OpenAI Triton：它们会在运行时把多行 Python 神经网络计算图「即时编译（JIT）」并融合成一段极致的 GPU 核函数，避免每步把中间张量来回写显存。既享受 Python 的科研迭代速度，又逼近手写 CUDA C++ 的极致性能。"
      }
    },
    {
      id: 6,
      code: "L06",
      short: "算法与结构",
      name: "数据结构与算法",
      en: "Data Structures & Algorithms",
      color: "#6366f1",
      rgb: "99, 102, 241",
      historyNote: "历史已过费曼检查",
      isFrontier: false,
      latency: "O(1) vs O(n)",
      latencyHuman: "瞬间 vs 数天",
      latencyPct: 50,
      labTitle: "二分查找竞速 & 哈希表碰撞（链地址 / 开放寻址）沙盒",
      summary: "内存是一条线性的格子街；数据结构决定怎么摆放数据，算法决定怎么少跑冤枉路。",
      firstPrinciple: "硬件算力有限，而数据规模会爆炸。数组靠连续内存换来 O(1) 随机访问，链表靠指针换来灵活插入，哈希表靠映射函数直达桶位，树和二分靠每次砍半把百万次查询压到 20 次。",
      below: { id: 5, text: "用编程语言组织内存布局（连续块 vs 指针节点）与控制流" },
      above: { id: 7, text: "支撑操作系统的调度队列、页表、文件系统索引与数据库 B+ 树" },
      intuition: "找一本书：无序堆在地上只能一本本翻 O(n)；按编号排好放进书架就能每次翻中间砍一半 O(log n)；如果贴上直达门牌号公式（哈希），一步到位 O(1)——撞门牌了就挂个小链表或顺延找下一个空位。",
      mechanism: "二分查找必须同时满足「有序」与「支持 O(1) 随机访问」（所以链表不适合二分）。哈希冲突两大经典解法：① 链地址法（每个桶挂链表）；② 开放寻址法（冲突时按探测序列往后找空槽）。",
      pitfalls: [
        "数组中间插入慢，是因为后面所有元素都要在连续内存里整体后移一格。",
        "哈希表不是永远 O(1)：如果哈希函数设计太差导致全部撞进同一个桶，会退化成 O(n) 链表扫描。"
      ],
      feynmanQuestions: [
        "为什么有序链表不能用二分查找达到 O(log n)？",
        "哈希表遇到两个不同键算出同一个桶位时，「链地址法」和「开放寻址法」分别怎么处理？"
      ],
      feynmanRubric: "要点：① 链表不支持 O(1) 按下标随机跳转中点，每次找中点都要从头走指针；② 链地址法在同桶内挂接链表存放冲突元素；开放寻址法直接在数组内按线性/二次探测寻找下一个空槽位。",
      horizon: {
        tag: "AI 检索与加速 · HNSW & KV Cache",
        title: "现代 RAG 向量检索与大模型 KV Cache 的算法本质",
        body: "① 你的 Hindsight 记忆库或医学 RAG 如何在百万条文本里毫秒找最相似语义？靠的不是逐条算余弦相似度 O(n)，而是「分层可导航小世界图（HNSW）」——就像高维空间里的跳表+高速路网。② 大模型对话越长越不卡，靠的是 KV Cache：把已算过的历史 Key/Value 缓存下来，用空间换时间，避免每生成一个新词都重算整段历史。"
      }
    },
    {
      id: 7,
      code: "L07",
      short: "操作系统",
      name: "操作系统（进程、内存与终端）",
      en: "Operating System",
      color: "#3b82f6",
      rgb: "59, 130, 246",
      historyNote: "历史已过（含 PATH 纠偏）",
      isFrontier: false,
      latency: "1–10 ms 切换",
      latencyHuman: "1 个月",
      latencyPct: 62,
      labTitle: "单核时间片并发 + 虚拟内存隔离 + PATH 命令排错终端",
      summary: "操作系统是大管家：把有限的 CPU 和 RAM 虚拟化并隔离，让每个程序都以为自己独占整台电脑。",
      firstPrinciple: "OS 干三件大事：① 并发调度（时间片轮转，让单核也能“同时”跑多程序）；② 虚拟内存隔离（MMU 页表映射，防止程序互相踩坏内存）；③ 抽象硬件与文件权限（文件系统、终端、环境变量 PATH）。",
      below: { id: 6, text: "用队列、红黑树、页表等数据结构高效管理成百上千个进程与文件" },
      above: { id: 8, text: "提供 Socket 系统调用与进程隔离，让网络程序安全收发数据" },
      intuition: "单核并发像一位手速极快的象棋大师同时下 30 盘车轮战：每人只给几毫秒（时间片），切换快到人类感觉 30 盘在同时进行。而 `PATH` 就像通讯录里的“常用文件夹名单”——你敲 `python` 时，终端只按目录列表去找 `python.exe`。",
      mechanism: "每个进程拥有独立的虚拟地址空间（如都从 0x1000 开始），MMU 查页表翻译成互不重叠的物理 RAM 帧；越界访问立即触发硬件异常，由 OS 杀死进程（SegFault）。终端执行命令时依次拼接 `PATH` 中的目录与命令名。",
      pitfalls: [
        "【你已攻克的坑】配置环境变量 `PATH` 时，必须填可执行文件所在的「目录路径」（如 `C:\\Python312\\`），绝不能把 `python.exe` 文件本身填进去！",
        "多进程崩溃通常不会拖死整台电脑，正是靠虚拟地址空间隔离与用户态/内核态权限边界。"
      ],
      feynmanQuestions: [
        "单核 CPU 同一瞬间只能执行一条指令，为什么你可以一边听歌一边跑 Python？",
        "为什么在 Windows 里把 `C:\\Python312\\python.exe` 加进 PATH 会找不到命令，而改成 `C:\\Python312\\` 就行了？"
      ],
      feynmanRubric: "要点：① OS 通过时钟中断高频切换进程（时间片轮转，保存/恢复寄存器上下文），人眼感知为同时运行；② Shell 解析裸命令名时，会把 PATH 里的每一项当作「文件夹」去拼接 `<目录>\\python.exe`，填文件本身会拼出非法路径。",
      horizon: {
        tag: "科研工程必备 · Linux / Docker / Conda",
        title: "为什么进实验室第一课往往是配 Linux 与环境隔离？",
        body: "科研服务器几乎全是 Linux，多人共用多张 GPU。你学会了「进程隔离与环境变量 PATH」，以后接触虚拟环境（venv/conda/uv）和 Docker 容器就会瞬间通透：容器本质上是利用 Linux 内核的 Namespace（视图隔离）和 Cgroups（算力限额），把整套 Python + CUDA + 依赖打包成可复现的集装箱，彻底告别「我电脑上能跑、复现论文就报错」。"
      }
    },
    {
      id: 8,
      code: "L08",
      short: "计算机网络",
      name: "计算机网络（DNS、TCP 与 HTTP）",
      en: "Computer Networking",
      color: "#06b6d4",
      rgb: "6, 182, 212",
      historyNote: "历史已过（含 TCP/HTTP 区分）",
      isFrontier: false,
      latency: "20–120 ms",
      latencyHuman: "半年 ~ 3 年",
      latencyPct: 76,
      labTitle: "URL 拆解 + TCP 丢包重传 + HTTP 报文解剖台",
      summary: "DNS 找门牌（IP），端口找房间（进程），TCP 保证快递不丢不乱，HTTP 规定信纸上怎么写请求与回复。",
      firstPrinciple: "网络分层是「信封套信封」的艺术：传输层 TCP 只管把字节流可靠、按序送到目标 IP+端口；但光送到不够，应用层 HTTP/HTTPS 必须规定请求方法、路径、状态码和内容格式，双方才能听懂彼此。",
      below: { id: 7, text: "通过操作系统内核的 TCP/IP 协议栈与网卡驱动收发数据帧" },
      above: { id: 9, text: "承载客户端、后端 API 与远程云数据库/Hindsight MCP 之间的远程通信" },
      intuition: "寄一份跨城合同：DNS 查收件人街道地址（IP）；端口号（如 `localhost:3000`）是具体几楼几号房；TCP 是带签收回执的顺丰挂号件（丢了一页自动重寄）；HTTP 则是信纸里写明的「抬头、正文格式、回执编号 200/404」。",
      mechanism: "访问 `https://api.example.com/cases`：① DNS 解析出 IP；② TCP 三次握手建立可靠连接；③ TLS 加密握手（HTTPS）；④ 发送 HTTP 请求报文（GET/POST + Headers + JSON Body）；⑤ 服务端返回状态码与响应体。",
      pitfalls: [
        "【核心区分】TCP 负责「可靠传输字节流」，不关心内容是什么；HTTP 负责「语义规则」（谁请求、要什么资源、成功还是 404）。",
        "`localhost:3000` 里的 `localhost` 指向本机回环地址 `127.0.0.1`（不走出网卡），`3000` 用来区分本机上监听的哪一个服务进程。"
      ],
      feynmanQuestions: [
        "既然 TCP 已经保证了数据可靠送达，为什么还需要 HTTP 协议？",
        "开发时常见 `http://localhost:3000/api/health`，请拆解每一段分别在网络里起什么作用？"
      ],
      feynmanRubric: "要点：① TCP 只解决“字节不丢不乱送到”，不定义业务请求与响应的结构；HTTP 规定了方法、URL、请求头、状态码与报文边界；② `http` 是应用协议，`localhost` 解析为本机 `127.0.0.1`，`3000` 是本机服务端口号，`/api/health` 是服务端路由路径。",
      horizon: {
        tag: "流式 AI、MCP 与医院隐私网络",
        title: "打字机流式响应 (SSE) & 医疗联邦学习",
        body: "① 为什么大模型回答是逐字蹦出来的？它通过 HTTP 的 SSE（Server-Sent Events）长连接，每算出一个 Token 就推一段数据，不必苦等整段写完。② 你用的 MCP（Model Context Protocol）本质是 AI 工具间的标准化通信协议。③ 在真实医院科研中，患者数据严禁出院网——「联邦学习（Federated Learning）」只通过加密网络交换模型梯度更新，原始病历留在本地，这是医学 AI 落地的关键路径。"
      }
    },
    {
      id: 9,
      code: "L09",
      short: "数据库",
      name: "数据库（索引、查询与事务）",
      en: "Databases & ACID",
      color: "#10b981",
      rgb: "16, 185, 129",
      historyNote: "当前推进焦点 ✨",
      isFrontier: true,
      latency: "0.5–15 ms",
      latencyHuman: "2 周 ~ 5 个月",
      latencyPct: 86,
      labTitle: "B+ 树百万行索引竞速 & ACID 断电回滚沙盒",
      summary: "为什么重要数据不用 Excel/TXT 裸存？数据库用 B+ 树实现毫秒检索，用 WAL 日志与 ACID 事务保证断电也不丢不错。",
      firstPrinciple: "数据库解决三大痛点：① 极大数据的极速检索（B+ 树索引把百万行全表扫描压到 3 次磁盘 I/O）；② 并发写入不打架（锁 / MVCC）；③ 故障崩溃不留半截烂账（ACID 事务 + 预写日志 WAL）。",
      below: { id: 8, text: "既可本地文件落盘，也可通过网络协议（PostgreSQL/Supabase）供多端并发访问" },
      above: { id: 10, text: "为 AI 系统提供结构化病例库（Task 01）、记忆库与向量检索底座" },
      intuition: "用 TXT 找 100 万条病例像从第 1 页翻到第 100 万页；B+ 树索引像厚词典的「部首目录→拼音页→正文页」，翻 3 次精准命中。而 ACID 事务像转账公证：要么「A 扣钱 + B 加钱」全成功，要么中途断电后全部撤回（Rollback），绝不凭空蒸发。",
      mechanism: "写入前数据库先把操作记进顺序追加的 WAL（Write-Ahead Log）日志，再改数据页。如果事务执行到一半突然断电，重启时数据库扫描 WAL：未提交（Uncommitted）的半截操作自动回滚，已提交的则重放恢复。",
      pitfalls: [
        "索引不是越多越好：每个索引都要占硬盘空间，而且每次 INSERT/UPDATE 都要同步维护所有索引树，会拖慢写入。",
        "你的大创 Task 01（骨创伤病例库用 PostgreSQL/Supabase）正是因为 Excel 无法保证并发一致、外键约束与时点历史安全查询。"
      ],
      feynmanQuestions: [
        "同样查一条病例，为什么有 B+ 树索引只需要 3–4 次磁盘读取，而无索引要扫完整张表？",
        "如果一个包含两步更新的事务在第一步完成后突然断电，数据库重启后是如何避免数据处于“写了一半”的错乱状态的？"
      ],
      feynmanRubric: "要点：① B+ 树是多路平衡查找树，每个节点可存数百个键指针，3 层树就能覆盖千万级记录，定位只需按树高 3–4 次 I/O；② 依靠事务原子性（Atomicity）与预写日志 WAL，未见 COMMIT 标记的半截写入会在恢复阶段自动回滚（Rollback）。",
      horizon: {
        tag: "大创实战直通 · pgvector 与临床数据治理",
        title: "一张表同时管「结构化病历 + 语义向量 + 审计追踪」",
        body: "你大创 Task 01 选的 PostgreSQL/Supabase 正是当下 AI 工程的黄金底座：配合 `pgvector` 插件，它能在同一个 ACID 事务里既管严格的临床结构化字段（年龄、骨折分型、手术时点），又做病历文本的语义向量检索；加上时点历史表（Temporal Audit）和脱敏权限隔离，这正是把「玩具 Demo」变成「可信医疗系统」的分水岭。"
      }
    },
    {
      id: 10,
      code: "L10",
      short: "AI 与工具",
      name: "AI 大模型与 Agent 工具链",
      en: "LLMs, Attention & Agent Tools",
      color: "#14b8a6",
      rgb: "20, 184, 166",
      historyNote: "终局闭环（医学 AI 方向）",
      isFrontier: false,
      latency: "30–500 ms/tok",
      latencyHuman: "1 年 ~ 15 年",
      latencyPct: 100,
      labTitle: "Tokenizer → Self-Attention → Temperature 采样 → Agent 工具调用闭环",
      summary: "AI 不是黑盒魔法：文本先切 Token 变向量，靠 Attention 矩阵乘法预测下一个词，再靠协议化的 JSON 调用外部工具落地。",
      firstPrinciple: "大模型本体本质是一个在 GPU 上运行海量矩阵乘法的条件概率函数 P(next_token | context)。而「AI Agent / 工具调用（如 MCP）」的秘密，是让模型按约定输出结构化 JSON，由外部宿主程序去跑真实代码、查数据库，再把结果塞回上下文。",
      below: { id: 9, text: "站在全栈最顶层：GPU 矩阵算力 + 网络 API + 数据库/记忆库共同驱动" },
      above: null,
      intuition: "LLM 像读过全人类图书馆的超级大脑，但它自己「没有手」；给它配一套标准化工具说明书（Schema / MCP），它想查病例时就吐出一张工单 JSON，宿主程序替它去敲键盘、查数据库，再把化验单递回给大脑继续思考。",
      mechanism: "推理四步：① Tokenizer 切词成整数 ID；② Embedding 查表映射为高维向量；③ 多层 Transformer 用 Self-Attention 计算词与词的关联权重 + 前馈网络（海量浮点矩阵乘，最终仍是底层晶体管与二进制）；④ Softmax + Temperature 采样输出下一个 Token。",
      pitfalls: [
        "模型“产生幻觉”不是故意撒谎，而是它在概率分布上续写了最像真话的 Token；接入真实数据库检索（RAG/MCP）正是为了用外部事实锚定输出。",
        "Temperature = 0 更稳重确定（适合代码/医学提取），调高则压平概率分布、增加随机创意。"
      ],
      feynmanQuestions: [
        "为什么说大模型本身「没有手」，AI 助手究竟是如何真正去查数据库或改文件的？",
        "调低和调高 Temperature（温度）参数，在数学上如何改变下一个 Token 的采样行为？"
      ],
      feynmanRubric: "要点：① LLM 只输出文本/Token；Agent 宿主程序把工具 Schema 放进提示词，拦截模型生成的结构化工具调用（JSON），在真实 OS/网络/数据库中执行，再把结果回填给模型；② Softmax(logits / T)：T 越小分布越尖锐、偏向最高概率词；T 越大分布越平坦、低概率词更容易被抽中。",
      horizon: {
        tag: "你的核心赛道 · 医学多模态 & 可验证评测",
        title: "医学 AI 真正的护城河：数据、工作流与评测（Evals）",
        body: "当基础大模型越来越强且逐渐开源普及，医学 AI 科研的真正含金量正转向三件事：① **多模态融合**（把 CT/MRI 影像视觉编码器与临床大语言模型对齐）；② **多智能体安全协作**（如你大创的围手术期多智能体：分诊、核查、人工接手红线）；③ **严格评测基准（Evals）**——像你大创规划的三组对照实验（单一 LLM vs 无共享上下文 vs 完整系统），用可复现的统计指标证明真实临床增益。"
      }
    }
  ],

  /* End-to-End 10-Layer Trace Story */
  traceSteps: [
    {
      step: 1,
      dir: "DOWN",
      layerId: 10,
      title: "意图理解与生成工具调用 JSON",
      actor: "AI 模型 & Agent 宿主",
      summary: "你输入「查一下患者 P042 的术前影像记录」。文本切分为 Token，经过 Transformer Attention 计算后，模型判断需要查库，输出结构化 JSON 工具调用。",
      payload: `{\n  "tool": "query_patient_case",\n  "arguments": { "patient_id": "P042", "stage": "pre_op" }\n}`,
      highlight: "LLM 并没有直接连数据库，而是输出了一份「标准工单」。"
    },
    {
      step: 2,
      dir: "DOWN",
      layerId: 9,
      title: "SQL 编译与 B+ 树索引定位",
      actor: "PostgreSQL / Supabase 引擎",
      summary: "后端把工具参数安全绑定成参数化 SQL。数据库引擎走 patient_id 的 B+ 树索引，3 次跳转定位到数据页，并在事务快照下读取一致记录。",
      payload: `SELECT case_id, fracture_site, dicom_uri\nFROM patient_cases\nWHERE patient_id = $1 AND stage = $2;\n-- Index Scan (3 I/Os, 0.8 ms)`,
      highlight: "参数化查询防注入，B+ 树避免全表扫描。"
    },
    {
      step: 3,
      dir: "DOWN",
      layerId: 8,
      title: "DNS 解析 → TLS 加密 → TCP 分包发送",
      actor: "网络协议栈",
      summary: "宿主程序发起 HTTPS 请求：DNS 把云端域名解析为 IP，TCP 三次握手后把 HTTP/JSON 报文切段编号、经 TLS 加密通过路由器发往目标服务器 443 端口。",
      payload: `POST /rest/v1/rpc/query_case HTTP/2\nHost: db.med-atlas.cloud:443\nContent-Type: application/json\n[TLS 1.3 Encrypted → TCP Seq=1042 Len=186]`,
      highlight: "TCP 保可靠送达，TLS 保隐私安全，HTTP 定业务格式。"
    },
    {
      step: 4,
      dir: "DOWN",
      layerId: 7,
      title: "系统调用、虚拟内存与进程调度",
      actor: "操作系统内核 (OS Kernel)",
      summary: "用户态程序调用 socket write() 陷入内核态；OS 查页表从进程虚拟内存拷贝缓冲区到网卡队列，并把当前等待网络返回的进程挂起，把 CPU 时间片让给别的程序。",
      payload: `SYSCALL sys_sendto(fd=7, buf=0x7f8a1000, len=186)\nMMU: VA 0x7f8a1000 -> PA 0x04a2b000\nScheduler: Process(Agent) -> SLEEPING`,
      highlight: "等待网络的 30 毫秒里，CPU 绝不干等，立刻去服务其他任务。"
    },
    {
      step: 5,
      dir: "DOWN",
      layerId: 6,
      title: "底层哈希表与树结构的内存检索",
      actor: "数据结构与算法",
      summary: "无论是路由器查转发表、OS 查文件描述符表，还是数据库缓存池（Buffer Pool）查数据页，底层都在运行 O(1) 哈希查找与 O(log n) 平衡树检索。",
      payload: `buffer_page = hash_table.get(hash(page_id) % 4096)\nif hit: O(1) RAM return\nelse: B+Tree traverse -> O(log N) disk fetch`,
      highlight: "算法效率决定了高并发下系统是 1 毫秒还是卡死 10 秒。"
    },
    {
      step: 6,
      dir: "DOWN",
      layerId: 5,
      title: "高级代码译为字节码与机器指令",
      actor: "编译器 / Python 运行时",
      summary: "你写的 Python Agent 逻辑已被 CPython 转成字节码，底层网络与数据库引擎则早已由 C/Rust 编译器提前编译为紧凑的原生机器指令，载入内存待命。",
      payload: `Python: res = db.query("P042")\nBytecode: LOAD_FAST db -> LOAD_METHOD query -> CALL 1\nNative x86-64: MOV RDI, [RBP-0x10] ; CALL 0x4012a0`,
      highlight: "人类友好的代码被层层剥壳，变成 CPU 唯一能懂的指令序列。"
    },
    {
      step: 7,
      dir: "DOWN",
      layerId: 4,
      title: "CPU 取指、译码与寄存器运算",
      actor: "CPU 核心 (PC / IR / ALU / Cache)",
      summary: "PC 指向指令地址，指令经 L1 Cache 进入 IR 译码，操作数载入通用寄存器，ALU 在纳秒内完成哈希地址计算、字节比较与加密异或。",
      payload: `Cycle 1 [FETCH]  PC=0x4012A0 -> IR=0x01D8 (ADD RAX, RBX)\nCycle 2 [DECODE] Opcode=ADD, Src=RBX, Dst=RAX\nCycle 3 [EXEC]   ALU(0x002A + 0x0010) -> RAX=0x003A`,
      highlight: "每秒几十亿次节拍，全靠这一套机械而精密的三拍循环。"
    },
    {
      step: 8,
      dir: "DOWN",
      layerId: 3,
      title: "逻辑门阵列并行翻转运算",
      actor: "ALU 组合逻辑电路",
      summary: "CPU 里的一次 64-bit 加法或 SHA-256 加密，在门级电路里展开为数万个 XOR、AND、OR 逻辑门与超前进位链的瞬间电平传导。",
      payload: `Bit[0]: S0 = A0 XOR B0        | C1 = A0 AND B0\nBit[1]: S1 = A1 XOR B1 XOR C1 | C2 = MAJ(A1,B1,C1)\n... 64 bits settle in < 0.5 nanoseconds`,
      highlight: "所有复杂的智能与业务，最终都塌缩为布尔代数。"
    },
    {
      step: 9,
      dir: "DOWN",
      layerId: 2,
      title: "字符、JSON 与指令全部化作 01 比特流",
      actor: "二进制编码层",
      summary: "字母 'P' 是 01010000，数字 42 是 00101010，UTF-8 中文、指令码、TLS 密文在总线上全是一视同仁的 0 和 1 序列。",
      payload: `"P042" (UTF-8 / ASCII):\n'P' = 01010000  '0' = 00110000\n'4' = 00110100  '2' = 00110010`,
      highlight: "硬件不知道什么是「病例」，它只看到按时钟节拍流动的比特。"
    },
    {
      step: 10,
      dir: "UP",
      layerId: 1,
      title: "硅片上百亿晶体管开关 → 结果逐层回传",
      actor: "MOSFET 物理层 → 屏幕像素点亮",
      summary: "0.8V 栅极电压驱动纳米级硅沟道开合，完成计算并经光纤脉冲传回病例 JSON；再逆向穿越 1→10 层，AI 结合真实病例生成清晰回复，最终点亮你屏幕上的像素！",
      payload: `Gate = 0.85V (HIGH -> '1') | Channel = CONDUCTING\nGate = 0.05V (LOW  -> '0') | Channel = BLOCKED\n↳ Return Path: L01 → ... → L09(病例行) → L10(AI 回复呈现)`,
      highlight: "从沙子提纯的硅片到能协助医疗科研的 AI，10 层抽象环环相扣，没有任何一步是魔法。"
    }
  ]
};
