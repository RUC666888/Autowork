/* =========================================================================
 * 职场口语训练站 — 内容数据
 * 两条主线：
 *   track:"erp"    —— IT 项目管理 / ERP 实施（原线）
 *   track:"office" —— 日常办公 / 通用职场（新增线）
 * 适用人群：阅读强、听说写弱（六级 445 / 考研英一 70 水平）
 * 说明：所有英文句子均为真实职场高频表达，可直接套用。
 * ========================================================================= */

/* 学习者画像（用于首页诊断与路径推荐） */
const LEARNER_PROFILE = {
  cet6: 445,
  kaoyan: 70,
  strengths: ["阅读", "语法/长难句", "考试型写作"],
  gaps: ["口语流利度", "听力反应速度", "职场实用写作", "专业术语发音"],
  role: "ERP 实施项目经理（持 PMP）",
  goal: "能在项目会议、客户汇报、跨部门协调及日常办公中自信开口",
};

/* 学习路径（盖楼式骨架：从下往上盖，每层都要打牢） */
const ROADMAP = [
  {
    level: "L0",
    title: "打通发音与听觉（打地基）",
    weeks: "第 1–2 周",
    focus: "让耳朵和嘴巴先适应英语节奏",
    tasks: [
      "每天用网站「听说训练」跟读 10 句，开麦克风做发音比对",
      "重点练：ERP/PM 与日常办公高频词的发音（data, migrate, sign-off, bandwidth, agenda）",
      "习惯连读与重音，不追求快，追求准",
    ],
  },
  {
    level: "L1",
    title: "背熟万能职场句型（搭框架）",
    weeks: "第 3–5 周",
    focus: "先有 50+ 句能脱口而出的骨架句",
    tasks: [
      "按场景刷「口语场景库」，每场景背会 8–10 句核心句",
      "开会/汇报 + 日常办公优先：进度、风险、请求、确认、求助、闲聊",
      "用「替换练习」把同一句型套不同内容，形成肌肉记忆",
    ],
  },
  {
    level: "L2",
    title: "在真实场景里用起来（砌墙）",
    weeks: "第 6–10 周",
    focus: "把句子放进对话和邮件里",
    tasks: [
      "每周选 2 个场景，完整跟读对话 + 自己复述",
      "用「词汇卡」攻术语，做到中→英瞬间反应",
      "试着用英语写一封项目周报 / 请假 / 求助邮件（套模板）",
    ],
  },
  {
    level: "L3",
    title: "模拟实战与复盘（封顶）",
    weeks: "第 11 周起",
    focus: "接近真实工作压力下的表达",
    tasks: [
      "自己扮演甲方/乙方，录一段 3 分钟项目汇报并回听",
      "整理自己的「高频错句本」，每周复盘",
      "挑战客户演示与 1-on-1 场景，做到不依赖稿子",
    ],
  },
  {
    level: "L4",
    title: "听力沉浸（真人口语 + 听写）",
    weeks: "贯穿全程（每天 10 分钟）",
    focus: "把机器音换成真人语速/口音，练耳朵",
    tasks: [
      "用「听力沉浸」听真实语速段落，做听写填空与理解题",
      "切换不同英语口音（英/印/澳）的语音，适应跨国开会",
      "重点练：会议进展同步、技术沟通、客户升级、谈判",
    ],
  },
  {
    level: "L5",
    title: "自由输出与角色扮演（脱稿张嘴）",
    weeks: "第 6 周起，和 L2/L3 并行",
    focus: "从『会读』跨到『能脱口』",
    tasks: [
      "用「自由输出」做即兴话题：给题→逼自己说 1 分钟→回收关键词反馈",
      "用「角色扮演」回合制对练：你演中方 PM，系统演美方/印方/客户",
      "把卡壳的词记进错句本，下次换说法再练",
    ],
  },
  {
    level: "L6",
    title: "专业纵深与长文写作（能打）",
    weeks: "第 8 周起，按项目需要挑着练",
    focus: "技术深挖 + 成段成篇的写作",
    tasks: [
      "用「专业写作」学技术对话句型：和 Basis/ABAP 聊、讲接口与凭证流",
      "套用长文模板写周报、变更请求、会议纪要、RFP 应答、上线通知",
      "目标：海外项目里能独立写、能独立讲，不依赖中方同事兜底",
    ],
  },
];

/* 口语场景库
 * track: "erp" | "office"
 * 每个场景：situation 场景说明；phrases 核心句（en/zh/tip）；
 * dialogue 对话（speaker/en/zh）；drill 替换练习（template + blanks） */
