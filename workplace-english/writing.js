/* =========================================================================
 * L6 专业纵深 + 长文写作
 * 技术深挖 TECH_TALK：和 Basis / ABAP / 接口 / 财务凭证流 等的专业对话句型
 *   title 主题 / intro 一句话 / phrases[{en, zh}]
 * 长文模板 WRITING_TEMPLATES：可直接套用的英文写作骨架
 *   title 标题 / desc 用途 / sections[{h 段落标题, lines 要点}]
 *   sample 可填空的完整模板（【】为占位符）/ bank 高频句型库
 * ========================================================================= */

const TECH_TALK = [
  {
    id: "basis",
    title: "和 Basis 聊服务器 / 传输 / 权限",
    intro: "实施里最常和 Basis 打交道的几类问题：传输失败、性能、授权。",
    phrases: [
      { en: "The transport request is stuck in status 'Import Queue'.", zh: "传输请求卡在『导入队列』状态了。" },
      { en: "Can you check the gateway timeout between the two systems?", zh: "能查一下两个系统之间的网关超时吗？" },
      { en: "We need to schedule a server restart during the cutover window.", zh: "我们需要在切换窗口内安排一次服务器重启。" },
      { en: "Please assign the authorization role to the UAT testers.", zh: "请把授权角色分配给 UAT 测试人员。" },
      { en: "The background job failed with a short dump; logs are attached.", zh: "后台作业因 short dump 失败了，日志已附上。" },
      { en: "Can we increase the work process to handle the batch load?", zh: "能否增加工作进程以扛住批处理负载？" },
    ],
  },
  {
    id: "abap",
    title: "和 ABAP 聊增强 / BAdI / 接口开发",
    intro: "讲清『要改什么、为什么、约束是什么』，开发才不返工。",
    phrases: [
      { en: "We need a user-exit to validate the pricing before save.", zh: "我们需要在保存前用一个用户出口校验定价。" },
      { en: "Please implement this as a BAdI, not a hard enhancement.", zh: "请做成 BAdI，而不是硬增强。" },
      { en: "The logic should only trigger for company code CN01.", zh: "这段逻辑只应在公司代码 CN01 下触发。" },
      { en: "Can you add a trace so we can reproduce the error?", zh: "能加个 trace 方便我们复现错误吗？" },
      { en: "We must avoid modifying the standard table directly.", zh: "我们必须避免直接改标准表。" },
      { en: "Please wrap the custom code in a try-catch and log the exception.", zh: "请把自定义代码包进 try-catch 并记录异常。" },
    ],
  },
  {
    id: "interface",
    title: "讲接口：IDoc / REST / 中间件",
    intro: "对外沟通接口方案时的核心句型。",
    phrases: [
      { en: "We use IDoc for the asynchronous master-data replication.", zh: "主数据异步复制我们用 IDoc。" },
      { en: "The REST endpoint expects a JSON payload with these fields.", zh: "这个 REST 接口期望一个包含这些字段的 JSON 报文。" },
      { en: "We need a retry mechanism in case the target system is down.", zh: "目标系统宕机时我们需要重试机制。" },
      { en: "Latency must stay under two seconds for the real-time call.", zh: "实时调用的延迟必须控制在两秒以内。" },
      { en: "Let us define the contract before we start the build.", zh: "开发前我们先把接口契约定下来。" },
      { en: "The middleware maps the field and transforms the format.", zh: "中间件负责字段映射和格式转换。" },
    ],
  },
  {
    id: "docflow",
    title: "讲财务凭证流（Document Flow）",
    intro: "和客户 / 关键用户解释业务流程如何串成凭证。",
    phrases: [
      { en: "The purchase order triggers a goods receipt upon delivery.", zh: "采购订单在收货时触发一张物料凭证。" },
      { en: "The invoice receipt creates the AP document in FI.", zh: "发票校验会在 FI 里生成应付账款凭证。" },
      { en: "Three-way matching ensures PO, GR, and invoice align.", zh: "三单匹配确保采购订单、收货、发票三方一致。" },
      { en: "The accounting document is the final posting to the ledger.", zh: "会计凭证是过账到总账的最终凭据。" },
      { en: "If the match fails, the invoice is blocked for payment.", zh: "匹配失败时，发票会被冻结付款。" },
    ],
  },
  {
    id: "config",
    title: "配置 vs 开发（定制边界）",
    intro: "在方案评审里讲清『能配置就别开发』的原则。",
    phrases: [
      { en: "This requirement can be met by standard configuration.", zh: "这个需求用标准配置就能满足。" },
      { en: "Customization should be the last resort, not the default.", zh: "定制开发应是最后手段，而非默认选项。" },
      { en: "A Z-report is acceptable, but avoid modifying the standard logic.", zh: "自建报表可以，但别改标准逻辑。" },
      { en: "Let us quantify the effort before deciding build versus buy.", zh: "决定自研还是外购前，先量化工作量。" },
      { en: "We document every enhancement in the custom object register.", zh: "我们在增强对象清单里登记每一个开发。" },
    ],
  },
];

