/* =========================================================================
 * L4 听力沉浸 — 真实语速 + 听写填空 + 听力理解
 * 说明：浏览器 TTS 默认是标准美音；可用「口音」切换（需浏览器装了对应语音）。
 *       语速提供 慢/正常/快 三档，模拟真人开会语速。
 * 每条：title 标题 / level 难度 / accent 模拟口音 / accentNote 说明
 *       text 听力原文（约 70–100 词）/ gaps 听写空（word 填空词 + hint 提示）
 *       questions 理解题（options 选项 + answer 正确项下标）
 * ========================================================================= */

const LISTENING = [
  {
    id: "rollout-update",
    title: "ERP 周会进展同步",
    level: "B1",
    accent: "US",
    accentNote: "模拟美方项目经理在周会上快速过进展。",
    text: "Hi team, here is the weekly update on the ERP rollout. The data migration is on track, and we have completed about eighty percent of the master data. However, we found a quality issue in the legacy records. The UAT phase will start next Monday as planned. Please review the test scripts before the weekend. Let me know if you have any blockers.",
    gaps: [
      { word: "rollout", hint: "n. 上线 / 推广" },
      { word: "migration", hint: "n. 迁移" },
      { word: "quality", hint: "n. 质量" },
      { word: "legacy", hint: "adj. 遗留的（系统/数据）" },
      { word: "blockers", hint: "n. 阻塞项 / 卡点" },
    ],
    questions: [
      { q: "How much master data has been migrated?", options: ["About forty percent", "About eighty percent", "One hundred percent"], answer: 1 },
      { q: "When will the UAT phase start?", options: ["Next Monday", "This weekend", "Last Friday"], answer: 0 },
      { q: "What problem was found in the records?", options: ["A security breach", "A quality issue", "A license error"], answer: 1 },
    ],
  },
  {
    id: "cross-tz",
    title: "跨时区会议协调",
    level: "B1",
    accent: "UK",
    accentNote: "模拟英方协调人在清晨会议上的安排。",
    text: "Thanks for joining this early call. Since the team in Bangalore is three hours behind, we should record the session for anyone who cannot attend. The design workshop is scheduled for Thursday, and the German counterpart will present the integration approach. We need a clear action list by end of day. Please confirm your availability for the next sync.",
    gaps: [
      { word: "Bangalore", hint: "n. 班加罗尔（印度IT重镇）" },
      { word: "record", hint: "v. 录制" },
      { word: "integration", hint: "n. 集成" },
      { word: "counterpart", hint: "n. 对应方 / 对方同事" },
      { word: "availability", hint: "n. 可参与的时间" },
    ],
    questions: [
      { q: "Why should the session be recorded?", options: ["For training new hires", "For those who cannot attend", "For the client contract"], answer: 1 },
      { q: "Who will present the integration approach?", options: ["The US team", "The German counterpart", "The Indian developers"], answer: 1 },
    ],
  },
  {
    id: "basis-transport",
    title: "和 Basis 排查传输故障",
    level: "B2",
    accent: "US",
    accentNote: "模拟技术站会里汇报传输失败的原因。",
    text: "The transport request failed again this morning. Basis checked the server and found the gateway timeout. We suspect the network firewall is blocking the connection between the two systems. The background job did not finish, so no IDoc was generated. Please restart the service and monitor the logs for the next hour.",
    gaps: [
      { word: "transport", hint: "n. 传输（请求）" },
      { word: "gateway", hint: "n. 网关" },
      { word: "firewall", hint: "n. 防火墙" },
      { word: "IDoc", hint: "n. 中间文档（SAP 接口格式）" },
      { word: "logs", hint: "n. 日志" },
    ],
    questions: [
      { q: "What caused the transport failure?", options: ["A gateway timeout", "A wrong password", "A missing license"], answer: 0 },
      { q: "What should be done next?", options: ["Restart the service and watch logs", "Cancel the project", "Call the client"], answer: 0 },
      { q: "Why was no IDoc generated?", options: ["The job finished early", "The background job did not finish", "The firewall was open"], answer: 1 },
    ],
  },
  {
    id: "client-escalation",
    title: "向指导委员会升级风险",
    level: "B2",
    accent: "US",
    accentNote: "模拟你向客户 steering committee 升级严重风险。",
    text: "We need to escalate a critical risk to the steering committee. The third-party interface is unstable and caused two hours of downtime yesterday. The business users cannot post invoices, which blocks the month-end closing. I recommend we activate the fallback process and assign a senior engineer. Can we get a decision by this afternoon?",
    gaps: [
      { word: "escalate", hint: "v. 升级（上报）" },
      { word: "interface", hint: "n. 接口" },
      { word: "downtime", hint: "n. 停机 / 不可用时间" },
      { word: "invoices", hint: "n. 发票" },
      { word: "fallback", hint: "n. 回退 / 备选方案" },
    ],
    questions: [
      { q: "What blocked the month-end closing?", options: ["Users cannot post invoices", "The server crashed fully", "The budget was cut"], answer: 0 },
      { q: "What does the speaker recommend?", options: ["Cancel the project", "Activate the fallback and assign an engineer", "Wait until next week"], answer: 1 },
    ],
  },
  {
    id: "uat-defect",
    title: "UAT 缺陷讨论",
    level: "B2",
    accent: "IN",
    accentNote: "模拟印方开发在 UAT 缺陷会上的汇报（语速偏快）。",
    text: "The UAT cycle identified several defects in the order-to-cash flow. The most severe one prevents the customer from saving the sales order. Development reproduced the error and traced it to a wrong pricing condition. A fix is in progress and should be deployed to the test system tonight. We will re-run the test case tomorrow morning.",
    gaps: [
      { word: "defects", hint: "n. 缺陷 / bug" },
      { word: "severe", hint: "adj. 严重的" },
      { word: "traced", hint: "v. 追溯 / 定位" },
      { word: "deployed", hint: "v. 部署" },
      { word: "rerun", hint: "v. 重跑 (re-run)" },
    ],
    questions: [
      { q: "Which flow had defects?", options: ["Hire-to-retire", "Order-to-cash", "Plan-to-produce"], answer: 1 },
      { q: "What was the root cause of the severe defect?", options: ["A network outage", "A wrong pricing condition", "A missing license"], answer: 1 },
      { q: "When will the test case be re-run?", options: ["Tonight", "Tomorrow morning", "Next week"], answer: 1 },
    ],
  },
  {
    id: "vendor-nego",
    title: "供应商商务谈判",
    level: "C1",
    accent: "US",
    accentNote: "模拟你和软件供应商谈价格与条款。",
    text: "We appreciate your proposal, but the license fee exceeds our budget for this quarter. If you can include the training and the annual support, we might sign the contract earlier. Could you offer a volume discount for the multi-site rollout? We also need a clear service-level agreement with penalties. Let us share the draft terms by Friday.",
    gaps: [
      { word: "license", hint: "n. 许可证 / 授权" },
      { word: "training", hint: "n. 培训" },
      { word: "discount", hint: "n. 折扣" },
      { word: "agreement", hint: "n. 协议" },
      { word: "draft", hint: "adj. 草稿的" },
    ],
    questions: [
      { q: "What exceeds the budget?", options: ["The license fee", "The travel cost", "The hardware"], answer: 0 },
      { q: "What does the buyer ask for besides a discount?", options: ["A clear SLA with penalties", "Free hardware", "A new logo"], answer: 0 },
    ],
  },
];
