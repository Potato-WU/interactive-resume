/**
 * ============================================================================
 * 吴杰涛 WU JIETAO · 交互式个人简历与作品集配置
 * ============================================================================
 */

window.PROFILE_CONFIG = {
  // ================= 基础站点信息 =================
  site: {
    title: "吴杰涛 WU JIETAO · 交互式个人简历与作品集",
    description:
      "吴杰涛（Potato-WU）个人交互式简历与作品集：iCAN 全国总冠军、AI 黑客松全栈开发、Three.js / WebGL2 实时 3D 游戏、抖音 AI 兴趣卡与车端自动驾驶。",
    defaultTheme: "dark",
  },

  // ================= 顶部悬浮导航栏 =================
  nav: {
    monogram: "WT",
    name: "吴杰涛",
    enName: "WU JIETAO",
    secondaryAction: {
      label: "GitHub ↗",
      href: "https://github.com/Potato-WU",
    },
    primaryAction: {
      label: "▶ 游戏展厅直玩",
      href: "https://potato-wu.github.io/games/",
    },
  },

  // ================= 首屏 HERO 区域 =================
  hero: {
    statusPill: "深圳职业技术大学 · 智能网联汽车工程技术 · 2025 级本科 · Rank 4 / 66",
    name: "吴杰涛",
    enName: "WU JIETAO · POTATO-WU",
    role: "iCAN 全国总冠军 · AI 黑客松全栈创作者 · 3D 互动与车端智驾",
    bio: "兼具「**嵌入式 / 视觉算法 / ROS 2 整车移植**」硬核工科底盘与「**AI Agent 极速全栈交付**」实战能力。累计 Vibe Coding 实战超 **300 亿 token**，独立或主力完成获 **T-Rex 杯 MVP** 的《星跃远征》、获抖音「头号玩家」最佳创意与灵感奖提名的《拯救梵高单人版》、185 FPS《西行·迷踪》3D 追逃、285 单测全绿《智驾突围》、已上线抖音 AI 兴趣卡《万物拆解博物馆》、T-Rex 杯获奖 SLG《乱世问鼎》及无障碍 Web《续语传心》等作品。",

    dossier: [
      {
        label: "ACADEMIC & SCHOLARSHIP",
        value: "专业排名 4 / 66 · 汇川联合动力企业奖学金二等奖",
        highlight: true,
      },
      {
        label: "TOP HONORS",
        value: "iCAN 全国总冠军(国一) · 机器人国一 · 头号玩家提名 · T-Rex 杯 MVP",
        highlight: true,
      },
      {
        label: "FOCUS & STACK",
        value: "AI 黑客松 0→1 全栈 · Three.js / WebGL2\nROS 2 Foxy 整车移植 · 嵌入式视觉控制",
      },
      {
        type: "contact",
        label: "DIRECT CONTACT & 抖音主页（点击直达 / 复制）",
        items: [
          { label: "日常、技术 51829511577 ↗", href: "https://www.douyin.com/search/51829511577?type=user" },
          { label: "音乐MV 32881501835 ↗", href: "https://www.douyin.com/search/32881501835?type=user" },
          { label: "18316528239", value: "18316528239", toast: "已复制手机号/微信 18316528239" },
          { label: "1461157963@qq.com", value: "1461157963@qq.com", toast: "已复制邮箱 1461157963@qq.com" },
        ],
      },
    ],

    actions: [
      {
        label: "▶ 浏览旗舰游戏作品",
        href: "#flagship",
        style: "primary",
      },
      {
        label: "▶ 进入四大游戏展厅",
        href: "https://potato-wu.github.io/games/",
        style: "gold",
      },
      {
        label: "荣誉证书与技术栈 ↓",
        href: "#credentials",
        style: "subtle",
      },
    ],

    stage: {
      intervalMs: 5200,
      ctaLabel: "立即试玩 ↗",
      slides: [
        {
          tabTitle: "星跃远征",
          tabSub: "T-Rex 杯 MVP · 50 关",
          barLabel: "LIVE PREVIEW · T-REX 杯 MVP · 50 关动作肉鸽",
          title: "《星跃远征：天仪突围》v11",
          meta: "T-Rex 杯 MVP · 5 大地貌 · 10 位双阶段首领 · 0.16s 精准格挡",
          img: "./assets/games/starhop_cover.jpg",
          href: "https://potato-wu.github.io/games/starhop-expedition/",
        },
        {
          tabTitle: "拯救梵高",
          tabSub: "头号玩家提名 · 双版",
          barLabel: "LIVE PREVIEW · THREE.JS 双版上线",
          title: "《拯救梵高》单人版 & 双人版",
          meta: "抖音「头号玩家」最佳创意与灵感奖提名 · 四幕入画 + 同屏送风",
          img: "./assets/games/vg_cover.jpg",
          href: "https://potato-wu.github.io/games/vangogh-solo/",
        },
        {
          tabTitle: "西行·迷踪",
          tabSub: "185 FPS · 3D",
          barLabel: "LIVE PREVIEW · WEBGL2 185 FPS",
          title: "《西行·迷踪》V8.4.0",
          meta: "108K 面精雕骨骼 · 8 大 3D 玄法 · 零外链直玩",
          img: "./assets/games/xixing_cover.jpg",
          href: "https://potato-wu.github.io/games/xixing-mizong/",
        },
        {
          tabTitle: "智驾突围",
          tabSub: "285 单测全绿",
          barLabel: "LIVE PREVIEW · CYBERDRIVE SURVIVORS",
          title: "《智驾突围 · CyberDrive Survivors》",
          meta: "赛博智驾割草 Roguelite · 3 款原创战车 · 氮气冲刺与超频 EMP",
          img: "./assets/projects/cyberdrive.jpg",
          href: "https://potato-wu.github.io/Game_kaifa/",
        },
      ],
    },
  },

  // ================= 首屏下方 4 格核心数据带 =================
  statRibbon: [
    {
      num: "Rank 4 / 66",
      tone: "gold",
      label: "iCAN 国冠 × 双国一 × 汇川奖学金",
      sub: "iCAN 全国总冠军 · 机器人国一 · 汇川企业奖学金二等奖",
    },
    {
      num: "185 FPS",
      tone: "mint",
      label: "WebGL2 单页实测帧率",
      sub: "零外链纯离线运行 · 48 局 AI 对抗零报错",
    },
    {
      num: "300 亿+",
      tone: "gold",
      label: "Vibe Coding 多 Agent 实战",
      sub: "Claude Code / Codex / dsh + 自研 Skills 流水线",
    },
    {
      num: "16+ / 5",
      tone: "",
      label: "落地开源作品与视频 Skills",
      sub: "抖音上线兴趣卡 · 多款直玩游戏 · 双抖音视频号",
    },
  ],

  // ================= 01 核心旗舰作品模块 =================
  flagship: {
    enabled: true,
    navLabel: "旗舰作品",
    kicker: "01 · FEATURED WORKS",
    kickerTone: "",
    title: "三大核心旗舰游戏与全栈源码工程",
    desc: "点击缩略图切换实机画面，点击主图全屏放大，所有入口均可直接在浏览器试玩并查看模块化源码。",
    items: [
      {
        plateLabel: "PLATE 01",
        indexLabel: "FLAGSHIP 01 · T-REX 杯 MVP · ACTION ROGUELITE",
        badge: { text: "T-Rex 杯 MVP · 50 关", tone: "gold" },
        title: "《星跃远征：天仪突围》v11",
        subtitle: "T-Rex 杯 MVP · 五大地貌 · 十座王庭 · 50 关连续远征（24 JS 模块源码 + 无头回归）",
        reversed: false,
        featured: true,
        gallery: [
          {
            src: "./assets/games/starhop_cover.jpg",
            thumbLabel: "主封面",
            caption: "《星跃远征：天仪突围》v11 · T-Rex 杯 MVP · 五大地貌与十座王庭",
            capTag: "T-Rex 杯 MVP",
            capTagTone: "gold",
          },
          {
            src: "./assets/games/starhop_parry.jpg",
            thumbLabel: "0.16s 格挡",
            caption: "0.16s 精准格挡取消窗口与 144 帧逐帧战斗特效",
            capTag: "0.16s Parry",
            capTagTone: "mint",
          },
          {
            src: "./assets/games/starhop_boss.jpg",
            thumbLabel: "终局首领",
            caption: "第 50 关终局王庭首领 · 终蚀君王双阶段决战",
            capTag: "Phase 2 Boss",
            capTagTone: "gold",
          },
        ],
        specs: [
          { value: "T-Rex 杯 MVP", label: "50 关 / 10 双阶段首领", tone: "gold" },
          { value: "384 帧", label: "240 姿态 + 144 特效" },
          { value: "0.16s 格挡", label: "三武器连携取消", tone: "mint" },
        ],
        tags: ["01 沉钟修院", "02 赤炉铸城", "03 霜晶王庭", "04 瘟绿根窟", "05 星蚀圣域"],
        points: [
          "**三武器连携与资产管线**：星陨短刃 / 余烬法杖 / 星环飞轮连携；240 帧首领姿态 + 164 帧主角 + 144 帧特效全经脚本校验非空无重复，荣获 **T-Rex 杯 MVP**。",
          "**模块化源码与无头回归**：源码已整理为 `starhop-expedition/src/` 下 24 个清晰 JS 模块，通过 3 武器无头通关与 Playwright 端到端回归测试。",
        ],
        actions: [
          {
            label: "▶ 在线体验 50 关远征 ↗",
            href: "https://potato-wu.github.io/games/starhop-expedition/",
            style: "primary",
          },
          {
            label: "经典玄阙多人版 ↗",
            href: "https://le3334515-tech.github.io/starhop-expedition/classic/?v=5.2.22",
            style: "subtle",
          },
          {
            label: "浏览源码 src/ ↗",
            href: "https://github.com/Potato-WU/games/tree/main/starhop-expedition/src",
            style: "subtle",
          },
        ],
      },

      {
        plateLabel: "PLATE 02",
        indexLabel: "FLAGSHIP 02 · THREE.JS 3D 名画入画",
        badge: { text: "头号玩家提名 · 双版上线", tone: "gold" },
        title: "《拯救梵高》单人版 & 双人版",
        subtitle: "抖音 AI 创变者计划「头号玩家」最佳创意与灵感奖提名 · 字节级可复现构建",
        reversed: true,
        featured: true,
        gallery: [
          {
            src: "./assets/games/vg_cover.jpg",
            thumbLabel: "3D 画廊",
            caption: "3D 画廊序幕 · 捡起文森特写给提奥的未寄之信",
            capTag: "头号玩家提名",
            capTagTone: "gold",
          },
          {
            src: "./assets/games/vg_wheat.jpg",
            thumbLabel: "麦田与丝柏",
            caption: "第一幕《麦田与丝柏》· 乘风拾色与蓝铅笔画风",
            capTag: "ACT 01",
            capTagTone: "gold",
          },
          {
            src: "./assets/games/vg_river.jpg",
            thumbLabel: "罗讷河星夜",
            caption: "第二幕《罗讷河上的星夜》· 跃浪寻信与折纸船",
            capTag: "ACT 02",
            capTagTone: "mint",
          },
          {
            src: "./assets/games/vg_duo_photo.jpg",
            thumbLabel: "双人合影",
            caption: "双人同屏版 · 孩子与小邮差并肩跑麦田定格合影",
            capTag: "Co-op",
            capTagTone: "mint",
          },
        ],
        chapters: [
          {
            tab: "01 麦田",
            thumbIndex: 1,
            detail:
              "**第一幕 · 《麦田与丝柏》**：在发光麦浪中奔跑收集速写、借白色旋风起飞；跑完后拼回画片，亲手用**蓝铅笔在画中画风**，揭开信的第一条线索。",
          },
          {
            tab: "02 罗讷河",
            thumbIndex: 2,
            detail:
              "**第二幕 · 《罗讷河上的星夜》**：沿钴蓝河畔追逐发光信页、对准青色浪头跃起；拼回画作后**亲手折一只纸船**，在星影摇曳的水面启航。",
          },
          {
            tab: "03 卧室",
            thumbIndex: 0,
            detail:
              "**第三幕 · 《阿尔勒的卧室》**：踏入微缩放大般的经典卧室，收下草图、沿纸桥踩青色弹跳垫抵达终点；修好画作后**亲手把草帽放到藤椅上**。",
          },
          {
            tab: "04 星月夜",
            thumbIndex: 2,
            detail:
              "**第四幕 · 《星月夜》与终章《明天》**：按住上升、松开下降穿越金色星涡拾取画片，拼画后**翻到画背**揭开秘密；集齐 12 星解锁隐藏终章《明天》。",
          },
          {
            tab: "05 双人版",
            thumbIndex: 3,
            detail:
              "**双人同屏版（`ttf8708ecd66072bbb21`）**：孩子与小邮差一台手机左右分屏共闯麦田，互按**「送风」**帮落后伙伴加速，终点定格并肩时长与专属合影。",
          },
        ],
        specs: [
          { value: "4 幕 + 终章", label: "12 星解锁《明天》", tone: "gold" },
          { value: "7.33 / 6.75 MB", label: "0 外链纯离线单页" },
          { value: "字节级复现", label: "src/ 模块化构建校验", tone: "mint" },
        ],
        description:
          "合作打造的**《拯救梵高》单人/双人版**：横握手机步入四幅传世名画的 3D 流动世界，支持重力感应与触控滑翔及手绘修画；单人版获抖音「头号玩家」**最佳创意与灵感奖提名**，双版均已过审上线抖音互动空间。",
        points: [
          "**单人版（`tt48013ebcd6769bc121`）**：完整四幕 3D 跑酷滑翔、触控拼画修画与隐藏终章；已抽离 `src/` 11 个游戏模块与 SHA-256 字节级构建校验脚本。",
          "**双人版（`ttf8708ecd66072bbb21`）**：单机左右分屏同玩、互按「送风」加速与终点合影，支持切换「电脑同行」独自体验。",
        ],
        qrBar: {
          items: [
            {
              src: "./assets/games/qr_vg_solo.png",
              alt: "拯救梵高单人版抖音码",
              lightboxCaption: "抖音 App 扫码体验：《拯救梵高》单人版 (tt48013ebcd6769bc121)",
            },
            {
              src: "./assets/games/qr_vg_duo.png",
              alt: "拯救梵高双人版抖音码",
              lightboxCaption: "抖音 App 扫码体验：《拯救梵高》双人同屏版 (ttf8708ecd66072bbb21)",
            },
          ],
          title: "抖音 App 扫码真机体验（点击二维码可全屏放大）",
          subtitle: "左：单人四幕版 `tt48013ebcd6769bc121` ｜ 右：双人同屏版 `ttf8708ecd66072bbb21`",
        },
        actions: [
          {
            label: "▶ 在线直玩单人版 ↗",
            href: "https://potato-wu.github.io/games/vangogh-solo/",
            style: "gold",
          },
          {
            label: "▸ 在线直玩双人版 ↗",
            href: "https://potato-wu.github.io/games/vangogh-duo/",
            style: "primary",
          },
          {
            label: "浏览源码 src/ ↗",
            href: "https://github.com/Potato-WU/games/tree/main/vangogh-solo/src",
            style: "subtle",
          },
        ],
      },

      {
        plateLabel: "PLATE 03",
        indexLabel: "FLAGSHIP 03 · THREE.JS / WEBGL2",
        badge: { text: "185 FPS · 零报错", tone: "mint" },
        title: "《西行·迷踪》V8.4.0",
        subtitle: "东方水墨国风 3D 非对称追逃交互引擎（含模块化 src/ 与 33 项建模 Skills）",
        reversed: false,
        featured: false,
        gallery: [
          {
            src: "./assets/games/xixing_cover.jpg",
            thumbLabel: "主视觉",
            caption: "V8.4.0 桃溪白骨岭实机主视觉（点击全屏放大）",
            capTag: "WebGL2 · 185 FPS",
            capTagTone: "mint",
          },
          {
            src: "./assets/games/xixing_staff.jpg",
            thumbLabel: "水墨三段棍",
            caption: "骨骼实追 · 4× 圆弧细分单 Pass 水墨挥砍轨迹",
            capTag: "GLSL · VFX",
            capTagTone: "mint",
          },
          {
            src: "./assets/games/xixing_swap.jpg",
            thumbLabel: "夺铃反转",
            caption: "75ms 顿帧震屏 · 金铃夺响攻守反转高潮",
            capTag: "0 Errors",
            capTagTone: "gold",
          },
          {
            src: "./assets/games/xixing_bell.jpg",
            thumbLabel: "八大玄法",
            caption: "古铜浮雕 Fresnel 金钟罩与八大独立 3D 玄法拓扑",
            capTag: "8 3D Skills",
            capTagTone: "gold",
          },
        ],
        specs: [
          { value: "185 / 161.9", label: "桌面 / 触屏 FPS", tone: "mint" },
          { value: "108,810 面", label: "悟空精雕 · 29 骨骼" },
          { value: "33 项 Skills", label: "Blender→Three.js 开源", tone: "gold" },
        ],
        description:
          "取材自《三打白骨精》的**纯离线单页 3D 追逃作品**：60 秒“金铃夺响”瞬间攻守互换，全作零外部联网依赖，浏览器秒开直玩，完整覆盖键鼠与移动端横屏多指触控。",
        points: [
          "**图形渲染与音效**：9 角色 8 通道动态表情、26.6 万顶点桃溪白骨岭地标、深度写入 Fresnel 灵影残影及 33 条 32kHz 多层物理合成 WebAudio 音效。",
          "**源码整理与回归验收**：已将 UI 壳层与样式抽离为清晰模块化 `src/`，通过双铃规则、地形翻越与 48 局 AI 对抗回归，`gl.getError === 0`。",
        ],
        actions: [
          {
            label: "▶ 在线直玩（games 展厅）↗",
            href: "https://potato-wu.github.io/games/xixing-mizong/",
            style: "primary",
          },
          {
            label: "▸ 手机端直玩 ↗",
            href: "https://potato-wu.github.io/xixing-mizong-v830/mobile/",
            style: "subtle",
          },
          {
            label: "GitHub 源码与 33 Skills ↗",
            href: "https://github.com/Potato-WU/xixing-mizong-v830",
            style: "subtle",
          },
        ],
      },
    ],
  },

  // ================= 02 开源与抖音自动化内容矩阵 =================
  creatorMatrix: {
    enabled: true,
    navLabel: "开源与视频",
    kicker: "02 · OPEN SOURCE & VIDEO PIPELINES",
    kickerTone: "",
    title: "抖音双视频自动化流水线与 GitHub 开源矩阵",
    desc: "自研 5 套视频生成 Skills 驱动两个垂直抖音账号，并与 GitHub 全栈开源工程协同联动。",

    kpis: [
      { value: "2 个账号", label: "抖音垂直作品号", tone: "gold" },
      { value: "5 套 Skills", label: "视频与封面自动化管线", tone: "mint" },
      { value: "≈ 0 成本", label: "全程本地确定性渲染", tone: "" },
      { value: "16+ 项目", label: "GitHub 开源与上线作品", tone: "" },
      { value: "300 亿+", label: "Vibe Coding 实战 token", tone: "gold" },
    ],

    ratioBar: {
      label: "**双号内容结构**：**日常、技术（51829511577）**（Remotion + Three.js 科技/日常短片）× **音乐MV（32881501835）**（p5.brush + 离线 ASR 逐字踩拍）",
      badge: "5 SKILLS PIPELINE",
      segments: [
        { percent: 55, tone: "gold" },
        { percent: 45, tone: "mint" },
      ],
    },

    channels: [
      {
        tone: "gold",
        avatar: "音",
        name: "抖音双号 · AI 视频生成流水线",
        role: "日常、技术 51829511577 × 音乐MV 32881501835",
        copyBadge: {
          label: "复制 日常、技术 51829511577 ⎘",
          value: "51829511577",
          toast: "已复制日常、技术抖音号 51829511577",
        },
        stats: [
          { value: "51829511577", label: "日常、技术", highlight: true },
          { value: "32881501835", label: "音乐MV", highlight: true },
          { value: "5 套", label: "自研视频 Skills" },
          { value: "1080p", label: "本地确定性渲染" },
        ],
        highlights: [
          {
            title: "日常、技术 51829511577：《十高斯》《声光电转化》《黑色星期五》等（直达抖音主页 ↗）",
            href: "https://www.douyin.com/search/51829511577?type=user",
            metric: "ai-code-kit + 封面文案",
            percent: 100,
          },
          {
            title: "音乐MV 32881501835：《左转灯》《关键词》等（p5.brush 逐字踩拍 · 直达抖音主页 ↗）",
            href: "https://www.douyin.com/search/32881501835?type=user",
            metric: "music-mv-pipeline",
            percent: 88,
          },
          {
            title: "同源封面与四件套 QA（4:3 & 3:4 封面 + EndCard 同场景锁定检验）",
            metric: "verify_deliverables.py",
            percent: 82,
          },
          {
            title: "dsh 管线交接与帧级歌词可视化（16:9 高精度渲染工程）",
            metric: "dsh-mv-handoff",
            percent: 72,
          },
        ],
        footer: {
          linkLabel: "前往「日常、技术 51829511577」抖音主页 ↗",
          linkHref: "https://www.douyin.com/search/51829511577?type=user",
          note: "音乐MV 32881501835 · 单条成本 ≈ 0",
        },
      },
      {
        tone: "mint",
        avatar: "PW",
        name: "GitHub 开源工程 · @Potato-WU",
        sparkBadge: "持续更新",
        role: "智能驾驶 · 游戏全栈 · 抖音 AI 兴趣卡 · 无障碍 Web",
        copyBadge: {
          label: "@Potato-WU ⎘",
          value: "Potato-WU",
          toast: "已复制 GitHub 用户名 Potato-WU",
        },
        stats: [
          { value: "24 包", label: "ROS 2 整车移植", highlight: true },
          { value: "285/285", label: "游戏单测全绿", highlight: true },
          { value: "69 条", label: "SLG 幂等命令" },
          { value: "V1.0.2", label: "抖音兴趣卡上线" },
        ],
        highlights: [
          {
            title: "Potato-WU/games — 四大核心 Web 游戏展厅与模块化源码（含验证脚本）↗",
            href: "https://github.com/Potato-WU/games",
            metric: "verify-all PASS",
            percent: 100,
          },
          {
            title: "Potato-WU/ICAN — iCAN 全国总冠军 · 24 包 ROS 2 Foxy 整车移植 ↗",
            href: "https://github.com/Potato-WU/ICAN",
            metric: "723 文件审计",
            percent: 92,
          },
          {
            title: "Potato-WU/Loongson-SmartCar-2K0300 — 龙芯智能车国赛一等奖源码 ↗",
            href: "https://github.com/Potato-WU/Loongson-SmartCar-2K0300",
            metric: "OpenCV 4.10",
            percent: 88,
          },
          {
            title: "Potato-WU/Tiktok_hacker2 — 《万物拆解博物馆》抖音已过审上线兴趣卡 ↗",
            href: "https://github.com/Potato-WU/Tiktok_hacker2",
            metric: "V1.0.2 已上线",
            percent: 84,
          },
        ],
        footer: {
          linkLabel: "访问 GitHub 主页 @Potato-WU ↗",
          linkHref: "https://github.com/Potato-WU",
          note: "点击条目直达开源仓库",
        },
      },
    ],
  },

  // ================= 03 作品生态 Bento 画廊（带分类筛选） =================
  ecosystem: {
    enabled: true,
    navLabel: "全栈生态",
    kicker: "03 · GAMES, DOUYIN OPENCARD, AI & ROBOTICS",
    kickerTone: "mint",
    title: "H5 互动游戏 · 抖音兴趣卡 · AI 无障碍与车端智能驾驶",
    desc: "支持按领域瞬时筛选，覆盖在线可玩 Web 游戏、已上线抖音兴趣卡、纯代码视频封面与车端竞赛工程。",
    countLabelPrefix: "显示",
    countLabelSuffix: "项落地作品",

    filters: [
      { key: "all", label: "全部作品" },
      { key: "game", label: "Web 游戏" },
      { key: "ai", label: "AI 全栈与兴趣卡" },
      { key: "video", label: "双视频流水线" },
      { key: "robotics", label: "车端与机器人" },
    ],

    groups: [
      {
        columns: 2,
        equalTopHeight: true,
        items: [
          {
            categories: ["game"],
            img: "./assets/games/iron_cover.jpg",
            imgAlt: "非遗打铁花·星河夜场",
            imgPill: "CANVAS PHYSICS + QR",
            href: "https://potato-wu.github.io/iron-flower-night/",
            miniQr: {
              src: "./assets/games/qr_iron.png",
              alt: "抖音扫码玩非遗打铁花",
              lightboxCaption: "抖音 App 扫码直玩：《非遗打铁花 · 星河夜场》",
              caption: "抖音扫码\n真机直玩",
            },
            tag: "CANVAS 2D 热力学物理引擎 · 零依赖单页",
            title: "《非遗打铁花 · 星河夜场》｜国家级非遗物理光影",
            desc: "以 1600°C 非遗打铁花为原型，自研热力学粒子色温衰减引擎（14 点星瀑拖尾 + 38% 二次氧化迸裂 + 15 层镜湖波光），支持 5 种矿石焰色、0.25× 慢镜与 30s 传承试炼。",
            footerLinks: [
              { label: "▶ 在线直玩 ↗", href: "https://potato-wu.github.io/iron-flower-night/" },
              { label: "GitHub 源码 ↗", href: "https://github.com/Potato-WU/iron-flower-night" },
            ],
          },
          {
            categories: ["ai"],
            img: "./assets/projects/disassemble.jpg",
            imgAlt: "万物拆解博物馆抖音 AI 兴趣卡",
            imgPill: "抖音 V1.0.2 已上线",
            href: "https://github.com/Potato-WU/Tiktok_hacker2",
            tag: "OPENCARD + TARO 4 / REACT + NESTJS",
            title: "《万物拆解博物馆》｜抖音信息流已过审上线 AI 兴趣卡",
            desc: "已上线抖音推荐流/侧边栏/搜索：实现 4 件馆藏 × 19 枚透明分件 0–100% 物理爆炸视图、L1–L5 X-Ray 透视、科普/荒诞双视角与 AI 五层拆解实验室，通过 `pnpm verify`。",
            footerLinks: [
              { label: "▶ 开源仓库 Tiktok_hacker2 ↗", href: "https://github.com/Potato-WU/Tiktok_hacker2" },
              { label: "姐妹篇《表情包工厂》↗", href: "https://github.com/Potato-WU/Tiktok_hacker", accent: "gold" },
            ],
          },
        ],
      },
      {
        columns: 3,
        items: [
          {
            categories: ["game"],
            img: "./assets/games/serpent_cover.jpg",
            imgAlt: "极性贪吃蛇",
            imgPill: "SINGLE-FILE H5",
            href: "https://potato-wu.github.io/polarity-serpent/",
            tag: "双极吸弹 × 多边形闭环磁爆",
            title: "《极性贪吃蛇 · 磁暴弹幕》",
            desc: "贪吃蛇 × 斑鸠红蓝双极吸弹 × 射线法闭环磁爆 × 肉鸽三选一与时空引力网格，单文件零依赖爽玩。",
            footerLinks: [
              { label: "▶ 在线直玩 ↗", href: "https://potato-wu.github.io/polarity-serpent/" },
              { label: "源码 ↗", href: "https://github.com/Potato-WU/polarity-serpent" },
            ],
          },
          {
            categories: ["game", "ai"],
            img: "./assets/games/audit_cover.jpg",
            imgAlt: "AI 过审大作战",
            imgPill: "60S ARCADE",
            href: "https://potato-wu.github.io/ai-audit-rush/",
            tag: "AI 幻觉审单 × 突发危机",
            title: "《AI 过审大作战》",
            desc: "60 秒滑卡拍章拦截 `rm -rf` 删库与七指猫等 18 类 AI 幻觉工单，穿插 512K 上下文爆窗 `/compact` 危机。",
            footerLinks: [
              { label: "▶ 在线直玩 ↗", href: "https://potato-wu.github.io/ai-audit-rush/" },
              { label: "源码 ↗", href: "https://github.com/Potato-WU/ai-audit-rush" },
            ],
          },
          {
            categories: ["game"],
            img: "./assets/projects/slg_cover.jpg",
            imgAlt: "乱世问鼎 SLG",
            imgPill: "T-REX 杯三等奖",
            href: "https://github.com/Potato-WU/UGC_GAME",
            tag: "零依赖 NODE.JS 权威状态机",
            title: "《乱世问鼎》古风 SLG",
            desc: "2 人团队负责后端状态机与规则引擎：4 契约 / 69 幂等命令 / 30 方 AI 自治，19/19 规则与 69/69 命令全绿。",
            footerLinks: [
              { label: "▶ 开源仓库 UGC_GAME ↗", href: "https://github.com/Potato-WU/UGC_GAME" },
            ],
          },
        ],
      },
      {
        columns: 3,
        items: [
          {
            categories: ["game"],
            img: "./assets/projects/cyberdrive.jpg",
            imgAlt: "智驾突围",
            imgPill: "285 单测全绿",
            href: "https://potato-wu.github.io/Game_kaifa/",
            tag: "HTML5 CANVAS · ES2022",
            title: "《智驾突围 · CyberDrive》",
            desc: "赛博智驾割草 Roguelite：原创 3 款战车、激光轨炮、氮气冲刺无敌帧与 EMP 超频过载，285/285 Node 单测全绿。",
            footerLinks: [
              { label: "▶ 在线试玩 ↗", href: "https://potato-wu.github.io/Game_kaifa/" },
              { label: "源码 ↗", href: "https://github.com/Potato-WU/Game_kaifa" },
            ],
          },
          {
            categories: ["game"],
            img: "./assets/projects/sky_shatter.jpg",
            imgAlt: "苍穹碎章",
            imgPill: "UGC 关卡编辑器",
            href: "https://github.com/Potato-WU/sky-shatter",
            tag: "横版动作 × HM1 分享码",
            title: "《苍穹碎章 · 藤壳庭园》",
            desc: "二段跳/蹬墙/下劈 Pogo/Boss 战/6 群系地图 + 内置「碎章工坊」UGC 关卡编辑器与零依赖单文件 HTML 打包脚本。",
            footerLinks: [
              { label: "▶ 源码与打包脚本 ↗", href: "https://github.com/Potato-WU/sky-shatter" },
            ],
          },
          {
            categories: ["ai"],
            img: "./assets/projects/xuyu.jpg",
            imgAlt: "续语传心无障碍 AI Web",
            imgPill: "AI ACCESSIBILITY",
            imgPosition: "center top",
            href: "https://xuyu-voice-ss4l4jfsras.qoder.zone/",
            tag: "NEXT.JS 16 · REACT 19",
            title: "《续语传心 · Xuyu》无障碍语音 Web",
            desc: "零后端本地隐私应用：实现写—说—改解耦、中文分词修订 Diff 高亮、Web Speech 自动回退与 Playwright 自动化回归。",
            footerLinks: [
              { label: "▶ 在线体验 ↗", href: "https://xuyu-voice-ss4l4jfsras.qoder.zone/" },
              { label: "源码 ↗", href: "https://github.com/Potato-WU/Qoder_hacker" },
            ],
          },
        ],
      },
      {
        columns: 2,
        items: [
          {
            categories: ["video"],
            img: "./assets/projects/codevideo_hero.jpg",
            imgAlt: "日常、技术 51829511577 封面",
            imgPill: "日常、技术 51829511577",
            href: "https://www.douyin.com/search/51829511577?type=user",
            tag: "REMOTION + THREE.JS · AI-CODE-KIT",
            title: "日常、技术 51829511577（纯代码视频流水线）",
            desc: "沉淀 `ai-code-kit` 与 `ai-code-cover-wenan`：产出《十高斯》《声光电转化》《黑色星期五》《四渡赤水》等 96–112s 纯代码视频及 4:3/3:4 同源封面与文案，单条边际成本 ≈ 0。",
            footerLinks: [
              { label: "▶ 跳转抖音主页 51829511577 ↗", href: "https://www.douyin.com/search/51829511577?type=user", accent: "gold" },
            ],
            footerNote: "Remotion + Three.js",
          },
          {
            categories: ["video"],
            img: "./assets/projects/mv_hero.jpg",
            imgAlt: "音乐MV 32881501835 封面",
            imgPill: "音乐MV 32881501835",
            href: "https://www.douyin.com/search/32881501835?type=user",
            tag: "P5.BRUSH + 离线 ASR · MUSIC-MV-PIPELINE",
            title: "音乐MV 32881501835（手绘音乐 MV 流水线）",
            desc: "沉淀 `music-mv-pipeline` 与 `ai-mv-cover-wenan`：单首 MP3 逐字踩拍对齐出《左转灯》《关键词》等 1080p24fps 手绘 MV，强制校验 EndCard 与封面同场景四件套交付。",
            footerLinks: [
              { label: "▶ 跳转抖音主页 32881501835 ↗", href: "https://www.douyin.com/search/32881501835?type=user", accent: "gold" },
            ],
            footerNote: "p5.brush + Remotion",
          },
        ],
      },
      {
        columns: 3,
        items: [
          {
            categories: ["robotics"],
            img: "./assets/projects/ros_car.jpg",
            imgAlt: "ROS 智能车 iCAN 国冠",
            imgPill: "iCAN 全国总冠军",
            href: "https://github.com/Potato-WU/ICAN",
            tag: "PYTORCH DAVE-2 · ROS 2 FOXY",
            title: "ROS 智能车模仿学习与 ROS 2 整车移植",
            desc: "PyTorch 改进 DAVE-2 导出 TorchScript 车端部署；主导 ROS 1→ROS 2 Foxy 24 包整车移植（723 文件审计）与 `simple_serial.hpp` 底盘协议。",
            footerLinks: [
              { label: "▶ Potato-WU/ICAN ↗", href: "https://github.com/Potato-WU/ICAN" },
            ],
          },
          {
            categories: ["robotics"],
            img: "./assets/projects/loongson_car.jpg",
            imgAlt: "龙芯智能车国赛一等奖",
            imgPill: "国家级一等奖",
            href: "https://github.com/Potato-WU/Loongson-SmartCar-2K0300",
            tag: "LOONGARCH64 · C++17 / OPENCV 4.10",
            title: "龙芯 2K0300 视觉巡线自动驾驶",
            desc: "独立搭建去畸变→双/单边补线→动态 PID 车载系统，修复 GPIO73 唯一所有权，构建单文件 ELF64 交叉编译链与板端自检工具。",
            footerLinks: [
              { label: "▶ Loongson-SmartCar-2K0300 ↗", href: "https://github.com/Potato-WU/Loongson-SmartCar-2K0300" },
            ],
          },
          {
            categories: ["robotics"],
            img: "./assets/projects/exoskeleton.jpg",
            imgAlt: "外骨骼康复机器人",
            imgPill: "挑战杯省级铜奖",
            tag: "动力学建模 · 镜像柔顺控制",
            title: "「智愈方舟」外骨骼康复机器人",
            desc: "完成上肢外骨骼机构建模与有限元静力学校核，由耦合动力学关节力矩反推驱动选型，实现健侧带动患侧的镜像位置闭环与阻抗控制。",
            footerLabel: "挑战杯省铜",
            footerLabelAccent: "gold",
            footerNote: "STM32 + CAD/FEA",
          },
        ],
      },
    ],
  },

  // ================= 04 学术背景、交付方法与技术栈 =================
  credentials: {
    enabled: true,
    navLabel: "荣誉与技术栈",
    kicker: "04 · BACKGROUND & ENGINEERING",
    kickerTone: "",
    title: "教育背景 · 交付方法与核心荣誉证书",
    desc: "点击任意荣誉条目可查看详情与高清证书原图（支持键盘 ← / → 切换）。",

    methodology: [
      {
        step: "STEP 01 · CONTRACT & SPEC",
        title: "契约边界与架构规格先行",
        desc: "无论车端串口协议、SLG 状态机还是多智能体 Skills，编码前先定接口契约与校验指标，避免联调返工。",
      },
      {
        step: "STEP 02 · MULTI-AGENT VIBE CODING",
        title: "多 Agent 协同极速全栈交付",
        desc: "统筹 Claude Code / Codex / dsh 与自研 Skills 并行推进前后端、3D 渲染与音画包装，适配 24–72h 黑客松节奏。",
      },
      {
        step: "STEP 03 · AUTOMATED QA",
        title: "单测回归与实机零报错验收",
        desc: "坚持 Node 规则单测（285/285）、Playwright 无头通关回归与 `pnpm verify` 自动校验，确保交付即上线可用。",
      },
    ],

    education: {
      panelTitle: "教育背景与核心荣誉",
      period: "2025.09 – PRESENT",
      institution: "深圳职业技术大学 · 智能网联汽车工程技术（2025 级全日制本科）",
      majorFocus: "专业排名：Rank 4 / 66 ｜ 职务：团委主席团副书记 ｜ 主攻：AI 黑客松全栈 · 实时 3D 交互 · 车端智驾",
      certGalleryBtnTemplate: "查看 {count} 份高清证书 ↗",
    },

    honors: [
      {
        id: "ican-champion",
        listTitle: "iCAN 创新创业竞赛 · 智能驾驶赛道",
        listBadge: "全国总冠军（国一）/ 省一",
        listBadgeTone: "gold",
        modalLevel: "全国总冠军 · 国家级一等奖",
        modalBadgeTone: "gold",
        modalTitle: "iCAN 创新创业竞赛 · 智能驾驶赛道全国总冠军",
        certImg: "",
        desc: "主导 ROS 1 Noetic → ROS 2 Foxy 24 包整车移植与 PyTorch 改进 DAVE-2 端到端模仿学习车端部署，斩获智能驾驶赛道全国总冠军（国家级一等奖）及省级一等奖。",
        details: [
          ["赛事赛道", "iCAN 创新创业竞赛 · 智能驾驶赛道"],
          ["获奖等级", "全国总冠军（国家级一等奖）/ 省级一等奖"],
          ["核心贡献", "ROS 2 Foxy 24 包移植 · 端到端模仿学习"],
          ["开源仓库", "github.com/Potato-WU/ICAN"],
        ],
      },
      {
        id: "crai-nat1",
        listTitle: "中国机器人及人工智能大赛 · 智能驾驶赛道",
        listBadge: "国家级一等奖",
        listBadgeTone: "gold",
        modalLevel: "国家级一等奖",
        modalBadgeTone: "gold",
        modalTitle: "中国机器人及人工智能大赛 · 智能驾驶赛道国赛一等奖",
        certImg: "./assets/certs/cert_crai_nat1.jpg",
        certThumbTitle: "中国机器人大赛",
        certThumbSub: "国家级一等奖 · 龙芯 2K0300",
        desc: "基于龙芯 2K0300（LoongArch64）独立搭建 C++17 / OpenCV 4.10 视觉巡线与元素识别状态机系统，构建单文件 ELF64 交叉编译链与板端自检工具，荣获全国总决赛一等奖。",
        details: [
          ["赛事名称", "中国机器人及人工智能大赛"],
          ["获奖等级", "国家级一等奖（附省级一等奖）"],
          ["平台架构", "龙芯 2K0300 · LoongArch64 · C++17"],
          ["开源仓库", "github.com/Potato-WU/Loongson-SmartCar-2K0300"],
        ],
      },
      {
        id: "crai-prov1",
        listTitle: "中国机器人及人工智能大赛 · 省级选拔赛",
        listBadge: "省级一等奖",
        listBadgeTone: "mint",
        modalLevel: "省级一等奖",
        modalBadgeTone: "mint",
        modalTitle: "中国机器人及人工智能大赛 · 省级一等奖",
        certImg: "./assets/certs/cert_crai_prov1.jpg",
        certThumbTitle: "机器人大赛省赛",
        certThumbSub: "省级一等奖",
        desc: "在广东省级选拔赛中凭借稳定的双线/单边补线视觉巡线算法与动态 PID 控制表现荣获一等奖并晋级国赛。",
        details: [
          ["获奖者", "深圳职业技术大学 · 吴杰涛"],
          ["奖项等级", "省级一等奖"],
        ],
      },
      {
        id: "douyin-top-player",
        listTitle: "抖音 AI 创变者计划「头号玩家」（《拯救梵高单人版》）",
        listBadge: "最佳创意与灵感奖提名",
        listBadgeTone: "gold",
        modalLevel: "最佳创意与灵感奖提名",
        modalBadgeTone: "gold",
        modalTitle: "抖音 AI 创变者计划「头号玩家」最佳创意与灵感奖提名",
        certImg: "",
        desc: "与队友合作打造的原生 Three.js 3D 四幕名画入画轻交互作品《拯救梵高单人版》（李青杉、吴杰涛），正式上线抖音互动空间并入围「最佳创意与灵感奖」提名。",
        details: [
          ["获奖项目", "《拯救梵高单人版》（李青杉、吴杰涛）"],
          ["荣誉称号", "最佳创意与灵感奖提名"],
          ["线上体验", "potato-wu.github.io/games/vangogh-solo/"],
        ],
      },
      {
        id: "inovance",
        listTitle: "汇川联合动力奖学金（企业奖学金）",
        listBadge: "企业奖学金二等奖",
        listBadgeTone: "gold",
        modalLevel: "企业奖学金二等奖",
        modalBadgeTone: "gold",
        modalTitle: "汇川联合动力企业奖学金 · 二等奖",
        certImg: "",
        desc: "面向智能网联与新能源动力领域优秀学生的企业专项奖学金，凭借专业排名 4/66 及国家级智能驾驶竞赛成果荣获企业奖学金二等奖。",
        details: [
          ["奖学金名称", "汇川联合动力奖学金（企业奖学金）"],
          ["获奖等级", "二等奖"],
          ["学业排名", "专业排名 4 / 66"],
        ],
      },
      {
        id: "trex-mvp",
        listTitle: "第一届 T-Rex 杯校园游戏创新大赛（《星跃远征》）",
        listBadge: "T-Rex 杯 MVP",
        listBadgeTone: "gold",
        modalLevel: "全场 MVP 大奖",
        modalBadgeTone: "gold",
        modalTitle: "第一届 T-Rex 杯校园游戏创新大赛 · 《星跃远征》MVP",
        certImg: "",
        desc: "以 50 关横版动作肉鸽《星跃远征：天仪突围》参评第一届 T-Rex 杯校园游戏创新大赛，凭借五大地貌、十位双阶段首领、0.16s 精准格挡机制与 24 模块化源码加无头通关回归验证斩获全场 MVP。",
        details: [
          ["获奖作品", "《星跃远征：天仪突围》v11"],
          ["荣誉等级", "第一届 T-Rex 杯 MVP"],
          ["在线试玩", "potato-wu.github.io/games/starhop-expedition/"],
          ["开源源码", "github.com/Potato-WU/games/tree/main/starhop-expedition"],
        ],
      },
      {
        id: "trex",
        listTitle: "第一届 T-Rex 杯校园游戏创新大赛（《穿越汉末乱世问鼎》）",
        listBadge: "休闲之星奖三等奖",
        listBadgeTone: "mint",
        modalLevel: "休闲之星奖三等奖",
        modalBadgeTone: "mint",
        modalTitle: "第一届 T-Rex 杯校园游戏创新大赛 · 休闲之星奖三等奖",
        certImg: "./assets/certs/cert_trex_game.jpg",
        certThumbTitle: "T-Rex 杯游戏大赛",
        certThumbSub: "《穿越汉末乱世问鼎》· 三等奖",
        desc: "两人团队作品《穿越汉末乱世问鼎》（古风 SLG），独立负责零依赖 Node.js 权威状态机后端与 69 条幂等指令集设计，全部规则单测通过并荣获休闲之星奖三等奖。",
        details: [
          ["获奖作品", "《穿越汉末乱世问鼎》（UGC_GAME）"],
          ["获奖者", "刘作轩、吴杰涛"],
          ["奖项等级", "休闲之星奖三等奖"],
          ["发证单位", "深圳职业技术大学人工智能学院 · 2026 年 12 月"],
          ["开源仓库", "github.com/Potato-WU/UGC_GAME"],
        ],
      },
      {
        id: "shuwei",
        listTitle: "“数维杯”大学生数学建模挑战赛",
        listBadge: "国家级三等奖",
        listBadgeTone: "mint",
        modalLevel: "国家级三等奖",
        modalBadgeTone: "mint",
        modalTitle: "“数维杯”大学生数学建模挑战赛 · 国家级三等奖",
        certImg: "./assets/certs/cert_shuwei_nat3.jpg",
        certThumbTitle: "数维杯数模",
        certThumbSub: "国家级三等奖",
        desc: "在限时数学建模竞赛中负责算法建模、Python 数值求解与可视化结果分析，斩获国家级三等奖。",
        details: [
          ["赛事级别", "全国性数学建模挑战赛"],
          ["奖项等级", "国家级三等奖"],
        ],
      },
      {
        id: "gaojiaoshe",
        listTitle: "2026 年广东省/全国大学生数学建模竞赛（高教社杯）",
        listBadge: "省级三等奖",
        listBadgeTone: "mint",
        modalLevel: "省级三等奖",
        modalBadgeTone: "mint",
        modalTitle: "2026 年全国大学生数学建模竞赛广东赛区 · 省级三等奖",
        certImg: "./assets/certs/cert_gaojiaoshe_prov3.jpg",
        certThumbTitle: "高教社杯数模",
        certThumbSub: "省级三等奖 · 2604015416",
        desc: "72 小时高强度限时建模与算法编程求解，以《A题 药材的烘干问题》完成热力学干燥多目标优化模型建立与论文撰写，荣获广东赛区三等奖。",
        details: [
          ["作品名称", "A题 药材的烘干问题"],
          ["获奖者", "李逸枫、吴杰涛、陈俊桦"],
          ["指导教师", "李博文"],
          ["证书编号", "2604015416"],
          ["发证单位", "广东省教育厅 · 2026 年 12 月"],
        ],
      },
      {
        id: "tiaozhanbei",
        listTitle: "“挑战杯”大学生创业计划竞赛",
        listBadge: "省级铜奖",
        listBadgeTone: "",
        modalLevel: "省级铜奖",
        modalBadgeTone: "mint",
        modalTitle: "“挑战杯”大学生创业计划竞赛 · 省级铜奖",
        certImg: "./assets/certs/cert_tiaozhanbei.jpg",
        certThumbTitle: "挑战杯竞赛",
        certThumbSub: "省级铜奖 · 外骨骼机器人",
        desc: "以「智愈方舟」上肢镜像外骨骼康复机器人参赛，负责结构有限元分析、耦合动力学建模与柔顺控制实现。",
        details: [
          ["参赛项目", "智愈方舟 · 外骨骼康复机器人"],
          ["奖项等级", "省级铜奖"],
        ],
      },
      {
        id: "scholarship2",
        listTitle: "校级二等奖学金",
        listBadge: "校级二等奖",
        listBadgeTone: "",
        modalLevel: "校级二等奖学金",
        modalBadgeTone: "gold",
        modalTitle: "深圳职业技术大学 · 校级二等奖学金",
        certImg: "./assets/certs/cert_scholarship2.jpg",
        certThumbTitle: "校级二等奖学金",
        certThumbSub: "学业综合荣誉",
        desc: "凭借扎实的专业排名（Rank 4/66）与多项竞赛成果荣获校级二等奖学金。",
        details: [
          ["奖学金", "校级二等奖学金 · 汇川联合动力二等奖"],
          ["专业排名", "Rank 4 / 66"],
        ],
      },
      {
        id: "tuanwei",
        listTitle: "深圳职业技术大学汽车与交通学院 · 团委副书记",
        listBadge: "学院聘书",
        listBadgeTone: "",
        modalLevel: "特聘任职 · 团委副书记",
        modalBadgeTone: "gold",
        modalTitle: "深圳职业技术大学汽车与交通学院团委副书记聘书",
        certImg: "./assets/certs/cert_tuanwei_appoint.jpg",
        certThumbTitle: "团委副书记聘书",
        certThumbSub: "汽车与交通学院 · 2026.06",
        desc: "特聘担任深圳职业技术大学汽车与交通学院团委副书记，兼获团务知识竞赛一等奖、优秀共青团员、三好学生及社会实践先进个人/团队。",
        details: [
          ["聘任单位", "深圳职业技术大学 · 汽车与交通学院"],
          ["聘任职务", "汽车与交通学院团委副书记"],
          ["颁发时间", "2026 年 6 月"],
        ],
      },
    ],

    techStack: {
      panelTitle: "8 维全栈与车端工程技术栈",
      subtitle: "END-TO-END PIPELINE",
      rows: [
        { tag: "AI", tone: "gold", items: "Claude Code · Codex · dsh · 自研 5+ 视频/建模 Skills" },
        { tag: "3D", tone: "gold", items: "Three.js · WebGL2 · Blender · Remotion · p5.brush" },
        { tag: "GAME", tone: "mint", items: "HTML5 Canvas · PixiJS 7 · 权威状态机 · UGC 编辑器" },
        { tag: "FE", tone: "", items: "Next.js 16 · React 19 · Taro 4 · TypeScript · OpenCard" },
        { tag: "BE", tone: "", items: "Node.js · NestJS · WebSocket · MySQL" },
        { tag: "QA", tone: "mint", items: "Playwright 无头回归 · Node 规则单测 · 内容安全校验" },
        { tag: "SYS", tone: "", items: "C / C++17（LoongArch 交叉编译）· Python（PyTorch·OpenCV）" },
        { tag: "MCU", tone: "", items: "ROS / ROS 2 Foxy（rclcpp·colcon）· STM32 · CAD/FEA" },
      ],
    },
  },

  // ================= 底部联系栏 =================
  footer: {
    name: "吴杰涛 · WU JIETAO",
    tagline: "iCAN 全国总冠军 · AI 黑客松全栈 · 3D 交互与车端智驾",
    items: [
      { type: "link", label: "抖音 · 日常、技术 51829511577 ↗", href: "https://www.douyin.com/search/51829511577?type=user" },
      { type: "link", label: "抖音 · 音乐MV 32881501835 ↗", href: "https://www.douyin.com/search/32881501835?type=user" },
      { type: "copy", label: "TEL/WX 18316528239 ⎘", value: "18316528239", toast: "已复制手机号/微信 18316528239" },
      { type: "copy", label: "1461157963@qq.com ⎘", value: "1461157963@qq.com", toast: "已复制邮箱 1461157963@qq.com" },
      { type: "link", label: "GitHub @Potato-WU ↗", href: "https://github.com/Potato-WU" },
      { type: "link", label: "游戏展厅 ↗", href: "https://potato-wu.github.io/games/" },
    ],
  },
};