const WRITING_TEMPLATES = [
  {
    id: "weekly",
    title: "项目周报 (Weekly Status Report)",
    desc: "固定结构，海外干系人最爱『结论先行 + 红黄绿』。",
    sections: [
      { h: "1. Executive Summary", lines: ["Overall status: Green / Yellow / Red", "Top 1–2 messages for leadership"] },
      { h: "2. Progress This Week", lines: ["Key deliverables completed"] },
      { h: "3. Risks & Issues", lines: ["Risk, impact, owner, mitigation"] },
      { h: "4. Plan Next Week", lines: ["Upcoming milestones and owners"] },
      { h: "5. Requests / Blockers", lines: ["Decisions or inputs needed from stakeholders"] },
    ],
    sample:
`Subject: Weekly Status Report – 【Project Name】 – 【Date】

1. Executive Summary
Overall status: 【Green / Yellow / Red】.
This week we 【one-line headline, e.g. completed UAT environment setup】.

2. Progress This Week
- 【Deliverable 1】 – done by 【owner】
- 【Deliverable 2】 – done by 【owner】

3. Risks & Issues
- 【Risk】 | Impact: 【】 | Owner: 【】 | Mitigation: 【】

4. Plan Next Week
- 【Milestone】 – target 【date】 – owner 【】

5. Requests / Blockers
- We need 【decision / resource】 from 【stakeholder】 by 【date】.`,
    bank: [
      "Overall status is Yellow due to a slip in the test schedule.",
      "We are on track to meet the cutover date.",
      "Blocked on client sign-off for the interface spec.",
    ],
  },
  {
    id: "change",
    title: "变更请求 (Change Request)",
    desc: "范围蔓延的刹车片：任何额外需求都走它。",
    sections: [
      { h: "1. Background", lines: ["Why the change is raised"] },
      { h: "2. Description", lines: ["What exactly changes"] },
      { h: "3. Impact", lines: ["Schedule / cost / scope / quality"] },
      { h: "4. Recommendation", lines: ["Approve / reject / defer"] },
    ],
    sample:
`Change Request: 【CR-XXX】 – 【Short Title】

1. Background
【Who raised it and why, e.g. business user needs an extra report for month-end.】

2. Description
【Precise scope of the change. Keep it measurable.】

3. Impact
- Schedule: 【+X days】
- Cost: 【+Y】
- Scope: 【added / modified】
- Quality risk: 【Low / Medium / High】

4. Recommendation
We recommend 【approve / reject / defer to phase 2】.
Approval required from: 【sponsor / PMO】 by 【date】.`,
    bank: [
      "This change is out of the agreed baseline scope.",
      "Deferring reduces go-live risk significantly.",
      "Approve with a revised milestone committed to the client.",
    ],
  },
  {
    id: "minutes",
    title: "会议纪要 (Meeting Minutes)",
    desc: "记『决议 + 行动项（谁/何时）』，别记流水账。",
    sections: [
      { h: "1. Attendees & Date", lines: ["Who, when, where"] },
      { h: "2. Decisions", lines: ["What was agreed"] },
      { h: "3. Action Items", lines: ["Owner + due date for each"] },
      { h: "4. Next Meeting", lines: ["Time and focus"] },
    ],
    sample:
`Meeting Minutes – 【Topic】 – 【Date】

Attendees: 【list】.
1. Decisions
- 【Decision 1】
- 【Decision 2】

2. Action Items
| Item | Owner | Due |
| 【task】 | 【name】 | 【date】 |

3. Next Meeting
【Date / time】 – focus: 【】.`,
    bank: [
      "Action item assigned with a hard due date.",
      "Decision logged and communicated to all stakeholders.",
      "No open blockers reported at this time.",
    ],
  },
  {
    id: "rfp",
    title: "RFP 应答片段 (RFP Response)",
    desc: "投标/应标时讲清『我们怎么做、为什么行』。",
    sections: [
      { h: "1. Understanding", lines: ["Show you get their pain"] },
      { h: "2. Approach", lines: ["Methodology / phases"] },
      { h: "3. Differentiators", lines: ["Why us"] },
    ],
    sample:
`Response to 【RFP Section X – Topic】

1. Understanding
We understand your challenge is 【pain point, e.g. fragmented master data across sites】.

2. Approach
Our methodology follows a phased rollout:
- Phase 1: 【discovery & gap analysis】
- Phase 2: 【build & configure】
- Phase 3: 【UAT & cutover】

3. Differentiators
- 【Reusable accelerators shorten build by ~30%】
- 【Local compliance packaged for CN entities】`,
    bank: [
      "Our template-based approach reduces build effort.",
      "We provide a dedicated onsite lead during cutover.",
      "Previous go-live delivered on the committed date.",
    ],
  },
  {
    id: "golive",
    title: "上线通知 (Go-Live Communication)",
    desc: "上线前后给全员/客户的沟通模板，稳定军心。",
    sections: [
      { h: "1. What & When", lines: ["System, cutover window"] },
      { h: "2. Impact", lines: ["What users should expect"] },
      { h: "3. Support", lines: ["Where to get help"] },
    ],
    sample:
`Go-Live Announcement – 【System / Module】

1. What & When
【New ERP module】 goes live on 【date】 during the window 【start – end (timezone)】.

2. Impact
- During cutover, 【the old system is frozen / read-only】.
- From 【date】, please log all transactions in the new system.

3. Support
- Issues: contact 【helpdesk / war-room】 at 【channel】.
- A hypercare team is on standby for 【2 weeks】.

Thank you for your cooperation during this transition.`,
    bank: [
      "Hypercare is in place for the first two weeks.",
      "Please stop posting in the legacy system after cutover.",
      "Report any anomaly to the war-room immediately.",
    ],
  },
];