const SCENARIOS = [
  /* ===================== ERP / 项目管理线 ===================== */
  {
    id: "kickoff", track: "erp",
    title: "项目启动会 Kickoff", icon: "🚀", tag: "会议",
    situation: "项目刚开始，召集甲乙双方明确目标、范围、角色与节奏。这是你最先要用英语撑住的场合。",
    phrases: [
      { en: "Let's kick off by walking through the project objectives.", zh: "我们先过一遍项目目标来启动会议。", tip: "walk through = 过一遍，比 review 更口语" },
      { en: "The scope of this phase covers master data and UAT only.", zh: "本阶段范围仅覆盖主数据与 UAT。", tip: "covers A and B only 限定范围，防范围蔓延" },
      { en: "I'll be the project manager on the implementation side.", zh: "我方实施侧由我担任项目经理。", tip: "on the ... side 区分甲乙/内外侧" },
      { en: "Could you confirm the key stakeholders from your side?", zh: "能否确认贵方的关键干系人？", tip: "from your side 很有用" },
      { en: "We'll run a weekly status meeting every Monday 10 AM.", zh: "我们每周一上午 10 点开状态会。", tip: "run a meeting = 召开" },
      { en: "Let's align on the communication cadence before we start.", zh: "开始前我们先对齐沟通节奏。", tip: "cadence = 节奏，职场高频词" },
    ],
    dialogue: [
      { speaker: "PM (You)", en: "Thanks for joining the kickoff. Let me walk through our objectives first.", zh: "感谢参加启动会，我先过一下目标。" },
      { speaker: "Client", en: "Sure. What's in scope for this first phase?", zh: "好的，第一阶段范围是什么？" },
      { speaker: "PM (You)", en: "Phase 1 covers blueprint sign-off and master data preparation. Rollout comes later.", zh: "第一阶段含蓝图确认与主数据准备，上线在后面。" },
      { speaker: "Client", en: "Got it. Who should we loop in from our side?", zh: "明白，我方该拉谁进来？" },
      { speaker: "PM (You)", en: "Please nominate a single point of contact plus the process owners.", zh: "请指定一个对接人，外加各业务负责人。" },
    ],
    drill: { template: "The scope of this phase covers ___ and ___ only.", blanks: ["master data", "UAT", "blueprint", "training", "cutover"] },
  },
  {
    id: "standup", track: "erp",
    title: "每日站会 Daily Standup", icon: "⏱️", tag: "会议",
    situation: "敏捷/实施团队短会，每人三句话：昨天做了啥、今天做啥、有啥阻碍。要求极简、快。",
    phrases: [
      { en: "Yesterday I finalized the data mapping for the vendor master.", zh: "昨天我完成了供应商主数据的映射。", tip: "finalize = 敲定/完成" },
      { en: "Today I'll run the interface test between ERP and WMS.", zh: "今天我会跑 ERP 与 WMS 的接口测试。", tip: "run a test = 跑测试" },
      { en: "I'm blocked by the missing authorization from finance.", zh: "我被财务未授权的卡住了。", tip: "blocked by ... 说明阻塞" },
      { en: "No blockers on my side, moving as planned.", zh: "我这边没阻碍，按计划推进。", tip: "on my side 常用" },
      { en: "Can someone from Basis help with the server access?", zh: "Basis 组有人能帮忙弄服务器权限吗？", tip: "Basis = 技术基础组" },
    ],
    dialogue: [
      { speaker: "Lead", en: "Quick standup. What did you finish yesterday?", zh: "快速站会，昨天完成了什么？" },
      { speaker: "You", en: "I closed the open items in the material master template.", zh: "我清掉了物料主数据模板里的待办。" },
      { speaker: "Lead", en: "Anything blocking you today?", zh: "今天有卡你的吗？" },
      { speaker: "You", en: "Yes, I'm waiting on the QA environment from Basis.", zh: "有，我在等 Basis 给测试环境。" },
    ],
    drill: { template: "Yesterday I ___. Today I'll ___. I'm blocked by ___.", blanks: ["finished the report", "review the GAP", "the slow network", "kick off UAT", "missing approval"] },
  },
  {
    id: "requirements", track: "erp",
    title: "需求调研与确认 Requirements", icon: "📋", tag: "需求",
    situation: "和关键用户聊现状、挖痛点、确认未来流程。你说得准，蓝图才不偏。",
    phrases: [
      { en: "Can you walk me through the current order-to-cash process?", zh: "能带我走一遍现在的订单到收款流程吗？", tip: "order-to-cash 端到端流程名" },
      { en: "What's the pain point in your current way of working?", zh: "现在工作方式的主要痛点是什么？", tip: "pain point 痛点" },
      { en: "So your expectation is real-time inventory visibility, correct?", zh: "所以您的期望是库存实时可视，对吗？", tip: "用 correct? 做确认式反问" },
      { en: "That's a GAP we'll need to customize.", zh: "这是个需要客开的差异点。", tip: "GAP = 现状与标准的差距" },
      { en: "Let's document this as a to-be process.", zh: "我们把这个记为未来流程。", tip: "to-be = 未来态" },
      { en: "I'll circulate the minutes for your sign-off.", zh: "我会发会议纪要请您签字确认。", tip: "circulate = 传阅" },
    ],
    dialogue: [
      { speaker: "User", en: "Right now we track stock in Excel, it's always outdated.", zh: "现在用 Excel 管库存，总是过期。" },
      { speaker: "PM (You)", en: "So the pain point is no real-time visibility. Noted.", zh: "所以痛点是没有实时可视，记下了。" },
      { speaker: "User", en: "Exactly. And we want approvals on mobile.", zh: "对，而且希望手机上能审批。" },
      { speaker: "PM (You)", en: "That's a GAP versus standard. We'll propose a custom app.", zh: "这超出标准功能，我们建议客开个应用。" },
    ],
    drill: { template: "So your expectation is ___, correct?", blanks: ["real-time visibility", "mobile approval", "auto reconciliation", "batch posting", "single sign-on"] },
  },
  {
    id: "status", track: "erp",
    title: "进度汇报 Status Update", icon: "📊", tag: "汇报",
    situation: "向管理层/客户汇报项目健康度。结构：总体状态→进展→风险→下一步。",
    phrases: [
      { en: "Overall the project is on track for the June go-live.", zh: "整体项目按计划朝六月上线推进。", tip: "on track = 按计划" },
      { en: "We've completed 80% of the configuration.", zh: "配置已完成 80%。", tip: "configuration 配置" },
      { en: "One milestone slipped by three days due to data quality.", zh: "一个里程碑因数据质量延迟了三天。", tip: "slipped = 滑期" },
      { en: "We're monitoring it closely and have a recovery plan.", zh: "我们在密切跟进，已有补救计划。", tip: "recovery plan 补救" },
      { en: "Next up is the integration dry run next Tuesday.", zh: "下一步是下周二做集成演练。", tip: "dry run = 演练" },
    ],
    dialogue: [
      { speaker: "Sponsor", en: "How's the cutover readiness?", zh: "上线切换准备得怎样？" },
      { speaker: "PM (You)", en: "We're 80% ready. Cutover plan is drafted and rehearsed once.", zh: "准备度 80%，切换方案已拟并演练过一次。" },
      { speaker: "Sponsor", en: "Any risk I should know?", zh: "有什么风险我该知道？" },
      { speaker: "PM (You)", en: "Data reconciliation may slip if legacy extraction lags.", zh: "若旧系统取数滞后，对账可能延期。" },
    ],
    drill: { template: "Overall the project is ___ for the ___ go-live.", blanks: ["on track", "at risk", "slipping", "June", "September", "delayed"] },
  },
  {
    id: "risk", track: "erp",
    title: "风险与问题升级 Escalation", icon: "⚠️", tag: "汇报",
    situation: "事情要出问题时，及时、冷静地升级。核心：说清影响、要什么支持、时限。",
    phrases: [
      { en: "I need to escalate a blocker that affects the timeline.", zh: "我需要升级一个影响进度的阻塞项。", tip: "escalate 升级" },
      { en: "If unresolved by Friday, go-live will slip two weeks.", zh: "若周五前不解决，上线将延后两周。", tip: "用 if...will 讲因果" },
      { en: "We need a decision from the steering committee.", zh: "我们需要指导委员会拍板。", tip: "steering committee 指导委员会" },
      { en: "Could you prioritize this ticket? It's a showstopper.", zh: "能优先处理这个单吗？这是致命问题。", tip: "showstopper 致命阻塞" },
      { en: "Let's set a hard deadline to avoid cascading delays.", zh: "我们定个硬性deadline，避免连锁延误。", tip: "cascading 连锁" },
    ],
    dialogue: [
      { speaker: "PM (You)", en: "I'm escalating a showstopper in payroll integration.", zh: "我升级一个薪资集成里的致命问题。" },
      { speaker: "Sponsor", en: "What's the impact if we do nothing?", zh: "不处理会怎样？" },
      { speaker: "PM (You)", en: "Payroll won't post after cutover. We need a fix by Thursday.", zh: "上线后薪资无法过账，周四前必须修好。" },
      { speaker: "Sponsor", en: "Approved. Pull in the tech lead.", zh: "批准，把技术负责人拉进来。" },
    ],
    drill: { template: "If unresolved by ___, ___ will slip ___.", blanks: ["Friday", "Monday", "go-live", "UAT", "two weeks", "a month"] },
  },
  {
    id: "uat", track: "erp",
    title: "UAT 用户验收测试", icon: "✅", tag: "ERP专项",
    situation: "组织关键用户按脚本测系统，记录缺陷、确认通过。ERP 实施最关键的关口。",
    phrases: [
      { en: "UAT starts next Monday with the key users.", zh: "UAT 下周一由关键用户启动。", tip: "key users 关键用户" },
      { en: "Please execute the test scripts and log any defects.", zh: "请执行测试脚本并记录缺陷。", tip: "log defects 记缺陷" },
      { en: "This is a high-priority defect, needs a fix before sign-off.", zh: "这是高优先级缺陷，确认前必须修。", tip: "sign-off 签认" },
      { en: "We'll triage the defects by severity each morning.", zh: "我们每天上午按严重度分诊缺陷。", tip: "triage 分诊/排序" },
      { en: "Once all criticals are closed, we can sign off UAT.", zh: "关键缺陷全关后，UAT 即可签认。", tip: "closed = 关闭（解决）" },
    ],
    dialogue: [
      { speaker: "PM (You)", en: "UAT day one. Any blockers from the users?", zh: "UAT 第一天，用户那边有卡点吗？" },
      { speaker: "Test Lead", en: "Three defects, one is high severity on pricing.", zh: "三个缺陷，一个定价高 severity。" },
      { speaker: "PM (You)", en: "Triage it now and assign an owner. We can't sign off with that open.", zh: "马上分诊并指派负责人，这个不关不能签认。" },
    ],
    drill: { template: "We'll triage the defects by ___ each ___.", blanks: ["severity", "priority", "status", "morning", "Friday"] },
  },
  {
    id: "cutover", track: "erp",
    title: "上线切换 Go-live / Cutover", icon: "🔁", tag: "ERP专项",
    situation: "从旧系统切到新 ERP 的关键窗口。指令必须短、准、可确认。",
    phrases: [
      { en: "We're entering the cutover window at 8 PM Saturday.", zh: "我们周六晚 8 点进入切换窗口。", tip: "cutover window 切换窗口" },
      { en: "Freeze all postings in the legacy system now.", zh: "现在冻结旧系统所有过账。", tip: "freeze 冻结" },
      { en: "Data migration is validated. Proceeding to load.", zh: "数据迁移已校验，继续装载。", tip: "validated 已验证" },
      { en: "Go/no-go decision in 30 minutes based on the checklist.", zh: "30 分钟后基于清单做 go/no-go 决策。", tip: "go/no-go 行/不行" },
      { en: "System is live. Opening it to end users.", zh: "系统已上线，向最终用户开放。", tip: "live = 上线运行" },
    ],
    dialogue: [
      { speaker: "PM (You)", en: "Cutover window starts now. Freeze legacy postings.", zh: "切换窗口现在开始，冻结旧系统过账。" },
      { speaker: "Tech Lead", en: "Migration loaded, 100% reconciled.", zh: "迁移已装载，100% 对账一致。" },
      { speaker: "PM (You)", en: "Checklist green. I call go-live.", zh: "清单全绿，我宣布上线。" },
    ],
    drill: { template: "We're entering the ___ window at ___.", blanks: ["cutover", "maintenance", "deployment", "8 PM", "midnight", "Saturday"] },
  },
  {
    id: "data", track: "erp",
    title: "数据迁移 Data Migration", icon: "🗄️", tag: "ERP专项",
    situation: "把旧系统主数据/交易数据洗、转、装进新 ERP。最易翻车的环节。",
    phrases: [
      { en: "We need to cleanse the master data before load.", zh: "装载前需清洗主数据。", tip: "cleanse 清洗（比 clean 专业）" },
      { en: "The extract from legacy is incomplete.", zh: "旧系统抽取数据不完整。", tip: "extract 抽取" },
      { en: "Reconciliation shows a 0.2% variance, acceptable.", zh: "对账差异 0.2%，可接受。", tip: "variance 差异" },
      { en: "Let's re-run the load after we fix the mapping.", zh: "修正映射后我们重跑装载。", tip: "mapping 映射" },
      { en: "Open items in data will delay go-live.", zh: "数据上的未决项会拖慢上线。", tip: "open items 未决项" },
    ],
    dialogue: [
      { speaker: "Data Lead", en: "Vendor master has 5% duplicates.", zh: "供应商主数据有 5% 重复。" },
      { speaker: "PM (You)", en: "Then we must cleanse before load. Push the load by a day.", zh: "那装载前必须清洗，装载延后一天。" },
      { speaker: "Data Lead", en: "Agreed. Reconciliation after re-load.", zh: "同意，重装载后对账。" },
    ],
    drill: { template: "We need to ___ the ___ before load.", blanks: ["cleanse", "validate", "extract", "master data", "mapping", "open items"] },
  },
  {
    id: "email", track: "erp",
    title: "项目邮件 Email", icon: "✉️", tag: "书面",
    situation: "用英语写周报、请求、确认邮件。结构清晰比辞藻重要。",
    phrases: [
      { en: "Please find attached the weekly status report.", zh: "周报请见附件。", tip: "please find attached 邮件套话" },
      { en: "Could you kindly confirm by EOD Friday?", zh: "能否在周五 EOD 前确认？", tip: "EOD = end of day" },
      { en: "We are on schedule; no major risks this week.", zh: "我们按计划，本周无重大风险。" },
      { en: "Action required: approve the change request.", zh: "需您行动：审批变更申请。", tip: "action required 需行动" },
      { en: "Looping in the tech lead for visibility.", zh: "拉技术负责人进来以便知情。", tip: "loop in 拉人进邮件" },
    ],
    dialogue: [
      { speaker: "You (email)", en: "Subject: UAT sign-off — action required. Please confirm by EOD Thu.", zh: "主题：UAT 签认—需行动，请周四 EOD 前确认。" },
      { speaker: "Client (reply)", en: "Approved. Looping in our finance owner.", zh: "已批准，拉财务负责人进来了。" },
    ],
    drill: { template: "Could you kindly ___ by ___?", blanks: ["confirm", "approve", "review", "EOD Friday", "COB Monday", "end of week"] },
  },
  {
    id: "coord", track: "erp",
    title: "跨部门协调 Coordination", icon: "🤝", tag: "汇报",
    situation: "推不动时，用英语把依赖、责任、时间点摆清楚，减少扯皮。",
    phrases: [
      { en: "This is a dependency on your team's output.", zh: "这依赖你们团队的交付。", tip: "dependency 依赖" },
      { en: "Who owns this action item?", zh: "这个行动项谁负责？", tip: "own = 负责（动词）" },
      { en: "Let's set a clear owner and due date.", zh: "我们定清楚责任人和截止日。", tip: "due date 截止日" },
      { en: "We're waiting on your sign-off to proceed.", zh: "我们在等您确认才能继续。", tip: "waiting on 等待" },
      { en: "Can we sync offline to unblock this?", zh: "我们线下对一下解开这个卡点？", tip: "sync = 对齐" },
    ],
    dialogue: [
      { speaker: "PM (You)", en: "Interface build is a dependency on Basis. Who owns it?", zh: "接口开发依赖 Basis，谁负责？" },
      { speaker: "Basis Lead", en: "We own it, due Friday.", zh: "我们负责，周五到期。" },
      { speaker: "PM (You)", en: "Good. I'll track it as a critical path item.", zh: "好，我把它列为关键路径项跟进。" },
    ],
    drill: { template: "We're waiting on your ___ to ___.", blanks: ["sign-off", "input", "approval", "proceed", "start UAT", "close the gap"] },
  },
  {
    id: "presentation", track: "erp",
    title: "客户演示汇报 Presentation", icon: "🎤", tag: "会议",
    situation: "向客户/高管演示方案或阶段成果。结构：结论先行→要点→下一步。",
    phrases: [
      { en: "I'll keep this to three key takeaways.", zh: "我就讲三个关键要点。", tip: "takeaways 要点" },
      { en: "The bottom line: we're ready for rollout.", zh: "一句话：我们已就绪可推广。", tip: "bottom line 核心结论" },
      { en: "Let me show you the to-be process on screen.", zh: "我在屏幕上给大家看未来流程。", tip: "on screen 屏幕演示" },
      { en: "Happy to take questions at the end.", zh: "结尾欢迎大家提问。", tip: "take questions 答疑" },
      { en: "Next step is to lock the go-live date.", zh: "下一步是敲定上线日期。", tip: "lock = 锁定" },
    ],
    dialogue: [
      { speaker: "PM (You)", en: "Three takeaways: on track, one risk, clear next step.", zh: "三个要点：按计划、一个风险、清晰下一步。" },
      { speaker: "Executive", en: "What's the one risk?", zh: "那个风险是什么？" },
      { speaker: "PM (You)", en: "Data quality may slip cutover by a week if not cleansed now.", zh: "若不现在清洗，数据质量可能让上线延一周。" },
    ],
    drill: { template: "The bottom line: we're ready for ___.", blanks: ["rollout", "go-live", "UAT", "sign-off", "handover"] },
  },

  /* ===================== 日常办公 / 通用职场线（新增） ===================== */
  {
    id: "scheduling", track: "office",
    title: "预约会议/协调时间 Scheduling", icon: "📅", tag: "日常",
    situation: "和同事、客户约时间开会。职场最频繁的沟通之一，套几句就能用。",
    phrases: [
      { en: "Do you have 15 minutes later today to sync on the report?", zh: "今天晚些时候能抽 15 分钟对一下报告吗？", tip: "sync on = 对齐/对一下" },
      { en: "Let me check my calendar and get back to you.", zh: "我看一下日历再回复你。", tip: "get back to you 回你" },
      { en: "Could we move our meeting to 3 PM instead of 2?", zh: "会议能从 2 点改到 3 点吗？", tip: "move ... to 改时间" },
      { en: "I'll send a calendar invite with the agenda attached.", zh: "我会发日历邀请并附上议程。", tip: "agenda 议程" },
      { en: "What time works best for you across time zones?", zh: "跨时区的话你几点最方便？", tip: "works best for you 你最方便" },
    ],
    dialogue: [
      { speaker: "You", en: "Do you have half an hour tomorrow to review the deck?", zh: "明天能抽半小时过一下幻灯片吗？" },
      { speaker: "Colleague", en: "Morning is tight. How about 2 PM?", zh: "上午排满了，下午两点行吗？" },
      { speaker: "You", en: "Perfect. I'll send an invite with the agenda.", zh: "完美，我发个带议程的邀请。" },
    ],
    drill: { template: "Do you have ___ later today to ___?", blanks: ["15 minutes", "half an hour", "a quick call", "sync on the report", "review the deck"] },
  },
  {
    id: "smalltalk", track: "office",
    title: "办公室闲聊 Small Talk", icon: "☕", tag: "日常",
    situation: "茶水间、电梯、午休的破冰闲聊。建立关系的润滑剂，不必深，敢开口就行。",
    phrases: [
      { en: "How was your weekend?", zh: "周末过得咋样？", tip: "万能开场" },
      { en: "Did you catch the game last night?", zh: "昨晚的比赛你看了吗？", tip: "catch the game 看比赛" },
      { en: "This weather is something else, right?", zh: "这天气真够绝的，对吧？", tip: "something else 不一般" },
      { en: "How's the new project coming along?", zh: "新项目进展得怎么样了？", tip: "coming along 进展" },
      { en: "Have you tried the new café downstairs?", zh: "你试过楼下那家新咖啡店了吗？", tip: "downstairs 楼下" },
    ],
    dialogue: [
      { speaker: "Colleague", en: "Hey, how was your weekend?", zh: "嘿，周末咋样？" },
      { speaker: "You", en: "Pretty relaxing, just stayed in. Yours?", zh: "挺放松的，宅着。你呢？" },
      { speaker: "Colleague", en: "Went hiking, the weather was perfect.", zh: "去徒步了，天气特别好。" },
    ],
    drill: { template: "How's ___ coming along?", blanks: ["the project", "your team", "the migration", "everything"] },
  },
  {
    id: "askhelp", track: "office",
    title: "向同事求助 Asking for Help", icon: "🙋", tag: "沟通",
    situation: "卡住了找人帮忙/请教。职场里会求助比硬撑更专业。",
    phrases: [
      { en: "Could you give me a hand with this spreadsheet?", zh: "能帮我弄一下这个表格吗？", tip: "give me a hand 搭把手" },
      { en: "I'm stuck on this formula, any idea?", zh: "这个公式我卡住了，有思路吗？", tip: "stuck on 卡在…" },
      { en: "Who's the right person to ask about the VPN?", zh: "VPN 这事儿该问谁比较对？", tip: "the right person 对的人" },
      { en: "Would you mind reviewing my draft before I send it?", zh: "发之前能帮我看下草稿吗？", tip: "would you mind 委婉请求" },
      { en: "Thanks for the help, I really appreciate it.", zh: "谢了，太感谢了。", tip: "appreciate 感激" },
    ],
    dialogue: [
      { speaker: "You", en: "Could you give me a hand with this pivot table?", zh: "能帮我弄下这个数据透视表吗？" },
      { speaker: "Colleague", en: "Sure, what's the issue?", zh: "行，啥问题？" },
      { speaker: "You", en: "It won't refresh after I added the column.", zh: "加了列之后刷新不出来。" },
      { speaker: "Colleague", en: "Ah, you need to change the data source. Let me show you.", zh: "啊，得改数据源，我演示给你。" },
    ],
    drill: { template: "Could you give me a hand with ___?", blanks: ["this report", "the slides", "the data", "the setup"] },
  },
  {
    id: "leave", track: "office",
    title: "请假/考勤 Leave", icon: "🌴", tag: "日常",
    situation: "请年假、病假、远程办公。用英语说清楚时间并交代交接。",
    phrases: [
      { en: "I'd like to request a day off next Tuesday.", zh: "我想申请下周二休一天。", tip: "day off 休假" },
      { en: "I'm not feeling well and need to take sick leave today.", zh: "不太舒服，今天得请病假。", tip: "sick leave 病假" },
      { en: "Could you approve my PTO for the conference?", zh: "能批我参会的带薪假吗？", tip: "PTO = Paid Time Off" },
      { en: "I'll be working remotely tomorrow due to a home appointment.", zh: "明天因家里有事远程办公。", tip: "working remotely 远程" },
      { en: "Let me hand over my tasks before I'm away.", zh: "我走前先把任务交接好。", tip: "hand over 交接" },
    ],
    dialogue: [
      { speaker: "You", en: "I'd like to request PTO next Thursday for a family thing.", zh: "我想申请下周四带薪假处理家事。" },
      { speaker: "Manager", en: "Sure, just log it in the system. Anything urgent that day?", zh: "行，系统里提一下。那天有急事吗？" },
      { speaker: "You", en: "No, I'll hand over the report today.", zh: "没有，报告我今天就交接。" },
    ],
    drill: { template: "I'd like to request ___ next ___.", blanks: ["a day off", "sick leave", "PTO", "Tuesday", "Friday"] },
  },
  {
    id: "boss1on1", track: "office",
    title: "和老板 1-on-1", icon: "🧭", tag: "沟通",
    situation: "与直属上级定期对齐。敢提需求、敢要反馈，是成长的关键场合。",
    phrases: [
      { en: "Can we set up a regular 1-on-1 to align on priorities?", zh: "我们能固定个 1-on-1 对齐优先级吗？", tip: "align on 对齐" },
      { en: "I want to flag a concern about my workload.", zh: "我想提一下我对工作量的担忧。", tip: "flag a concern 提出顾虑" },
      { en: "What would you like me to focus on this quarter?", zh: "这个季度你希望我重点做啥？", tip: "focus on 聚焦" },
      { en: "I'm interested in taking on more client-facing work.", zh: "我想多承担一些面向客户的工作。", tip: "client-facing 面向客户" },
      { en: "Could I get some feedback on my recent delivery?", zh: "能就我最近的交付给点反馈吗？", tip: "feedback 反馈" },
    ],
    dialogue: [
      { speaker: "Manager", en: "What's on your mind for our 1-on-1?", zh: "1-on-1 你想聊点啥？" },
      { speaker: "You", en: "I'd love more client-facing exposure to grow.", zh: "我希望多点面向客户的锻炼来成长。" },
      { speaker: "Manager", en: "Good, I'll loop you into the next kickoff.", zh: "好，下次启动会我拉你进。" },
    ],
    drill: { template: "What would you like me to focus on ___?", blanks: ["this quarter", "this sprint", "next month", "this week"] },
  },
  {
    id: "feedback", track: "office",
    title: "接受反馈/绩效 Feedback", icon: "🔍", tag: "沟通",
    situation: "听到批评不慌、接得住、能改进。这比说漂亮话更显专业。",
    phrases: [
      { en: "Thanks for the feedback, that's helpful.", zh: "谢谢反馈，很有帮助。", tip: "接住反馈先道谢" },
      { en: "I'll work on being more proactive in meetings.", zh: "我会更主动地参与会议。", tip: "proactive 主动" },
      { en: "Could you give me a concrete example?", zh: "能给个具体例子吗？", tip: "concrete 具体" },
      { en: "I agree, and here's how I'll improve.", zh: "我认同，这是我的改进方式。", tip: "here's how 给出方案" },
      { en: "Let's set a check-in to track my progress.", zh: "我们定个节点跟踪我的进展吧。", tip: "check-in 节点回顾" },
    ],
    dialogue: [
      { speaker: "Manager", en: "Your updates could be more concise.", zh: "你的汇报可以更简洁。" },
      { speaker: "You", en: "Thanks, noted. Could you give an example from this week?", zh: "谢谢，记下了。能举这周的一个例子吗？" },
      { speaker: "Manager", en: "Sure, the status email was a bit long.", zh: "行，那封状态邮件偏长。" },
      { speaker: "You", en: "Got it, I'll lead with the bottom line next time.", zh: "明白，下次我先抛结论。" },
    ],
    drill: { template: "I'll work on ___.", blanks: ["being more proactive", "communicating earlier", "the follow-up", "time estimates"] },
  },
  {
    id: "remotemeeting", track: "office",
    title: "视频会议/远程协作 Remote Meeting", icon: "💻", tag: "日常",
    situation: "Zoom/Teams 里的远程协作礼仪。几句就能避免“我听不见你”“你静音了”的尴尬。",
    phrases: [
      { en: "Can everyone see my screen?", zh: "大家能看到我的屏幕吗？", tip: "see my screen 看屏幕" },
      { en: "You're on mute, could you unmute?", zh: "你静音了，能取消静音吗？", tip: "on mute 静音中" },
      { en: "Let's take this to the chat so we don't lose the thread.", zh: "我们挪到聊天框，免得跑题。", tip: "lose the thread 跑题/断线" },
      { en: "I'll record this session and share the link after.", zh: "我会录屏，会后发链接。", tip: "record the session 录屏" },
      { en: "Ping me on Teams if you drop off.", zh: "掉线了在 Teams 上戳我。", tip: "ping 戳/发消息" },
    ],
    dialogue: [
      { speaker: "You", en: "Can everyone see my screen? I'm sharing the dashboard.", zh: "大家看得到屏幕吗？我在共享看板。" },
      { speaker: "Colleague", en: "Yes, but you're on mute.", zh: "看得到，但你静音了。" },
      { speaker: "You", en: "Oops, unmuted. Thanks!", zh: "哎呀，取消静音了，谢啦！" },
    ],
    drill: { template: "Can everyone see ___?", blanks: ["my screen", "the slides", "the document", "the demo"] },
  },
  {
    id: "clientservice", track: "office",
    title: "接待客户/商务用餐 Client Hospitality", icon: "🍽️", tag: "沟通",
    situation: "接待来访客户、商务便餐。轻松但不失礼，几句寒暄拉近距离。",
    phrases: [
      { en: "Welcome to our office, let me show you around.", zh: "欢迎来我们公司，我带你转转。", tip: "show you around 带你参观" },
      { en: "Have you been to this city before?", zh: "你之前来过这座城市吗？", tip: "been to 来过" },
      { en: "Shall we order, or would you like a few minutes?", zh: "我们点餐吗，还是你想再看会儿？", tip: "a few minutes 稍等" },
      { en: "Let me walk you through what we do over lunch.", zh: "午饭时我给你讲讲我们做什么。", tip: "walk you through 讲解" },
      { en: "It was great having you, safe travels back.", zh: "很高兴你来，回去一路平安。", tip: "safe travels 一路平安" },
    ],
    dialogue: [
      { speaker: "You", en: "Welcome! Have you been to Shanghai before?", zh: "欢迎！你之前来过上海吗？" },
      { speaker: "Client", en: "First time, looks amazing.", zh: "第一次，看着真棒。" },
      { speaker: "You", en: "Let me show you around after lunch.", zh: "午饭后我带你转转。" },
    ],
    drill: { template: "Shall we ___, or would you like a few minutes?", blanks: ["order", "start", "begin", "sit down"] },
  },
  {
    id: "apology", track: "office",
    title: "道歉/解释失误 Apology", icon: "🙇", tag: "沟通",
    situation: "出错了诚恳道歉 + 给补救，比找借口更得信任。",
    phrases: [
      { en: "I apologize for the delay, it was on me.", zh: "延误我道歉，是我的责任。", tip: "on me 我的锅" },
      { en: "Sorry about the mix-up, I'll fix it right away.", zh: "搞混了抱歉，我马上改。", tip: "mix-up 弄混" },
      { en: "That's my mistake, let me correct it now.", zh: "那是我的错，现在就改。", tip: "my mistake 我的错" },
      { en: "Thanks for your patience while we sort this out.", zh: "处理期间谢谢你的耐心。", tip: "sort this out 理清/解决" },
      { en: "Going forward, I'll double-check before sending.", zh: "以后发之前我会双重核对。", tip: "going forward 今后" },
    ],
    dialogue: [
      { speaker: "Client", en: "The file you sent has the wrong numbers.", zh: "你发的文件数字错了。" },
      { speaker: "You", en: "That's my mistake, I apologize. Sending the corrected one now.", zh: "是我的错，抱歉，正确的现在发。" },
      { speaker: "Client", en: "Appreciate the quick fix.", zh: "快改就好，谢了。" },
    ],
    drill: { template: "I apologize for ___, it was on me.", blanks: ["the delay", "the error", "the confusion", "the miss"] },
  },
  {
    id: "opinion", track: "office",
    title: "会议中表达观点 Giving Opinions", icon: "💡", tag: "沟通",
    situation: "开会时敢开口提不同意见，用软表达不伤人。",
    phrases: [
      { en: "If I may add, I think we should simplify the process.", zh: "我补充一下，我觉得流程该简化。", tip: "if I may add 我补充" },
      { en: "I see your point, but I'd suggest a different approach.", zh: "我懂你的点，但想建议另种做法。", tip: "I see your point 我懂你" },
      { en: "From my experience, this usually backfires.", zh: "按我的经验，这通常会适得其反。", tip: "backfire 适得其反" },
      { en: "Can I play devil's advocate for a second?", zh: "我能先唱个反调吗？", tip: "devil's advocate 反方/唱反调" },
      { en: "I'm not convinced this is the best use of our time.", zh: "我不太信服这是最值得花时间的事。", tip: "not convinced 不信服" },
    ],
    dialogue: [
      { speaker: "Colleague", en: "Let's build the full feature now.", zh: "我们现在就把功能全做了。" },
      { speaker: "You", en: "I see your point, but I'd suggest a phased rollout.", zh: "我懂，但建议分阶段铺开。" },
      { speaker: "Colleague", en: "Fair, less risk that way.", zh: "有道理，那样风险小。" },
    ],
    drill: { template: "If I may add, I think we should ___.", blanks: ["simplify the process", "revisit the plan", "involve the client", "pause here"] },
  },
  {
    id: "timemgmt", track: "office",
    title: "优先级/时间管理 Prioritization", icon: "⏰", tag: "日常",
    situation: "活多到爆炸时，敢于沟通优先级、敢于说“这个能缓一缓”。",
    phrases: [
      { en: "I'm at capacity this week, can this wait?", zh: "我这周已经满负荷，这事儿能缓吗？", tip: "at capacity 满负荷" },
      { en: "Let's prioritize the go-live items over the nice-to-haves.", zh: "我们把上线项优先于锦上添花项。", tip: "nice-to-haves 非必需项" },
      { en: "I'll block focus time on my calendar for deep work.", zh: "我会在日历上留专注时间做深度工作。", tip: "block time 预留时间" },
      { en: "Can we deprioritize this until next sprint?", zh: "这个能降优先级到下个迭代吗？", tip: "deprioritize 降优先级" },
      { en: "I need to push back on the deadline a bit.", zh: " deadline 我得稍微推一下。", tip: "push back 推回/协商" },
    ],
    dialogue: [
      { speaker: "Manager", en: "Can you also take the vendor training this week?", zh: "这周你能把供应商培训也接了吗？" },
      { speaker: "You", en: "I'm at capacity. Can we push it to next week?", zh: "我已满负荷，能推到下周吗？" },
      { speaker: "Manager", en: "Sure, focus on go-live first.", zh: "行，先聚焦上线。" },
    ],
    drill: { template: "Let's prioritize ___ over ___.", blanks: ["go-live", "the launch", "the report", "the nice-to-haves", "the extras"] },
  },
];

