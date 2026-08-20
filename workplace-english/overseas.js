/* =========================================================================
 * 海外项目 / 外企环境场景线（track:"overseas"）
 * 目标：满足在外企、跨国团队、海外 ERP 实施项目中的英语能力需求。
 * 这条线追加进主 SCENARIOS / DRILLS（在 data.js 之后、app.js 之前加载）。
 * ========================================================================= */

if (typeof SCENARIOS !== "undefined") {
  SCENARIOS.push(
    /* ===================== 海外 / 外企线 ===================== */
    {
      id: "overseas_kickoff", track: "overseas",
      title: "海外项目全球启动会", icon: "🌐", tag: "会议",
      situation: "项目涉及多国团队（如中国实施方 + 美国总部 + 印度开发），启动会用英语统一目标、时区与节奏。",
      phrases: [
        { en: "Given the time-zone spread, we'll rotate the meeting time weekly.", zh: "考虑到时区跨度，我们每周轮换会议时间。", tip: "time-zone spread = 时区跨度" },
        { en: "Let's agree on a common working language: English, please.", zh: "我们统一工作语言为英语。", tip: "common working language 很关键" },
        { en: "Can each site give a quick introduction of their team?", zh: "各地点能否简要介绍各自团队？", tip: "site = 站点/地点" },
        { en: "We'll use English for all project artifacts and emails.", zh: "所有项目交付物与邮件都用英语。", tip: "artifacts = 交付物" },
        { en: "Please share your local holidays so we can plan around them.", zh: "请告知当地假期以便排期。", tip: "plan around = 绕开/规避" },
      ],
      dialogue: [
        { speaker: "Global PM", en: "Welcome everyone to the global kickoff. Let's start with time zones.", zh: "欢迎参加全球启动会，先从时区说起。" },
        { speaker: "You", en: "Our team is in China, UTC+8. We suggest rotating the standup.", zh: "我方在中国，UTC+8，建议轮换站会时间。" },
        { speaker: "US Lead", en: "We're UTC-5. A rotating slot works for us.", zh: "我们在 UTC-5，轮换时段可以。" },
        { speaker: "You", en: "Great. We'll document the agreed cadence in the charter.", zh: "好，我们把约定的节奏写进项目章程。" },
      ],
      drill: { template: "Given the time-zone spread, we'll ___ the meeting time ___.", blanks: ["rotate", "weekly", "fix", "biweekly", "shift", "daily"] },
    },

    {
      id: "timezone", track: "overseas",
      title: "跨时区会议与时间协调", icon: "🕐", tag: "协调",
      situation: "约一个覆盖中、欧、美的会议，要平衡三时区，并说清你的时间 / 我的时间。",
      phrases: [
        { en: "Let's find a slot that works across all three regions.", zh: "我们找个三个地区都方便的时间。", tip: "slot = 时间段" },
        { en: "That would be 9 PM my time, which is tough.", zh: "那是我这边晚上 9 点，比较难。", tip: "my time = 我当地时间" },
        { en: "Can we record the session for those who can't join?", zh: "能否录像给无法参加的人？", tip: "session = 会议/场次" },
        { en: "I'll send a calendar invite with the converted times.", zh: "我会发带转换时间的日历邀请。", tip: "converted times = 换算后的时间" },
        { en: "Please confirm the cut-off time in your local time.", zh: "请确认你当地时间的截止点。", tip: "cut-off = 截止" },
      ],
      dialogue: [
        { speaker: "EU Colleague", en: "Can we meet at 3 PM CET?", zh: "我们 3 点中欧时间开会行吗？" },
        { speaker: "You", en: "That's 10 PM in China. Could we move it two hours earlier?", zh: "那是中国晚上 10 点，能提前两小时吗？" },
        { speaker: "US Colleague", en: "1 PM CET is 7 AM EST, fine for me.", zh: "中欧 1 点是美东早 7 点，我可以。" },
        { speaker: "You", en: "Let's lock 1 PM CET then, and record it.", zh: "那就定中欧 1 点，并录下来。" },
      ],
      drill: { template: "That would be ___ my time, which is ___.", blanks: ["9 PM", "tough", "early", "fine", "too late", "OK"] },
    },

    {
      id: "email_hq", track: "overseas",
      title: "写给海外总部的英文邮件", icon: "✉️", tag: "写作",
      situation: "用英语写一封给海外总部的项目周报 / 请示邮件，讲究结构、礼貌与清晰。",
      phrases: [
        { en: "I'm writing to update you on the project status.", zh: "此邮件同步项目进展。", tip: "update you on = 向你同步" },
        { en: "Please find the attached status report for this week.", zh: "请见附件本周状态报告。", tip: "please find attached = 见附件" },
        { en: "We need a decision on the scope by Friday.", zh: "周五前需就范围给个决定。", tip: "a decision on = 关于…的决定" },
        { en: "Could you kindly advise on the next steps?", zh: "能否告知下一步？", tip: "kindly advise = 烦请告知（客气）" },
        { en: "Let me know if you need any clarification.", zh: "如需澄清请告知。", tip: "clarification = 澄清" },
      ],
      dialogue: [
        { speaker: "Subject", en: "Weekly Update — ERP Rollout Phase 1", zh: "主题：周报 — ERP 上线第一阶段" },
        { speaker: "You", en: "Hi Team, I'm writing to update you on the project status.", zh: "各位好，此邮件同步项目进展。" },
        { speaker: "You", en: "We completed UAT sign-off; go-live is on track for the 20th.", zh: "我们已完成 UAT 确认，上线按计划 20 日。" },
        { speaker: "You", en: "Please flag any concerns before our Thursday call.", zh: "周四通话前如有顾虑请提出。" },
      ],
      drill: { template: "I'm writing to ___ you on the ___.", blanks: ["update", "project status", "inform", "timeline", "ask", "budget"] },
    },

    {
      id: "cross_culture", track: "overseas",
      title: "跨文化会议（与不同国家同事协作）", icon: "🤝", tag: "沟通",
      situation: "与含蓄 / 直接风格不同的文化共事，如何既表达观点又不得罪人。",
      phrases: [
        { en: "In my experience, it helps to align before deciding.", zh: "依我经验，决定前先对齐更好。", tip: "align = 对齐/达成一致" },
        { en: "I see your point, and I'd add one consideration.", zh: "我理解你的观点，再补充一点。", tip: "I see your point = 我理解你的观点" },
        { en: "Let's avoid assumptions and check with the local team.", zh: "别假设，跟当地团队确认下。", tip: "avoid assumptions = 避免假设" },
        { en: "Could we hear from the regional office first?", zh: "能否先听听区域办公室意见？", tip: "regional office = 区域办公室" },
        { en: "We respect the local way of working here.", zh: "我们尊重当地的工作方式。", tip: "local way of working = 当地工作方式" },
      ],
      dialogue: [
        { speaker: "German Colleague", en: "This plan is too slow, we must cut the timeline.", zh: "这计划太慢，必须压缩工期。" },
        { speaker: "You", en: "I see your point, and I'd add one consideration — local compliance.", zh: "我理解，再补一点——当地合规。" },
        { speaker: "Local Lead", en: "Yes, compliance will add two weeks regardless.", zh: "对，合规无论如何会多两周。" },
        { speaker: "You", en: "Then let's present both facts and decide together.", zh: "那我们把两个事实都摆出，一起定。" },
      ],
      drill: { template: "I see your point, and I'd ___ one ___.", blanks: ["add", "consideration", "raise", "concern", "note", "risk"] },
    },

    {
      id: "present_stakeholder", track: "overseas",
      title: "向海外干系人英文汇报演示", icon: "🎯", tag: "演示",
      situation: "用英语向海外高管 / 干系人做 10 分钟进展演示，结构清晰、结论先行。",
      phrases: [
        { en: "I'll keep this to ten minutes and lead with the headline.", zh: "我讲 10 分钟，先说结论。", tip: "lead with the headline = 结论先行" },
        { en: "The key message is: we are on track for go-live.", zh: "核心信息是：上线按计划。", tip: "key message = 核心信息" },
        { en: "Let me walk you through the three risks.", zh: "我带大家看下三个风险。", tip: "walk through = 过一遍" },
        { en: "I'll take questions at the end.", zh: "最后答疑。", tip: "take questions = 答疑" },
        { en: "Here's the ask: we need sign-off by Wednesday.", zh: "我的请求：周三前需确认。", tip: "here's the ask = 我的诉求是" },
      ],
      dialogue: [
        { speaker: "You", en: "Thanks for the time. I'll lead with the headline — on track.", zh: "感谢时间，我直接说结论——按计划。" },
        { speaker: "Exec", en: "Good. What are the top risks?", zh: "好，主要风险是什么？" },
        { speaker: "You", en: "Two: data quality and the cutover window.", zh: "两个：数据质量和切换窗口。" },
        { speaker: "Exec", en: "What do you need from us? You: A decision on the cutover date.", zh: "你需要我们做什么？你：切换日期的决定。" },
      ],
      drill: { template: "The key message is: we are ___ for ___.", blanks: ["on track", "go-live", "behind", "UAT", "ready", "launch"] },
    },

    {
      id: "business_trip", track: "overseas",
      title: "海外出差 / 接待", icon: "✈️", tag: "出差",
      situation: "出国拜访客户 / 总部，机场、酒店、会议、晚餐接待的英语。",
      phrases: [
        { en: "I'll be landing at Heathrow at 9 AM local time.", zh: "我当地早 9 点到希思罗。", tip: "landing at = 降落于" },
        { en: "Could you recommend a hotel near the office?", zh: "能否推荐办公室附近的酒店？", tip: "near the office = 办公室附近" },
        { en: "Let's grab dinner after the workshop.", zh: "工作坊后一起吃晚饭。", tip: "grab dinner = 随便吃个晚饭" },
        { en: "What's the dress code for the client meeting?", zh: "客户会议着装要求？", tip: "dress code = 着装要求" },
        { en: "Thanks for hosting us, we learned a lot.", zh: "感谢接待，我们收获很多。", tip: "hosting = 接待" },
      ],
      dialogue: [
        { speaker: "Host", en: "Welcome! Shall I pick you up from the hotel?", zh: "欢迎！要我去酒店接你吗？" },
        { speaker: "You", en: "That's kind, but I can take a cab to the office.", zh: "太客气了，我打车去办公室就行。" },
        { speaker: "Host", en: "No trouble. Let's meet at 9 for the workshop.", zh: "没事，9 点工作坊见。" },
        { speaker: "You", en: "Perfect. Looking forward to it.", zh: "完美，很期待。" },
      ],
      drill: { template: "Let's ___ after the ___.", blanks: ["grab dinner", "workshop", "meet", "call", "review", "session"] },
    },

    {
      id: "perf_review", track: "overseas",
      title: "和海外经理 1-on-1 / 绩效面谈", icon: "🗣️", tag: "发展",
      situation: "与海外直线经理做 1-on-1，汇报贡献、要反馈、谈发展。",
      phrases: [
        { en: "I'd like to share my highlights from this quarter.", zh: "我想分享本季度亮点。", tip: "highlights = 亮点" },
        { en: "Could you give me feedback on my delivery?", zh: "能否就我的交付给点反馈？", tip: "delivery = 交付/产出" },
        { en: "One area I want to grow is stakeholder communication.", zh: "我想提升的一点是对外沟通。", tip: "grow = 成长/提升" },
        { en: "What are the expectations for the next half?", zh: "下半年的期望是什么？", tip: "expectations = 期望" },
        { en: "I appreciate the candid input, thank you.", zh: "感谢坦诚的意见。", tip: "candid = 坦诚的" },
      ],
      dialogue: [
        { speaker: "Manager", en: "How do you feel about the rollout?", zh: "你感觉这次上线怎么样？" },
        { speaker: "You", en: "Positive overall; I'd like feedback on my facilitation.", zh: "总体积极，想就我的引导要些反馈。" },
        { speaker: "Manager", en: "You did well; speak up a bit earlier next time.", zh: "做得不错，下次早点发声。" },
        { speaker: "You", en: "Noted, I'll be more proactive.", zh: "记下了，我会更主动。" },
      ],
      drill: { template: "Could you give me ___ on my ___?", blanks: ["feedback", "delivery", "input", "timeline", "advice", "approach"] },
    },

    {
      id: "conference_call", track: "overseas",
      title: "英文电话 / 视频会议礼仪", icon: "📞", tag: "会议",
      situation: "大型电话会，听不清、要发言、要静音、要确认行动项的英语。",
      phrases: [
        { en: "Can you hear me clearly? I'm on a weak connection.", zh: "能听清吗？我信号弱。", tip: "weak connection = 信号弱" },
        { en: "Let me put myself on mute when I'm not speaking.", zh: "我不说话时静音。", tip: "on mute = 静音" },
        { en: "Sorry, could you repeat that, please?", zh: "抱歉，能重复一下吗？", tip: "repeat = 重复" },
        { en: "To recap, the action item is mine by Friday.", zh: "重申下，行动项是我的，周五前。", tip: "recap = 重申/回顾" },
        { en: "Let's take this offline and follow up by email.", zh: "这事我们线下跟进，邮件确认。", tip: "take offline = 线下处理" },
      ],
      dialogue: [
        { speaker: "You", en: "Can everyone hear me? I just joined.", zh: "大家能听到吗？我刚进会。" },
        { speaker: "Chair", en: "Yes, you're clear. Go ahead.", zh: "能，很清楚，请讲。" },
        { speaker: "You", en: "Sorry, could you repeat the deadline?", zh: "抱歉，能重复下截止时间吗？" },
        { speaker: "Chair", en: "It's the 15th, COB Berlin time.", zh: "15 号，柏林时间下班前。" },
      ],
      drill: { template: "Sorry, could you ___ that, please?", blanks: ["repeat", "deadline", "clarify", "point", "confirm", "explain"] },
    },

    {
      id: "doc_writing", track: "overseas",
      title: "英文文档写作（BRD / Status Report / Spec）", icon: "📝", tag: "写作",
      situation: "写英文需求文档、状态报告、规格说明，讲究结构、术语准确。",
      phrases: [
        { en: "The BRD defines the scope and the acceptance criteria.", zh: "BRD 定义范围与验收标准。", tip: "BRD = 业务需求文档" },
        { en: "Please review section 3 and leave your comments.", zh: "请审第 3 节并留意见。", tip: "leave comments = 留批注" },
        { en: "The status report highlights three open risks.", zh: "状态报告突出三个未决风险。", tip: "open risks = 未决风险" },
        { en: "We use a standard template for all specs.", zh: "所有规格都用标准模板。", tip: "standard template = 标准模板" },
        { en: "Attach the evidence to support the change request.", zh: "附上支持变更请求的证据。", tip: "evidence = 证据" },
      ],
      dialogue: [
        { speaker: "You", en: "I've drafted the BRD; please review section 3.", zh: "我起草了 BRD，请审第 3 节。" },
        { speaker: "Reviewer", en: "Looks good, but the acceptance criteria are vague.", zh: "不错，但验收标准含糊。" },
        { speaker: "You", en: "I'll tighten them with measurable thresholds.", zh: "我会用可量化阈值收紧。" },
        { speaker: "Reviewer", en: "Great, then we can sign off.", zh: "好，那就可以签了。" },
      ],
      drill: { template: "The ___ defines the ___ and the ___.", blanks: ["BRD", "scope", "acceptance criteria", "spec", "requirements", "plan"] },
    },

    {
      id: "negotiation", track: "overseas",
      title: "商务谈判 / 合同条款沟通", icon: "⚖️", tag: "谈判",
      situation: "与海外客户 / 供应商谈范围、价格、工期、责任。",
      phrases: [
        { en: "We can accommodate that, but it shifts the timeline.", zh: "我们能接受，但会挪动工期。", tip: "accommodate = 接受/通融" },
        { en: "Let's put the assumptions in writing to avoid gaps.", zh: "把假设写下来，避免遗漏。", tip: "in writing = 书面" },
        { en: "That's outside the agreed scope, it's a change request.", zh: "这超出约定范围，属变更。", tip: "outside the scope = 范围外" },
        { en: "Can we meet in the middle on the price?", zh: "价格上能否折中？", tip: "meet in the middle = 各让一步" },
        { en: "We need a clear SLA before signing.", zh: "签约前需明确 SLA。", tip: "SLA = 服务级别协议" },
      ],
      dialogue: [
        { speaker: "Client", en: "We want the extra module included at no cost.", zh: "我们希望免费加这个模块。" },
        { speaker: "You", en: "That's outside the agreed scope; it's a change request.", zh: "这超出约定范围，属变更。" },
        { speaker: "Client", en: "Understood. What's the impact on cost?", zh: "理解，对成本有何影响？" },
        { speaker: "You", en: "I'll send a formal estimate by Monday.", zh: "我周一发正式估价。" },
      ],
      drill: { template: "That's outside the ___ scope, it's a ___.", blanks: ["agreed", "change request", "original", "variation", "contract", "new item"] },
    }
  );
}

if (typeof DRILLS !== "undefined") {
  DRILLS.push(
    { en: "Given the time-zone spread, we'll rotate the meeting time weekly.", zh: "考虑到时区跨度，我们每周轮换会议时间。" },
    { en: "I'm writing to update you on the project status.", zh: "此邮件同步项目进展。" },
    { en: "The key message is: we are on track for go-live.", zh: "核心信息是：上线按计划。" },
    { en: "Can you hear me clearly? I'm on a weak connection.", zh: "能听清吗？我信号弱。" },
    { en: "Let's put the assumptions in writing to avoid gaps.", zh: "把假设写下来，避免遗漏。" },
    { en: "We can accommodate that, but it shifts the timeline.", zh: "我们能接受，但会挪动工期。" },
    { en: "Could you give me feedback on my delivery?", zh: "能否就我的交付给点反馈？" },
    { en: "Please confirm the cut-off time in your local time.", zh: "请确认你当地时间的截止点。" }
  );
}
