/* =========================================================================
 * L5 自由输出 — 即兴表达 + 角色扮演
 * 即兴表达 IMPROMPTU：给话题→逼自己说 1 分钟→回收关键词反馈
 *   topic 话题 / prompt 引导（中文）/ tip 结构提示 / keywords 期望出现的关键词
 * 角色扮演 ROLEPLAY：你演中方 PM，系统演对方
 *   you 你的角色 / partner 对方角色
 *   turns[].partner 对方台词（可听）/ expect 你要说的要点 / suggest 示范回答
 * ========================================================================= */

const IMPROMPTU = [
  { id: "risk", topic: "Describe the biggest risk in your current project",
    prompt: "用英语说 1 分钟：你当前项目最大的风险是什么、影响多大、你打算怎么应对。",
    tip: "结构：Risk → Impact → Mitigation。先抛结论，再讲影响，最后给方案。",
    keywords: ["risk", "impact", "delay", "mitigation", "plan", "fallback", "escalate"] },
  { id: "stakeholder", topic: "How do you keep stakeholders informed",
    prompt: "用英语说 1 分钟：你如何让干系人持续知情、不被突然 surprise。",
    tip: "结构：Channel → Frequency → Escalation。沟通渠道、频率、何时升级。",
    keywords: ["weekly", "report", "email", "meeting", "stakeholder", "update", "transparent"] },
  { id: "difficult-client", topic: "Handling a difficult client request",
    prompt: "用英语说 1 分钟：客户提了一个不合理/超范围的要求，你怎么处理。",
    tip: "结构：Acknowledge → Clarify → Boundaries。先接住情绪，再澄清，再划边界。",
    keywords: ["understand", "scope", "clarify", "timeline", "compromise", "priority", "agree"] },
  { id: "golive", topic: "Explain your go-live plan in 1 minute",
    prompt: "用英语说 1 分钟：向高管解释你的系统上线切换计划。",
    tip: "结构：Cutover window → Rollback → Comms。切换窗口、回退方案、沟通。",
    keywords: ["cutover", "weekend", "rollback", "backup", "test", "sign-off", "communication"] },
  { id: "scope-creep", topic: "Stopping scope creep without offending",
    prompt: "用英语说 1 分钟：怎么在不惹毛客户的前提下，刹住范围蔓延。",
    tip: "结构：Log it → Impact → Change control。先记下来，再讲影响，走变更流程。",
    keywords: ["log", "track", "impact", "change", "request", "timeline", "budget"] },
  { id: "lessons", topic: "Lessons learned from a failed milestone",
    prompt: "用英语说 1 分钟：某个里程碑没达成，你复盘到的教训是什么。",
    tip: "结构：What went wrong → Why → What we changed。错了什么、为什么、改了啥。",
    keywords: ["missed", "root", "cause", "process", "improve", "communication", "learned"] },
];

const ROLEPLAY = [
  {
    id: "risk-escalation",
    title: "向客户 CIO 升级严重风险",
    you: "中方 PM",
    partner: "客户 CIO（美方）",
    turns: [
      { partner: "Hi, how is the data migration going?", expect: "简要说明进展（80% 主数据已迁）", suggest: "We are on track; about eighty percent of the master data is already migrated." },
      { partner: "Any concerns I should know about?", expect: "指出遗留数据质量风险，可能延误 UAT", suggest: "We found a data quality issue in the legacy records, which may delay the UAT start." },
      { partner: "That sounds serious. What do you propose?", expect: "给出缓解：先清洗、设缓冲、升级处理", suggest: "We will run a cleansing pass this week and add a buffer; if needed, we escalate to the steering committee." },
    ],
  },
  {
    id: "scope-nego",
    title: "和海外直线经理谈范围",
    you: "中方 PM",
    partner: "海外交付负责人（英方）",
    turns: [
      { partner: "The client wants an extra report by Friday. Can we fit it in?", expect: "先接住、再评估影响", suggest: "I understand it is important; let me check the impact on the current plan first." },
      { partner: "How bad is the impact?", expect: "说明会挤压测试时间", suggest: "It would cut two days from the UAT preparation, which raises our go-live risk." },
      { partner: "So what do you recommend?", expect: "建议走变更或排期后置", suggest: "I recommend logging it as a change request and scheduling it right after go-live." },
    ],
  },
  {
    id: "uat-issue",
    title: "和业务用户谈 UAT 缺陷",
    you: "中方 PM",
    partner: "关键业务用户（印方）",
    turns: [
      { partner: "The sales order screen keeps throwing an error. I cannot save.", expect: "共情并确认已记录", suggest: "I am sorry for the blocker; we have logged it as a high-priority defect." },
      { partner: "When can this be fixed?", expect: "给出修复与重测时间", suggest: "Development is tracing the root cause now; we expect a fix and re-test by tomorrow morning." },
      { partner: "Okay, keep me posted.", expect: "承诺同步并收尾", suggest: "Sure, I will update you as soon as the test case passes. Thank you for the detail." },
    ],
  },
  {
    id: "cross-tz",
    title: "和印度开发队长跨时区同步",
    you: "中方 PM",
    partner: "India Dev Lead",
    turns: [
      { partner: "Good morning. Shall we sync on the open defects?", expect: "确认议程与时间", suggest: "Morning. Let us review the top three defects and the owners for each." },
      { partner: "The IDoc issue is still open. What is blocking us?", expect: "说明卡在 Basis/防火墙", suggest: "Basis is checking a firewall rule; we should have a fix after they restart the service." },
      { partner: "Please share the status in the daily mail.", expect: "答应写日报并抄送", suggest: "Agreed, I will send the daily status and loop in the onshore lead." },
    ],
  },
  {
    id: "perf-1on1",
    title: "和海外经理做绩效 1-on-1",
    you: "中方 PM",
    partner: "Overseas Delivery Manager（美方）",
    turns: [
      { partner: "How do you feel the project is going?", expect: "客观讲进展与卡点", suggest: "Overall on track; the main challenge is cross-timezone coordination with the offshore team." },
      { partner: "What support do you need from me?", expect: "提出具体支持请求", suggest: "I would appreciate a clearer decision channel with the client to reduce escalations." },
      { partner: "Good. Let us set one actionable goal for next quarter.", expect: "给一个可量化目标", suggest: "My goal is to cut change-request lead time by thirty percent through a tighter intake process." },
    ],
  },
];