/* 词汇卡
 * term 词, ipa 音标, zh 中文, cat 分类, example 例句
 * cat: ERP / PM / 办公 / 沟通 */
const VOCAB = [
  /* ERP / PM 术语 */
  { term: "Master data", ipa: "/ˈmɑːstə ˈdeɪtə/", zh: "主数据（客户/物料/供应商等基础数据）", cat: "ERP", example: "We must cleanse the master data before migration." },
  { term: "Blueprint", ipa: "/ˈbluːprɪnt/", zh: "蓝图（未来业务流程设计）", cat: "ERP", example: "The blueprint was signed off last week." },
  { term: "GAP analysis", ipa: "/ɡæp əˈnæləsɪs/", zh: "差异分析（现状与标准的差距）", cat: "ERP", example: "GAP analysis shows three custom developments." },
  { term: "UAT", ipa: "/ˌjuː eɪ ˈtiː/", zh: "用户验收测试 User Acceptance Test", cat: "ERP", example: "UAT starts with the key users next Monday." },
  { term: "Cutover", ipa: "/ˈkʌtəʊvə/", zh: "切换（新旧系统交割）", cat: "ERP", example: "We enter the cutover window at 8 PM." },
  { term: "Sign-off", ipa: "/ˈsaɪn ɒf/", zh: "签认 / 批准确认", cat: "ERP", example: "Please sign off the test results." },
  { term: "Legacy system", ipa: "/ˈleɡəsi ˈsɪstəm/", zh: "遗留系统（旧系统）", cat: "ERP", example: "We extract data from the legacy system." },
  { term: "Data migration", ipa: "/ˈdeɪtə maɪˈɡreɪʃn/", zh: "数据迁移", cat: "ERP", example: "Data migration is validated at 100%." },
  { term: "Reconciliation", ipa: "/ˌrekənsɪliˈeɪʃn/", zh: "对账", cat: "ERP", example: "Reconciliation shows only 0.2% variance." },
  { term: "SOP", ipa: "/ˌes əʊ ˈpiː/", zh: "标准作业程序 Standard Operating Procedure", cat: "ERP", example: "We documented the SOP for month-end close." },
  { term: "BOM", ipa: "/ˌbiː əʊ ˈem/", zh: "物料清单 Bill of Materials", cat: "ERP", example: "The BOM has 200 components." },
  { term: "Milestone", ipa: "/ˈmaɪlstəʊn/", zh: "里程碑", cat: "PM", example: "The go-live milestone slipped by three days." },
  { term: "Deliverable", ipa: "/dɪˈlɪvərəbl/", zh: "交付物", cat: "PM", example: "The configuration is a key deliverable." },
  { term: "Scope creep", ipa: "/skəʊp kriːp/", zh: "范围蔓延（需求无节制增加）", cat: "PM", example: "We must control scope creep in phase 2." },
  { term: "RAID", ipa: "/reɪd/", zh: "风险/假设/问题/依赖 四要素管理", cat: "PM", example: "Let's review the RAID log in the status meeting." },
  { term: "Stakeholder", ipa: "/ˈsteɪkhəʊldə/", zh: "干系人", cat: "PM", example: "Identify all stakeholders from day one." },
  { term: "Escalation", ipa: "/ˌeskəˈleɪʃn/", zh: "升级（上报问题）", cat: "PM", example: "I need to escalate a showstopper." },
  { term: "Critical path", ipa: "/ˈkrɪtɪkl pɑːθ/", zh: "关键路径", cat: "PM", example: "Interface build is on the critical path." },
  { term: "Dependency", ipa: "/dɪˈpendənsi/", zh: "依赖项", cat: "PM", example: "This task has a dependency on Basis." },
  { term: "Steering committee", ipa: "/ˈstɪərɪŋ kəˈmɪti/", zh: "指导委员会（决策层）", cat: "PM", example: "We need a decision from the steering committee." },
  { term: "Showstopper", ipa: "/ˈʃəʊstɒpə/", zh: "致命阻塞问题", cat: "PM", example: "Payroll posting is a showstopper." },
  { term: "Dry run", ipa: "/ˈdraɪ rʌn/", zh: "演练 / 预演", cat: "PM", example: "We'll do a dry run of cutover Tuesday." },
  { term: "Go-live", ipa: "/ɡəʊ laɪv/", zh: "上线", cat: "ERP", example: "We're on track for June go-live." },
  { term: "Rollout", ipa: "/ˈrəʊlaʊt/", zh: "推广 / 铺开", cat: "ERP", example: "Next step is the phased rollout." },
  { term: "Interface", ipa: "/ˈɪntəfeɪs/", zh: "接口（系统间对接）", cat: "ERP", example: "We run the interface test with WMS." },

  /* 日常办公 / 通用职场高频词 */
  { term: "PTO", ipa: "/ˌpiː tiː ˈoʊ/", zh: "带薪休假 Paid Time Off", cat: "办公", example: "I'd like to request PTO next Thursday." },
  { term: "Agenda", ipa: "/əˈdʒendə/", zh: "议程", cat: "办公", example: "I'll send the invite with the agenda attached." },
  { term: "Follow up", ipa: "/ˈfɒləʊ ʌp/", zh: "跟进", cat: "办公", example: "Let me follow up with the client tomorrow." },
  { term: "Bandwidth", ipa: "/ˈbændwɪdθ/", zh: "精力/余力（口语指是否有空）", cat: "办公", example: "I don't have the bandwidth for this week." },
  { term: "Circle back", ipa: "/ˈsɜːkl bæk/", zh: "回头再议 / 稍后回复", cat: "办公", example: "Let's circle back on this next week." },
  { term: "Touch base", ipa: "/ˈtʌtʃ beɪs/", zh: "碰一下 / 简短沟通", cat: "办公", example: "Let's touch base after the meeting." },
  { term: "Loop in", ipa: "/luːp ɪn/", zh: "拉（某人）进来知情", cat: "办公", example: "I'll loop in the tech lead." },
  { term: "ASAP", ipa: "/ˌeɪ es eɪ ˈpiː/", zh: "尽快 as soon as possible", cat: "办公", example: "Please send the file ASAP." },
  { term: "FYI", ipa: "/ˌef waɪ ˈaɪ/", zh: "供参考 for your information", cat: "办公", example: "FYI, the meeting moved to 3 PM." },
  { term: "WFH", ipa: "/ˌdʌbljuː ef eɪtʃ/", zh: "居家办公 work from home", cat: "办公", example: "I'll be WFH tomorrow." },
  { term: "Onboarding", ipa: "/ˈɒnbɔːdɪŋ/", zh: "入职 / 上手（新人或新系统）", cat: "办公", example: "Onboarding takes about two weeks." },
  { term: "KPI", ipa: "/ˌkeɪ piː ˈaɪ/", zh: "关键绩效指标", cat: "办公", example: "Our KPI is on-time delivery." },
  { term: "Constructive feedback", ipa: "/kənˈstrʌktɪv ˈfiːdbæk/", zh: "建设性反馈", cat: "沟通", example: "Thanks for the constructive feedback." },
  { term: "Proactive", ipa: "/prəʊˈæktɪv/", zh: "主动的", cat: "沟通", example: "Be more proactive in meetings." },
  { term: "Push back", ipa: "/ˈpʊʃ bæk/", zh: "协商/推回（对某要求说缓一缓）", cat: "沟通", example: "I need to push back on the deadline." },
];

