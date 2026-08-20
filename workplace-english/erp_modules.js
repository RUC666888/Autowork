/* =========================================================================
 * ERP 各模块英语词典
 * 覆盖主流 ERP（以 SAP 体系为主）14 个核心模块。
 * 每个模块：abbr 缩写 / full 英文全称 / zh 中文名 / icon / intro 一句话定位
 *           terms  核心术语（term 英文 / ipa 音标 / zh 中文 / example 例句）
 *           phrases 实施/ workshop 常用英语句（en / zh）
 * 用途：查词、背术语发音、学模块实施的英语表达。可与「口语场景库」配合刷。
 * ========================================================================= */

const ERP_MODULES = [
  /* ---------------- FI 财务会计 ---------------- */
  {
    id: "fi", abbr: "FI", full: "Financial Accounting", zh: "财务会计", icon: "💰",
    intro: "记录企业所有对外交易（总账、应收、应付、资产），对外出具法定财务报表。",
    terms: [
      { term: "General Ledger", ipa: "/ˈdʒenrəl ˈledʒər/", zh: "总账", example: "All postings eventually flow to the general ledger." },
      { term: "Accounts Payable", ipa: "/əˈkaʊnts ˈpeɪəbl/", zh: "应付账款", example: "AP verifies the invoice before payment is released." },
      { term: "Accounts Receivable", ipa: "/əˈkaʊnts rɪˈsiːvəbl/", zh: "应收账款", example: "AR tracks money owed by customers." },
      { term: "Fixed Asset", ipa: "/fɪkst ˈæset/", zh: "固定资产", example: "Depreciation of fixed assets is posted monthly." },
      { term: "Reconciliation", ipa: "/ˌrekənsɪliˈeɪʃn/", zh: "对账", example: "We run bank reconciliation at month-end." },
      { term: "Posting", ipa: "/ˈpoʊstɪŋ/", zh: "过账", example: "This journal entry is a manual posting." },
      { term: "Fiscal Year", ipa: "/ˈfɪskl jɪr/", zh: "会计年度", example: "The fiscal year closes in December." },
      { term: "Trial Balance", ipa: "/ˈtraɪəl ˈbæləns/", zh: "试算平衡表", example: "The trial balance must zero out before closing." },
    ],
    phrases: [
      { en: "We need to reconcile the sub-ledger with the general ledger before closing.", zh: "结账前需将明细账与总账对账。" },
      { en: "Please post the journal entry to the correct cost center.", zh: "请把凭证过账到正确的成本中心。" },
      { en: "The AR aging report shows several overdue invoices.", zh: "应收账款账龄表显示多张逾期发票。" },
      { en: "We'll run the year-end closing according to the fiscal calendar.", zh: "我们将按会计日历做年结。" },
      { en: "Can you explain the accounting treatment for this transaction?", zh: "能解释这笔交易的会计处理吗？" },
    ],
  },

  /* ---------------- CO 管理会计 ---------------- */
  {
    id: "co", abbr: "CO", full: "Controlling", zh: "管理会计", icon: "📊",
    intro: "面向内部管理的成本核算与控制（成本中心、利润中心、产品成本、获利分析）。",
    terms: [
      { term: "Cost Center", ipa: "/kɔːst ˈsentər/", zh: "成本中心", example: "Each department is a cost center." },
      { term: "Profit Center", ipa: "/ˈprɑːfɪt ˈsentər/", zh: "利润中心", example: "The business unit acts as a profit center." },
      { term: "Overhead", ipa: "/ˈoʊvərhed/", zh: "间接费用 / 制造费用", example: "Overhead is allocated monthly." },
      { term: "Cost Element", ipa: "/kɔːst ˈelɪmənt/", zh: "成本要素", example: "Primary cost elements map to GL accounts." },
      { term: "Activity Type", ipa: "/ækˈtɪvəti taɪp/", zh: "作业类型", example: "Activity types drive internal allocation." },
      { term: "Variance", ipa: "/ˈveriəns/", zh: "差异", example: "We analyze production variance every month." },
      { term: "Margin", ipa: "/ˈmɑːrdʒɪn/", zh: "毛利 / 边际", example: "The contribution margin improved this quarter." },
      { term: "Allocation", ipa: "/ˌæləˈkeɪʃn/", zh: "分摊", example: "Cost allocation follows the driver." },
    ],
    phrases: [
      { en: "Let's allocate the overhead to the relevant cost centers.", zh: "我们把制造费用分摊到相关成本中心。" },
      { en: "The actual cost variance exceeds our tolerance.", zh: "实际成本差异超出容差。" },
      { en: "Please maintain the activity prices before the planning run.", zh: "计划运行前请维护作业价格。" },
      { en: "The profit center report shows a declining margin.", zh: "利润中心报表显示毛利下滑。" },
      { en: "We use standard cost for product costing.", zh: "我们用标准成本做产品成本核算。" },
    ],
  },

  /* ---------------- MM 物料管理 ---------------- */
  {
    id: "mm", abbr: "MM", full: "Materials Management", zh: "物料管理", icon: "📦",
    intro: "采购、库存与发票校验的核心模块（物料主数据、采购、收货、库存）。",
    terms: [
      { term: "Material Master", ipa: "/məˈtɪriəl ˈmæstər/", zh: "物料主数据", example: "The material master holds purchasing views." },
      { term: "Purchase Order", ipa: "/ˈpɜːrtʃəs ˈɔːrdər/", zh: "采购订单", example: "Release the PO after approval." },
      { term: "Goods Receipt", ipa: "/ɡʊdz rɪˈsiːt/", zh: "收货", example: "Post the goods receipt upon delivery." },
      { term: "Invoice Verification", ipa: "/ˈɪnvɔɪs ˌverɪfɪˈkeɪʃn/", zh: "发票校验", example: "IR compares PO, GR and invoice." },
      { term: "Stock Transfer", ipa: "/stɑːk ˈtrænsfɜːr/", zh: "库存转储", example: "Stock transfer between plants needs a step." },
      { term: "Vendor", ipa: "/ˈvendər/", zh: "供应商", example: "The vendor master needs a bank account." },
      { term: "Requisition", ipa: "/ˌrekwɪˈzɪʃn/", zh: "采购申请", example: "Create a PR before the PO." },
      { term: "Batch", ipa: "/bætʃ/", zh: "批次", example: "Track the material by batch for traceability." },
    ],
    phrases: [
      { en: "Please raise a purchase requisition for the spare parts.", zh: "请为备件创建采购申请。" },
      { en: "We post a goods receipt against the open PO.", zh: "我们对未结采购订单做收货。" },
      { en: "Three-way match failed during invoice verification.", zh: "发票校验时三单匹配失败。" },
      { en: "The material master is missing the purchasing view.", zh: "物料主数据缺采购视图。" },
      { en: "Run the stock overview to check available quantity.", zh: "跑库存概览看可用数量。" },
    ],
  },

  /* ---------------- SD 销售与分销 ---------------- */
  {
    id: "sd", abbr: "SD", full: "Sales & Distribution", zh: "销售与分销", icon: "🛒",
    intro: "从询价、订单、发货到开票的端到端销售流程。",
    terms: [
      { term: "Sales Order", ipa: "/seɪlz ˈɔːrdər/", zh: "销售订单", example: "The SO triggers the delivery." },
      { term: "Quotation", ipa: "/kwoʊˈteɪʃn/", zh: "报价", example: "Send the quotation before the contract." },
      { term: "Delivery", ipa: "/dɪˈlɪvəri/", zh: "交货 / 发货", example: "Create the outbound delivery today." },
      { term: "Billing", ipa: "/ˈbɪlɪŋ/", zh: "开票", example: "Billing documents generate the invoice." },
      { term: "Pricing Procedure", ipa: "/ˈpraɪsɪŋ prəˈsiːdʒər/", zh: "定价过程", example: "The pricing procedure has several condition types." },
      { term: "Customer Master", ipa: "/ˈkʌstəmər ˈmæstər/", zh: "客户主数据", example: "The customer master stores the payer." },
      { term: "Credit Check", ipa: "/ˈkredɪt tʃek/", zh: "信用检查", example: "A credit block stops the order." },
      { term: "Shipping Point", ipa: "/ˈʃɪpɪŋ pɔɪnt/", zh: "发货点", example: "The shipping point determines the route." },
    ],
    phrases: [
      { en: "The sales order is on credit hold, please release it.", zh: "销售订单处于信用冻结，请释放。" },
      { en: "We create the delivery after the ATP check passes.", zh: "ATP 检查通过后我们创建发货单。" },
      { en: "The pricing procedure didn't pick up the discount.", zh: "定价过程没取到折扣。" },
      { en: "Please maintain the customer master for the new account.", zh: "请维护新客户的客户主数据。" },
      { en: "Billing is blocked due to a missing condition record.", zh: "因缺少条件记录，开票被冻结。" },
    ],
  },

  /* ---------------- PP 生产计划 ---------------- */
  {
    id: "pp", abbr: "PP", full: "Production Planning", zh: "生产计划", icon: "🏭",
    intro: "生产相关的需求计划、MRP、工单与车间执行。",
    terms: [
      { term: "Bill of Materials", ipa: "/bɪl əv məˈtɪriəlz/", zh: "物料清单 (BOM)", example: "The BOM lists all components." },
      { term: "Routing", ipa: "/ˈruːtɪŋ/", zh: "工艺路线", example: "Routing defines the operations." },
      { term: "Work Order", ipa: "/wɜːrk ˈɔːrdər/", zh: "工单 / 生产订单", example: "Release the production order to the floor." },
      { term: "MRP", ipa: "/ˌem ɑːr ˈpiː/", zh: "物料需求计划", example: "Run MRP nightly." },
      { term: "Planned Order", ipa: "/plænd ˈɔːrdər/", zh: "计划订单", example: "Convert the planned order to a production order." },
      { term: "Capacity", ipa: "/kəˈpæsəti/", zh: "产能", example: "Capacity is overloaded in week 12." },
      { term: "Backflush", ipa: "/ˈbækflʌʃ/", zh: "倒冲", example: "Goods issue via backflush at confirmation." },
      { term: "Scrap", ipa: "/skræp/", zh: "废料 / 废品", example: "Report scrap at the operation." },
    ],
    phrases: [
      { en: "The BOM explosion shows a missing component.", zh: "BOM 展开显示缺一个组件。" },
      { en: "Please confirm the production order so goods issue can post.", zh: "请确认生产工单以便过账发货。" },
      { en: "MRP generated planned orders for the shortfall.", zh: "MRP 为缺口生成了计划订单。" },
      { en: "Capacity leveling is needed for the bottleneck work center.", zh: "瓶颈工作中心需要做能力均衡。" },
      { en: "We backflush the components at order confirmation.", zh: "我们在工单确认时倒冲组件。" },
    ],
  },

  /* ---------------- HCM 人力资源 ---------------- */
  {
    id: "hcm", abbr: "HCM", full: "Human Capital Management", zh: "人力资源", icon: "👥",
    intro: "员工全生命周期管理（组织、人事、薪酬、考勤、招聘）。",
    terms: [
      { term: "Personnel Number", ipa: "/pɜːrsəˈnel ˈnʌmbər/", zh: "员工编号", example: "Each employee has a personnel number." },
      { term: "Organizational Structure", ipa: "/ˌɔːrɡənəˈzeɪʃənl ˈstrʌktʃər/", zh: "组织结构", example: "The org structure drives reporting lines." },
      { term: "Payroll", ipa: "/ˈpeɪroʊl/", zh: "薪酬 / 工资", example: "Payroll runs on the 28th." },
      { term: "Infotype", ipa: "/ˈɪnfətaɪp/", zh: "信息类型", example: "Address is stored in infotype 0006." },
      { term: "Time Management", ipa: "/taɪm ˈmænɪdʒmənt/", zh: "考勤管理", example: "Time management captures absences." },
      { term: "Position", ipa: "/pəˈzɪʃn/", zh: "岗位", example: "The position is vacant." },
      { term: "Recruitment", ipa: "/rɪˈkruːtmənt/", zh: "招聘", example: "Recruitment is handled in the portal." },
      { term: "Master Data", ipa: "/ˈmæstər ˈdeɪtə/", zh: "主数据", example: "Employee master data must be accurate." },
    ],
    phrases: [
      { en: "Run the payroll simulation before the live run.", zh: "正式发薪前先做薪酬模拟。" },
      { en: "The org structure change needs an effective date.", zh: "组织结构调整需要生效日期。" },
      { en: "Please maintain the bank details in infotype 0009.", zh: "请在信息类型 0009 维护银行信息。" },
      { en: "Time management flags the unapproved leave.", zh: "考勤管理标记了未批准的假期。" },
      { en: "We integrate HCM with FI for cost posting.", zh: "HCM 与 FI 集成做成本过账。" },
    ],
  },

  /* ---------------- PM 工厂维护 ---------------- */
  {
    id: "pm", abbr: "PM", full: "Plant Maintenance", zh: "工厂维护", icon: "🔧",
    intro: "设备 / 工厂资产的维护计划、工单与备件管理。",
    terms: [
      { term: "Equipment", ipa: "/ɪˈkwɪpmənt/", zh: "设备", example: "Each piece of equipment has a master record." },
      { term: "Functional Location", ipa: "/ˈfʌŋkʃənl loʊˈkeɪʃn/", zh: "功能位置", example: "The functional location structures the plant." },
      { term: "Maintenance Order", ipa: "/ˈmeɪntənəns ˈɔːrdər/", zh: "维护工单", example: "Release the maintenance order to the crew." },
      { term: "Notification", ipa: "/ˌnoʊtɪfɪˈkeɪʃn/", zh: "通知单", example: "A notification starts the maintenance process." },
      { term: "Preventive Maintenance", ipa: "/prɪˈventɪv ˈmeɪntənəns/", zh: "预防性维护", example: "PM tasks run on a schedule." },
      { term: "Breakdown", ipa: "/ˈbreɪkdaʊn/", zh: "故障", example: "A breakdown order is urgent." },
      { term: "Measuring Point", ipa: "/ˈmeʒərɪŋ pɔɪnt/", zh: "计量点", example: "Counters are read at measuring points." },
      { term: "Spare Parts", ipa: "/sper pɑːrts/", zh: "备件", example: "Spare parts come from the MM module." },
    ],
    phrases: [
      { en: "Create a notification for the faulty pump.", zh: "为故障泵创建通知单。" },
      { en: "Schedule preventive maintenance for the compressor.", zh: "为压缩机排预防性维护。" },
      { en: "The maintenance order is waiting for spare parts.", zh: "维护工单在等备件。" },
      { en: "We settle the order cost to the functional location.", zh: "我们把工单成本结算到功能位置。" },
      { en: "Breakdown at line 3, dispatch a crew now.", zh: "3 号线故障，立刻派班组。" },
    ],
  },

  /* ---------------- PS 项目系统 ---------------- */
  {
    id: "ps", abbr: "PS", full: "Project System", zh: "项目系统", icon: "📐",
    intro: "用项目结构（WBS、网络）管理大型工程与投资项目的进度与成本。",
    terms: [
      { term: "WBS", ipa: "/ˌdʌbljuː biː ˈes/", zh: "工作分解结构", example: "The WBS breaks the project into packages." },
      { term: "Network", ipa: "/ˈnetwɜːrk/", zh: "网络 / 工序", example: "Networks carry the activities." },
      { term: "Milestone", ipa: "/ˈmaɪlstoʊn/", zh: "里程碑", example: "Milestones trigger billing." },
      { term: "Project Definition", ipa: "/prɑːdʒekt ˌdefɪˈnɪʃn/", zh: "项目定义", example: "The project definition is the top node." },
      { term: "Activity", ipa: "/ækˈtɪvəti/", zh: "作业 / 活动", example: "Activities consume cost and time." },
      { term: "Settlement", ipa: "/ˈsetlmənt/", zh: "结算", example: "We settle project cost to FI/CO." },
      { term: "Budget", ipa: "/ˈbʌdʒɪt/", zh: "预算", example: "Budget is controlled at WBS level." },
      { term: "CJI3", ipa: "/si dʒeɪ aɪ θriː/", zh: "实际成本报表 (事务码)", example: "Check actuals in CJI3." },
    ],
    phrases: [
      { en: "The WBS must reflect the contractual deliverables.", zh: "WBS 必须反映合同交付物。" },
      { en: "We settle the project to the responsible cost center.", zh: "我们把项目结算到责任成本中心。" },
      { en: "The milestone billing released the first invoice.", zh: "里程碑开票释放了首笔发票。" },
      { en: "Budget availability check blocked the posting.", zh: "预算可用性检查冻结了过账。" },
      { en: "Please release the network so execution can start.", zh: "请释放网络以便开始执行。" },
    ],
  },

  /* ---------------- QM 质量管理 ---------------- */
  {
    id: "qm", abbr: "QM", full: "Quality Management", zh: "质量管理", icon: "✅",
    intro: "检验计划、质量通知单与证书管理，贯穿采购与生产的质检。",
    terms: [
      { term: "Inspection Lot", ipa: "/ɪnˈspekʃn lɑːt/", zh: "检验批", example: "An inspection lot is created at GR." },
      { term: "Quality Notification", ipa: "/ˈkwɑːləti ˌnoʊtɪfɪˈkeɪʃn/", zh: "质量通知单", example: "Log defects via notification." },
      { term: "Certificate", ipa: "/sərˈtɪfɪkət/", zh: "证书", example: "A CoA is required for incoming goods." },
      { term: "Sampling", ipa: "/ˈsæmplɪŋ/", zh: "抽样", example: "The sampling procedure defines the size." },
      { term: "Usage Decision", ipa: "/ˈjuːsɪdʒ dɪˈsɪʒn/", zh: "使用决策", example: "Make the usage decision to accept or reject." },
      { term: "Defect", ipa: "/dɪˈfekt/", zh: "缺陷", example: "Record the defect code accurately." },
      { term: "Quality Plan", ipa: "/ˈkwɑːləti plæn/", zh: "检验计划", example: "The inspection plan lists characteristics." },
      { term: "Vendor Evaluation", ipa: "/ˈvendər ɪˌvæljuˈeɪʃn/", zh: "供应商评估", example: "QM feeds vendor scores." },
    ],
    phrases: [
      { en: "Post the usage decision after inspection.", zh: "检验后做过账使用决策。" },
      { en: "The inspection lot is blocked pending results.", zh: "检验批在等结果，处于冻结。" },
      { en: "We rejected the batch due to a critical defect.", zh: "因严重缺陷我们拒收了该批次。" },
      { en: "Maintain the sampling procedure for incoming inspection.", zh: "维护来料检验的抽样方案。" },
      { en: "Quality notification opened for the deviation.", zh: "为偏差开了质量通知单。" },
    ],
  },

  /* ---------------- WM 仓库管理 ---------------- */
  {
    id: "wm", abbr: "WM", full: "Warehouse Management", zh: "仓库管理", icon: "🏬",
    intro: "仓库的库位、上架、下架与库存的精细化管控。",
    terms: [
      { term: "Storage Bin", ipa: "/ˈstɔːrɪdʒ bɪn/", zh: "仓位", example: "Every goods movement targets a bin." },
      { term: "Storage Type", ipa: "/ˈstɔːrɪdʒ taɪp/", zh: "存储类型", example: "Storage types group bins." },
      { term: "Putaway", ipa: "/ˈpʊtəweɪ/", zh: "上架", example: "The putaway strategy finds the bin." },
      { term: "Picking", ipa: "/ˈpɪkɪŋ/", zh: "拣配", example: "Picking fulfills the outbound delivery." },
      { term: "Transfer Order", ipa: "/ˈtrænsfɜːr ˈɔːrdər/", zh: "转储单", example: "Confirm the TO after moving stock." },
      { term: "Physical Inventory", ipa: "/ˈfɪzɪkl ˈɪnvəntɔːri/", zh: "盘点", example: "We run a cycle count monthly." },
      { term: "HU", ipa: "/ˌeɪtʃ ˈjuː/", zh: "处理单元 / 托盘", example: "The pallet is an HU." },
      { term: "RF Scanner", ipa: "/ˌɑːr ˈef ˈskænər/", zh: "手持终端", example: "Pick via the RF device." },
    ],
    phrases: [
      { en: "Confirm the transfer order after the stock move.", zh: "移库后确认转储单。" },
      { en: "The putaway found no empty bin in that area.", zh: "上架在该区没找到空仓位。" },
      { en: "Run a cycle count on the high-value bins.", zh: "对高价值仓位做循环盘点。" },
      { en: "The HU label prints at goods receipt.", zh: "收货时打印托标签。" },
      { en: "Picking is behind schedule for the afternoon wave.", zh: "下午波次的拣配落后于计划。" },
    ],
  },

  /* ---------------- SCM 供应链管理 ---------------- */
  {
    id: "scm", abbr: "SCM", full: "Supply Chain Management", zh: "供应链管理", icon: "🔗",
    intro: "跨模块的计划、采购、物流与协同，关注端到端交付与库存优化。",
    terms: [
      { term: "Demand Planning", ipa: "/dɪˈmænd ˈplænɪŋ/", zh: "需求计划", example: "Demand planning uses history." },
      { term: "Supply Network", ipa: "/səˈplaɪ ˈnetwɜːrk/", zh: "供应网络", example: "The supply network spans three sites." },
      { term: "ATP", ipa: "/ˌeɪ tiː ˈpiː/", zh: "可承诺量", example: "ATP checks available stock." },
      { term: "Lead Time", ipa: "/liːd taɪm/", zh: "提前期", example: "Supplier lead time is two weeks." },
      { term: "Safety Stock", ipa: "/ˈseɪfti stɑːk/", zh: "安全库存", example: "Keep safety stock for the A items." },
      { term: "Procurement", ipa: "/proʊˈkjʊrmənt/", zh: "采购", example: "Procurement negotiates the contract." },
      { term: "Logistics", ipa: "/loʊˈdʒɪstɪks/", zh: "物流", example: "Logistics handles the inbound flow." },
      { term: "Fulfillment", ipa: "/fʊlˈfɪlmənt/", zh: "履约 / 交付", example: "Order fulfillment is end-to-end." },
    ],
    phrases: [
      { en: "ATP is negative for that material next week.", zh: "那物料下周 ATP 为负。" },
      { en: "We need to rebuild the demand plan with new forecasts.", zh: "需用新预测重做需求计划。" },
      { en: "Safety stock covers the supplier lead-time gap.", zh: "安全库存覆盖供应商提前期缺口。" },
      { en: "The supply network redesign cuts transit time.", zh: "供应网络重构缩短了运输时间。" },
      { en: "Procurement is consolidating the vendor base.", zh: "采购正在整合供应商基数。" },
    ],
  },

  /* ---------------- CRM 客户关系管理 ---------------- */
  {
    id: "crm", abbr: "CRM", full: "Customer Relationship Management", zh: "客户关系管理", icon: "💡",
    intro: "营销、销售线索、服务工单与客户互动的统一管理。",
    terms: [
      { term: "Lead", ipa: "/liːd/", zh: "线索", example: "Marketing passes leads to sales." },
      { term: "Opportunity", ipa: "/ˌɑːpərˈtuːnəti/", zh: "商机", example: "The opportunity is in proposal stage." },
      { term: "Account", ipa: "/əˈkaʊnt/", zh: "客户 / 账户", example: "The account owner manages the relationship." },
      { term: "Ticket", ipa: "/ˈtɪkɪt/", zh: "服务工单", example: "Log a ticket for the incident." },
      { term: "Campaign", ipa: "/kæmˈpeɪn/", zh: "营销活动", example: "The campaign targets new logos." },
      { term: "Pipeline", ipa: "/ˈpaɪplaɪn/", zh: "销售管道", example: "The pipeline looks thin for Q3." },
      { term: "Churn", ipa: "/tʃɜːrn/", zh: "客户流失", example: "We track churn by segment." },
      { term: "Touchpoint", ipa: "/ˈtʌtʃpɔɪnt/", zh: "接触点", example: "Map every customer touchpoint." },
    ],
    phrases: [
      { en: "Move the opportunity to the negotiation stage.", zh: "把商机推进到谈判阶段。" },
      { en: "The service ticket is escalated to tier two.", zh: "服务工单已升级到二线。" },
      { en: "Our pipeline coverage is below target.", zh: "我们的管道覆盖低于目标。" },
      { en: "Log the interaction in the account timeline.", zh: "在客户时间线记录这次互动。" },
      { en: "Churn risk is high for the SMB segment.", zh: "中小企业客群的流失风险高。" },
    ],
  },

  /* ---------------- BI 商务智能 ---------------- */
  {
    id: "bi", abbr: "BI", full: "Business Intelligence", zh: "商务智能", icon: "📈",
    intro: "从各模块抽取数据、建模并出管理报表与分析（含 BW / BO）。",
    terms: [
      { term: "Data Warehouse", ipa: "/ˈdeɪtə ˈwerhaʊs/", zh: "数据仓库", example: "BW is the SAP data warehouse." },
      { term: "InfoProvider", ipa: "/ˈɪnfoʊ prəˈvaɪdər/", zh: "信息提供者", example: "Queries run on the InfoProvider." },
      { term: "Extract", ipa: "/ˈekstrækt/", zh: "抽取", example: "We extract daily from the source." },
      { term: "Dashboard", ipa: "/ˈdæʃbɔːrd/", zh: "仪表盘", example: "The dashboard shows live KPIs." },
      { term: "KPI", ipa: "/ˌkeɪ piː ˈaɪ/", zh: "关键绩效指标", example: "Track KPI by region." },
      { term: "OLAP", ipa: "/ˌoʊ el eɪ ˈpiː/", zh: "联机分析处理", example: "OLAP enables slicing." },
      { term: "Report", ipa: "/rɪˈpɔːrt/", zh: "报表", example: "The report is scheduled overnight." },
      { term: "Cube", ipa: "/kjuːb/", zh: "立方体 / 模型", example: "The cube aggregates by month." },
    ],
    phrases: [
      { en: "The dashboard refresh failed this morning.", zh: "今早仪表盘刷新失败。" },
      { en: "We model the data flow from source to warehouse.", zh: "我们建模从源到仓库的数据流。" },
      { en: "Schedule the report to run after the nightly load.", zh: "把报表排到夜间加载之后跑。" },
      { en: "The KPI dropped due to late deliveries.", zh: "因发货延迟，KPI 下降。" },
      { en: "Grant the user query access to the InfoProvider.", zh: "授予用户对该信息提供者的查询权限。" },
    ],
  },

  /* ---------------- MDM 主数据管理 ---------------- */
  {
    id: "mdm", abbr: "MDM", full: "Master Data Management", zh: "主数据管理", icon: "🗄️",
    intro: "贯穿所有模块的主数据治理（物料、客户、供应商、科目、组织）。",
    terms: [
      { term: "Master Data", ipa: "/ˈmæstər ˈdeɪtə/", zh: "主数据", example: "Master data is the backbone." },
      { term: "Data Governance", ipa: "/ˈdeɪtə ˈɡʌvərnəns/", zh: "数据治理", example: "Governance defines ownership." },
      { term: "Material", ipa: "/məˈtɪriəl/", zh: "物料", example: "A material can have many views." },
      { term: "Vendor", ipa: "/ˈvendər/", zh: "供应商", example: "Vendor master feeds MM and FI." },
      { term: "Customer", ipa: "/ˈkʌstəmər/", zh: "客户", example: "Customer master feeds SD and FI." },
      { term: "Data Steward", ipa: "/ˈdeɪtə ˈstuːərd/", zh: "数据管家", example: "The steward approves changes." },
      { term: "Duplicate", ipa: "/ˈduːplɪkət/", zh: "重复", example: "Merge duplicate records." },
      { term: "Taxonomy", ipa: "/tækˈsɑːnəmi/", zh: "分类体系", example: "The taxonomy drives reporting." },
    ],
    phrases: [
      { en: "We need a single source of truth for material master.", zh: "物料主数据需要单一可信源。" },
      { en: "Data governance allocates ownership by domain.", zh: "数据治理按域分配权属。" },
      { en: "Please de-duplicate the vendor list before load.", zh: "加载前请对供应商清单去重。" },
      { en: "The data steward must approve new entries.", zh: "数据管家必须批准新增条目。" },
      { en: "Master data quality blocks downstream reports.", zh: "主数据质量影响下游报表。" },
    ],
  },
];
