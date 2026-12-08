/* =========================================================
   HK 使用说明书 — 内容数据层
   ---------------------------------------------------------
   整站文案 / 项目 / 条目全部集中在这个文件里。
   要改内容，只改这个文件，不用动 HTML 和 CSS。
   ========================================================= */

const AppData = {
  /* ---------- 左上角标识 ---------- */
  brand: {
    mark: "HK",
    name: "惠可",
    sub: "HRBP ✖ AI",
  },

  /* ---------- 基本信息 ---------- */
  user: {
    name: "惠可",
    latin: "HK",
    role: "业务伙伴｜项目管理｜组织发展",
    company: "", // 待填：公司名（可留空，站点会隐藏）
    department: "技术中心",
    email: "cocohk0203@163.com",
    wechat: "", // 待填：微信号 / 或删除
    phone: "",
    location: "成都",
    positioning:
      "从业务入，AI 为工具，人力资源专业出。",
    lede:
      "8 年+ 人力资源经验，5 年半在互联网与电商赛道。陪过 60 人长到 230 人的成长型组织，两年从 0 搭起 70 人+ 多地团队，也陪业务从百万做到 5 亿。",
    status: "期望机会：成都/杭州",
  },

  /* ---------- 首屏 ---------- */
  hero: {
    eyebrow: "BUSINESS PARTNER ｜ PROJECT MANAGEMENT ｜ ORGANIZATION DEVELOPMENT",
    subline: "惠可 · 业务伙伴｜项目管理｜组织发展",
    title: ["从业务入，", "AI 为工具，", "人力资源专业出。"],
    sideNote:
      "以业务伙伴视角，串联起 HR 在团队和组织中发挥的效用。",
    actions: [
      { label: "我的简历", href: "#resume", style: "solid" },
      { label: "生活方式", href: "#interests", style: "outline" },
    ],
  },

  /* ---------- 章节导航 ---------- */
  chapters: [
    { id: "about", index: "01", label: "关于我" },
    { id: "capability", index: "02", label: "AI 产品" },
    { id: "thinking", index: "03", label: "我的思考" },
    { id: "interests", index: "04", label: "工作之外" },
    { id: "resume", index: "05", label: "履历" },
    { id: "contact", index: "06", label: "联系" },
  ],

  /* ---------- 03 我的思考 · 认知地图 ---------- */
  thinking: {
    eyebrow: "REFLECTION · HOW I THINK",
    heading: "我的思考。",
    lede: "「做了什么」决定能不能交付，「怎么想」决定能走多远。",
    premise: "HRBP 的价值，不在于把 HR 动作做得多标准，而在于把业务问题翻译成组织问题，再把它沉淀成不依赖某个人的机制。",
    mapLabel: "COGNITIVE MAP · 04 NODES",
    nodes: [
      {
        index: "01",
        title: "从「接需求」到「定义问题」",
        think: "业务说「要招人」，真正的问题常常不是缺人，而是目标没对齐、分工有断点，或流程本身在返工。",
        extend: "先诊断再给方案。把「要什么」拆成「为什么 / 到什么程度 / 谁负责 / 怎么算成了」；有时正确的交付，是先别招。",
        anchor: "所以我的项目都从一张流程图或字段表开始，而不是直接开工。",
      },
      {
        index: "02",
        title: "从「做交付」到「建机制」",
        think: "一次性交付只解决一次；能复用、能移交、能自己跑起来的，才叫机制。",
        extend: "判断标准我会问自己一句——「我不在，它还跑得动吗？」于是把重复动作沉淀成模板、字段、关联表和触发规则。",
        anchor: "招聘 SOP、多维表格四表关联、字段级判定，都是这个标准的产物。",
      },
      {
        index: "03",
        title: "从「HR 视角」到「业务视角」",
        think: "到岗率、培训完成率是 HR 的指标，不是业务的指标。业务看的是营收、人效和交付周期。",
        extend: "用组织能力的三层去看：会不会、愿不愿、组织允不允许。先判断业务卡在哪一层，再决定动哪一个杠杆；业务阶段换了，能力也要跟着换挡。",
        anchor: "陪业务从 6 人到 70 人、百万到 5 亿，最大的变化不是招得更快，而是每个阶段要补的能力不一样。",
      },
      {
        index: "04",
        title: "从「用工具」到「有边界」",
        think: "工具能让流程更快，但判断和责任的归属不能一起外包。",
        extend: "我更在意「可追溯」而不是「更聪明」：哪一步是机器判的、哪一步由人确认、出了错能不能倒查。还有一条——工具不该打扰真人。",
        anchor: "所以演示版默认关掉自动推送，不是做不到，是留给使用者的分寸。",
      },
    ],
  },

  /* ---------- 01 关于我 · 两条线 ---------- */
  about: {
    heading: "看看我能做什么。",
    paths: [
      {
        index: "01",
        kicker: "PRIMARY · HR CAREER",
        tone: "dark",
        title: ["工作与成长"],
        lines: [
          "8 年+ 人力资源经验，从千人集团中心 HR 转型互联网创业团队 HRBP，产品从 1 到 10，规模从 60 人 → 230 人成长；",
          "事业部 HR 一号位，国内&出海电商业务盘，2 年时间从 6 人 → 70 人，营收从百万到 5 亿。",
        ],
        desc: "8 年+ 人力资源经验，从千人集团中心 HR 转型互联网创业团队 HRBP，产品从 1 到 10，规模从 60 人 → 230 人成长；事业部 HR 一号位，国内&出海电商业务盘，2 年时间从 6 人 → 70 人，营收从百万到 5 亿。",
        tags: [
          { label: "我的履历", href: "#resume" },
          { label: "学历与证书", href: "#resume" },
          { label: "AI 提效实践", href: "#capability" },
        ],
        link: { label: "查看完整履历", href: "#resume" },
      },
      {
        index: "02",
        kicker: "SUPPORTING · LIFE",
        tone: "light",
        title: ["生活与创作"],
        desc: "有意思，有意义。爱好和创作，成为更立体的自己。",
        tags: [
          { label: "弹琴", href: "#interests" },
          { label: "健身", href: "#interests" },
          { label: "语言", href: "#interests" },
        ],
        link: { label: "展开生活", href: "#interests" },
      },
    ],
  },

  /* ---------- 02 AI 产品 ---------- */
  products: {
    eyebrow: "AI ENABLEMENT · PROOF OF WORK",
    heading: ["HR 场景 × AI，", "做成能交付的产品。"],
    sub: "把 AI 工具用进 HR 流程和场景，做成能交付的产品。",
    items: [
      {
        index: "01",
        stack: "Claude ✖ 飞书多维表格",
        title: "绩效管理助手",
        desc: "填完事实，AI自动判定状态，自动化流程配置相应角色。数据关联，过程流转，信息互通。",
        image: "images/products/perf.jpg?v=1111p",
        portfolio: "#perf-portfolio",
        portfolioLabel: "查看作品",
      },
      {
        index: "02",
        stack: "WorkBuddy ✖ 原生前端",
        title: "个人说明书",
        desc: "你正在翻的这个站：内容、版式、动效都收在一份数据文件里，改完即上线。",
        image: "images/products/manual.jpg", // 待补：站点截图
      },
      {
        index: "03",
        stack: "Codex ✖ 飞书妙搭",
        title: "公司内训平台",
        desc: "“需求提交—培训安排—课程学习—测验完成—进度追踪”整合到一个平台。",
        image: "images/products/training.jpg?v=1111o",
        portfolio: "#training-portfolio",
        portfolioLabel: "查看作品",
      },
    ],
  },

  /* ---------- 02B 公司内训平台 · 精读作品集 ---------- */
  trainingPortfolio: {
    eyebrow: "公司内训平台 · 精读作品集",
    heading: ["把分散的培训管理，", "收进一个工作台。"],
    noteStrong: "Codex × 飞书妙搭",
    note: "从需求提交到学习进度，让管理员、HR 和员工在同一个入口各看所需。",
    shots: [
      { src: "portfolio/img/overview.jpg", label: "数据总览", focus: "看数据总览", fx: 0.55, fy: 0.52 },
      { src: "portfolio/img/demand.jpg", label: "培训需求", focus: "看培训需求", fx: 0.55, fy: 0.58 },
      { src: "portfolio/img/task.jpg", label: "培训任务", focus: "看签到情况", fx: 0.67, fy: 0.73 },
      { src: "portfolio/img/course.jpg", label: "课程管理", focus: "看课程体系", fx: 0.56, fy: 0.55 },
      { src: "portfolio/img/review.jpg", label: "课堂回顾", focus: "看课堂回顾", fx: 0.55, fy: 0.6 },
      { src: "portfolio/img/exam.jpg", label: "考试测验", focus: "看考试测验", fx: 0.55, fy: 0.6 },
      { src: "portfolio/img/replay.jpg", label: "课程回看", focus: "看课程回看", fx: 0.55, fy: 0.6 },
      { src: "portfolio/img/progress.jpg", label: "学习进度", focus: "看学习进度", fx: 0.55, fy: 0.66 },
    ],
    story: [
      {
        n: "01",
        title: "为什么做",
        body: "企业培训管理分散、难追踪。课程课件、会议回放、测验和签到往往分布在多个工具中；新员工不知道该学什么，管理员难以统一配置权限并跟进完成情况，HR 提交的培训需求也缺少从评估到落地的闭环。",
      },
      {
        n: "02",
        title: "我做了什么",
        bodyHtml: "<b>“需求提交—培训安排—课程学习—测验完成—进度追踪”</b>整合到一个平台。",
        roles: ["需求定义", "产品设计", "落地搭建"],
      },
      {
        n: "03",
        title: "体验 Demo",
        body: "直接打开内训平台，查看课程、签到和学习进度。",
        demo: "https://u94ps21pcz.feishuapp.com/app/app_17duxrm1bsv",
        demoNote: "飞书登录后可查看 · 链接需组织权限",
      },
    ],
  },

  /* ---------- 02A 绩效管理助手 · 精读作品集 ---------- */
  perfPortfolio: {
    eyebrow: "绩效管理助手 · 精读作品集",
    heading: ["把分散的绩效管理，", "收进一张会判断的表。"],
    noteStrong: "Claude × 飞书多维表格",
    note: "填完上游事实字段，AI 自动判定员工状态，让绩效从收表到结论在同一处流转。",
    shots: [
      { src: "portfolio/img/perf/automation.jpg", label: "自动化流程中心", focus: "看 15 条自动化流程", fx: 0.55, fy: 0.42 },
      { src: "portfolio/img/perf/overview.jpg", label: "绩效管理看板", focus: "看全局数据", fx: 0.5, fy: 0.35 },
      { src: "portfolio/img/perf/employee.jpg", label: "员工信息表", focus: "看员工主数据", fx: 0.45, fy: 0.5 },
      { src: "portfolio/img/perf/probation.jpg", label: "试用期跟进", focus: "看转正流转", fx: 0.5, fy: 0.55 },
      { src: "portfolio/img/perf/perf.jpg", label: "绩效记录表", focus: "看评级与预警", fx: 0.55, fy: 0.55 },
      { src: "portfolio/img/perf/interview.jpg", label: "绩效面谈表", focus: "看面谈留痕", fx: 0.5, fy: 0.55 },
      { src: "portfolio/img/perf/exit.jpg", label: "异动跟踪表", focus: "看风险跟进", fx: 0.5, fy: 0.55 },
    ],
    automation: {
      figure: "15",
      unit: "条自动化流程",
      title: "把每个绩效节点，交给流程自动跑。",
      desc: "覆盖记录新增、字段变更到定时提醒，AI 触发、人在关键节点确认。",
      stats: [
        { n: "09", label: "新增 / 修改记录时触发" },
        { n: "05", label: "定时触发" },
        { n: "01", label: "新增记录时触发" },
      ],
      flows: ["续差人选 Leader 提醒", "绩效面谈确认", "提醒 Leader 完成面谈", "试用期截止提醒"],
      note: "演示版默认关闭自动化，避免向真实同事推送消息",
    },
    story: [
      {
        n: "01",
        title: "为什么做",
        body: "绩效链路环节多、角色多、口径散。自评、评语、等级散落在不同人和不同表里，进度靠人盯、提醒靠私聊；同一个员工的状态，员工、Leader、HRBP 三方看到的往往不是同一份，结论也难以追溯。",
      },
      {
        n: "02",
        title: "我做了什么",
        bodyHtml: "搭建以员工信息为主表、四表关联联动的绩效管理工作台；用 Claude 配置字段级 AI 判定——<b>填完上游事实字段，系统自动判定员工状态</b>；再设计 <b>15 条自动化流程</b>，覆盖记录新增、字段变更与定时提醒，跨表查找、自动推送、关键节点人工确认。AI 跑流程，人做判断。",
        roles: ["数据建模", "AI 判定", "15 条自动化流程"],
      },
      {
        n: "03",
        title: "体验 Demo",
        body: "打开脱敏演示版，查看看板、员工主数据与 AI 状态判定。",
        demo: "https://my.feishu.cn/base/KufubfwtyaEv7eszc6Jc4YFvnbd",
        demoNote: "已脱敏 · 互联网获得链接的人可查看",
      },
    ],
  },

  /* ---------- 03 工作之外 · 堆叠卡片（框架占位，内容待填充） ---------- */
  hobbyStack: {
    eyebrow: "EDUCATION · LANGUAGE · PIANO · FITNESS",
    heading: ["工作之外，", "我在练什么。"],
    note: "",
    cards: [
      {
        index: "01",
        eyebrow: "EDUCATION & CERTIFICATE",
        title: "学历与证书",
        description: "双一流本科｜ PMP ｜初级经济师 ｜CET-6｜Topik 1",
        detail: "",
        tone: "hs-cobalt",
        media: {
          kind: "image",
          label: "我的证书",
          images: [
            { src: "images/certificates/degree.webp", alt: "上海海洋大学学士学位证书与毕业证书", label: "学历证书" },
            { src: "images/certificates/pmp.webp?v=1204b", alt: "PMP 项目管理专业人士认证", label: "PMP 认证" },
            { src: "images/certificates/hr-cert.webp", alt: "初级经济师证书", label: "初级经济师" },
            { src: "images/certificates/cet6.webp", alt: "大学英语六级成绩单，464 分", label: "CET-6" },
            { src: "images/certificates/cet4.webp", alt: "大学英语四级成绩单，527 分", label: "CET-4" }
          ]
        },
        link: { label: "下载完整简历", href: "" }
      },
      {
        index: "02",
        eyebrow: "LANGUAGE",
        title: "把语言，用进真实生活。",
        description: "日语 · 英语 · 韩语，把碎片时间用成日常。",
        detail: "日语 · 英语 · 韩语",
        tone: "hs-blue",
        media: {
          kind: "video",
          src: "videos/language-practice.mp4",
          poster: "images/language-poster.jpg",
          label: "语言练习视频"
        },
        link: { label: "点击观看", href: "" }
      },
      {
        index: "03",
        eyebrow: "PIANO",
        title: "弹琴，也弹喜欢的歌。",
        description: "工作之外，弹琴是我给自己留的安静时间。",
        detail: "练习 · 演奏 · 记录",
        tone: "hs-teal",
        media: {
          kind: "qr",
          src: "images/channel-qr.webp?v=1204d",
          alt: "视频号二维码：CocoHKI独奏会",
          label: "CocoHKI独奏会",
          caption: "微信扫一扫 · 看我弹琴"
        }
      },
      {
        index: "04",
        eyebrow: "FITNESS",
        title: "规律训练，也认真吃饭。",
        description: "力量 · 有氧 · 备餐，规律是一种可复制的秩序。",
        detail: "力量 · 有氧 · 备餐",
        tone: "hs-mint",
        media: { kind: "video", src: "", poster: "", label: "健身视频" },
        link: { label: "点击观看", href: "" }
      }
    ]
  },

  /* ---------- 旧·工作之外明细（暂保留，新框架不渲染） ---------- */
  interests: {
    language: {
      title: "语言学习",
      lede: "和 AI 一起学：对话练习、纠音、文化背景，把碎片时间用起来。",
      items: [
        { title: "用 AI 练日语日常对话", lang: "日", date: "2025.07", desc: "让 AI 扮演便利店店员，练点单与寒暄，即时纠正敬语用法。" },
        { title: "英语口语每日打卡", lang: "EN", date: "2025.07", desc: "每天 10 分钟话题口语，AI 给发音与表达反馈。" },
        { title: "韩语学习方法笔记", lang: "한", date: "2025.07", desc: "整理发音规则与常用句型，附 AI 生成的例句库。" },
        { title: "用 AI 读外刊学 HR 英语", lang: "EN", date: "2025.07", desc: "把英文 HR 文章丢给 AI，生成术语表与中英对照摘要。" },
      ],
    },
    piano: {
      title: "钢琴",
      lede: "记录每一次练习与演奏。视频号里攒着一些片段 🎹",
      items: [
        { title: "《当你沉睡时》", date: "2026.07", desc: "You're the right time at the right moment.", meta: "视频号 · CocosNarnia", url: "https://weixin.qq.com/sph/ArOrPWL1Sg" },
        { title: "BTS《春日》", date: "2026.03", desc: "보고 싶다 · 春日", meta: "视频号 · CocosNarnia", url: "https://weixin.qq.com/sph/A8Ftt22P37" },
        { title: "即兴 · C 大调", date: "2025.07", desc: "周末随手弹的一段，录下来留个纪念。", meta: "练习记录", url: "" },
        { title: "《卡农》完整版", date: "2025.07", desc: "第一次完整弹下来的曲子。", meta: "练习记录", url: "" },
      ],
    },
    fitness: {
      title: "健身备餐",
      lede: "周天集中备好周一到周四的午餐。鸡胸、虾、蒸蛋、蔬菜配藜麦饭，八成饱。",
      plans: [
        { date: "2026.08", title: "本周备餐 · 减脂增肌期", image: "images/mealprep-2026-08-09.jpg", desc: "卤牛肉片 + 荷包蛋 + 海苔芝麻饭 + 油菜 + 胡萝卜丝 + 玉米。蛋白质干净，主食双来源。" },
        { date: "2026.08", title: "本周备餐 · 减脂增肌期", image: "images/mealprep-2026-08-02.jpg", desc: "菜籽油煎鸡排 + 葱焗虾 + 蒸蛋，配水煮菠菜 / 青豆 / 荷兰豆 / 胡萝卜。" },
      ],
      metrics: [
        { label: "身高", value: "163", unit: "cm" },
        { label: "体重", value: "50", unit: "kg" },
        { label: "体脂", value: "29", unit: "%" },
        { label: "目标体脂", value: "25", unit: "%" },
      ],
    },
  },

  /* ---------- 05 履历 ---------- */
  resume: {
    summary:
      "8 年+ 人力资源经验，5 年半在互联网与电商赛道。事业部 HR 一号位，陪组织从 60 人长到 230 人；两年 0 → 70 人+ 团队搭建与多地招聘协同，业务盘从几百万做到 5 亿。",
    experience: [
      {
        title: "事业部 HRBP · HR 一号位",
        org: "互联网 / 出海电商",
        date: "2021 — 至今", // 待确认：入职年月
        bullets: [
          "陪组织从 60 人扩到 230 人，事业部 HR 一号位，直接向业务负责人汇报",
          "2 年 0 → 70 人+ 多地团队搭建，业务盘从几百万做到 5 亿",
          "支持组织从技术研发型转向销售业务型，负责重难点岗位攻坚与并线项目",
          "ER 与舆情事件处理：先控风险，再谈人情，收尾体面",
        ],
      },
      {
        title: "集团中心 综合 HR",
        org: "千人规模集团",
        date: "2018 — 2021", // 待确认：起止年月
        bullets: [
          "覆盖招聘、绩效、员工关系全模块，支持集团中心职能团队",
          "任职期间两次内部晋升，年度绩效 S / A",
        ],
      },
    ],
    skills: [
      { name: "招聘与面试", level: 92 },
      { name: "绩效管理（OKR）", level: 85 },
      { name: "员工关系", level: 85 },
      { name: "人才盘点与发展", level: 82 },
      { name: "Prompt 工程", level: 86 },
      { name: "AI 工作流设计", level: 80 },
      { name: "薪酬设计", level: 75 },
      { name: "组织发展（OD）", level: 72 },
    ],
    education: [
      // 待确认：以下学校与年份请改成你的真实信息
      { school: "上海海洋大学", degree: "农林经济管理 · 本科", date: "2013 — 2017" },
    ],
    certifications: ["人力资源管理师（二级）", "结构化面试官认证"],
  },

  /* ---------- 06 联系 ---------- */
  /* ---------- 05 联系 · 工卡 ---------- */
  contact: {
    eyebrow: "LAST FRAME · CONTACT",
    heading: "一起聊聊吧。",
    lede: "",
    cta: "发邮件给我",
    note: "",
  },

  /* 能力标签掉落区（参考 contact-skill-field） */
  contactSkills: {
    eyebrow: "CAPABILITY TAGS · PICK ONE UP",
    heading: "把我能做的事，捡起来看看。",
    instruction: "进入画面后标签会落下；拖动任意标签，鼠标移开后它们会回到原位。",
    instructionMobile: "能力标签在手机端保持清晰排列，桌面端可以拾取拖动。",
    floorLabel: "DROP · DRAG · RESET",
    strong: ["招聘全流程", "AI 辅助工作流", "飞书多维表格", "招聘系统搭建"],
    tags: [
      "招聘全流程", "绩效管理", "组织发展", "员工关系", "人才盘点",
      "面试官赋能", "培训设计", "PIP 设计", "AI 辅助工作流", "ER处理",
      "飞书多维表格", "项目管理", "Claude", "Codex", "招聘系统搭建",
      "WorkBuddy", "数据分析", "SOP 沉淀", "AI 实践落地", "跨部门协作", "培训开发", "业务支持"
    ],
  },

  /* 悬挂工卡内容 */
  finaleCard: {
    topline: "HK / 惠可",
    code: "HK / 01",
    wordmark: "HK",
    chipMain: "HRBP × AI",
    chipSub: "OPEN TO WORK",
    photo: "images/portrait.jpg",
    identityTag: "HRBP × AI · 2026",
    role: "业务伙伴 · 项目管理 · 组织发展",
    location: "成都 / 杭州",
    resumeHref: "resume.pdf",
    resumeDownload: "惠可-简历.pdf",
    resumeLabel: "查看简历",
  },

  /* ---------- 页脚 ---------- */
  footer: {
    line: "惠可 · 业务伙伴｜项目管理｜组织发展",
    builtWith: "",
  },
};