/* 听说训练素材：逐句跟读 + 语音识别比对
 * 由短到长，覆盖 ERP 与日常办公两条线 */
const DRILLS = [
  { en: "Let's kick off the meeting.", zh: "我们开始开会吧。" },
  { en: "The scope covers master data and UAT only.", zh: "范围仅覆盖主数据和 UAT。" },
  { en: "Please sign off the test results.", zh: "请签认测试结果。" },
  { en: "We enter the cutover window at eight PM.", zh: "我们晚八点进入切换窗口。" },
  { en: "I need to escalate a blocker that affects the timeline.", zh: "我需升级一个影响进度的阻塞项。" },
  { en: "Data migration is validated at one hundred percent.", zh: "数据迁移已 100% 校验通过。" },
  { en: "We're waiting on your sign-off to proceed.", zh: "我们在等您确认才能继续。" },
  { en: "The bottom line is we are ready for go-live.", zh: "一句话，我们已就绪上线。" },
  { en: "Let's align on the communication cadence before we start.", zh: "开始前我们先对齐沟通节奏。" },
  { en: "Reconciliation shows only point two percent variance.", zh: "对账差异仅 0.2%。" },
  { en: "Who owns this action item and when is it due?", zh: "这个行动项谁负责、何时到期？" },
  { en: "We'll triage the defects by severity each morning.", zh: "我们每天上午按严重度分诊缺陷。" },
  { en: "Do you have fifteen minutes to sync on the report?", zh: "能抽 15 分钟对一下报告吗？" },
  { en: "I apologize for the delay, it was on me.", zh: "延误我道歉，是我的责任。" },
  { en: "Can everyone see my screen?", zh: "大家能看到我的屏幕吗？" },
  { en: "I'd like to request a day off next Tuesday.", zh: "我想申请下周二休一天。" },
  { en: "Let's prioritize the go-live items over the extras.", zh: "把上线项优先于锦上添花项。" },
  { en: "If I may add, I think we should simplify the process.", zh: "我补充一下，流程该简化。" },
];
