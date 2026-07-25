/* ============================================================
   Ind AS 115 — Practice questions, decision trees, disclosure
   ============================================================ */
window.SK = window.SK || {};

/* ---------------- PRACTICE QUESTIONS ---------------- */
SK.questions = [
  {
    id: "q1", tags: ["step-2", "distinct"],
    prompt: "A contractor agrees to design and build a hospital, providing a significant service of integrating engineering, procurement and construction into a single output. How many performance obligations?",
    options: ["One — the goods/services are not separately identifiable", "Several — each trade is capable of being distinct", "One per trade discipline", "None until the hospital is complete"],
    answer: 0,
    explain: "Under para 29(a), a significant integration service means the promises are not separately identifiable — the bundle is a single performance obligation (Example 10).", ref: "Example 10"
  },
  {
    id: "q2", tags: ["step-3", "variable consideration"],
    prompt: "An entity offers a performance bonus that is either fully earned or not earned at all. Which method best estimates this variable consideration?",
    options: ["Expected value (probability-weighted)", "Most likely amount", "Straight-line", "Fair value"],
    answer: 1,
    explain: "Para 53(b): the most likely amount is better when there are only two possible outcomes (bonus earned or not).", ref: "para 53"
  },
  {
    id: "q3", tags: ["step-3", "constraint"],
    prompt: "The constraint on variable consideration requires an entity to include variable amounts only to the extent that:",
    options: ["It is virtually certain the amount will be received", "It is highly probable a significant revenue reversal will not occur", "The customer has paid in advance", "The amount is fixed in the contract"],
    answer: 1,
    explain: "Para 56: include variable consideration only to the extent it is highly probable that a significant reversal in cumulative revenue recognised will not subsequently occur.", ref: "para 56"
  },
  {
    id: "q4", tags: ["step-5", "over time"],
    prompt: "Which is NOT one of the three over-time criteria in para 35?",
    options: ["Customer simultaneously receives and consumes benefits", "Performance creates/enhances an asset the customer controls", "The asset has no alternative use and there is an enforceable right to payment for performance to date", "The entity retains legal title until payment"],
    answer: 3,
    explain: "Retaining legal title is a point-in-time indicator (para 38), not an over-time criterion. The three over-time criteria are (a) simultaneous receipt/consumption, (b) customer-controlled asset, (c) no alternative use + right to payment.", ref: "para 35"
  },
  {
    id: "q5", tags: ["principal-agent"],
    prompt: "An online marketplace never obtains control of goods, does not set prices, and bears no inventory risk. It earns a commission. How should it recognise revenue?",
    options: ["Gross, as principal", "Net (the commission), as agent", "Gross, then deduct a cost of sales", "Only when cash is remitted to the supplier"],
    answer: 1,
    explain: "The entity does not control the goods before transfer (para B35) — it is an agent and recognises revenue net of amounts due to the supplier (Example 45).", ref: "Example 45"
  },
  {
    id: "q6", tags: ["warranties"],
    prompt: "A warranty that the customer can purchase separately is:",
    options: ["Always an assurance-type warranty", "A service-type warranty — a distinct performance obligation", "Accounted for under Ind AS 37 only", "Not accounted for at all"],
    answer: 1,
    explain: "Para B29/B30: if a warranty can be purchased separately, it provides a service beyond assurance and is a distinct performance obligation to which transaction price is allocated.", ref: "para B29"
  },
  {
    id: "q7", tags: ["licences", "royalty"],
    prompt: "For a sales-based royalty on a licence of IP, revenue is recognised at:",
    options: ["Contract inception", "The later of the sale/usage occurring or satisfaction of the related PO", "Straight-line over the licence term", "When cash is collected"],
    answer: 1,
    explain: "Para B63 — the royalty exception: recognise at the later of (a) the subsequent sale/usage, or (b) satisfaction of the performance obligation to which the royalty relates.", ref: "para B63"
  },
  {
    id: "q8", tags: ["step-1", "modification"],
    prompt: "A modification adds distinct goods priced at their standalone selling price. It is accounted for as:",
    options: ["A separate contract", "A cumulative catch-up adjustment", "A prospective blended-price adjustment", "A contract termination with a refund"],
    answer: 0,
    explain: "Para 20: when a modification adds distinct goods/services and the price increases by their standalone selling price, treat it as a separate contract (Example 8).", ref: "para 20"
  },
  {
    id: "q9", tags: ["presentation"],
    prompt: "An entity has transferred goods but its right to payment is conditional on completing another task. On the balance sheet this is a:",
    options: ["Receivable", "Contract asset", "Contract liability", "Provision"],
    answer: 1,
    explain: "Para 107: a contract asset is a right to consideration for goods/services already transferred that is conditional on something other than the passage of time. An unconditional right would be a receivable (para 108).", ref: "para 107"
  },
  {
    id: "q10", tags: ["step-3", "financing"],
    prompt: "Which practical expedient lets an entity ignore a significant financing component?",
    options: ["If the contract value is below a threshold", "If the period between transfer and payment is expected to be one year or less", "If the customer is a related party", "If interest rates are zero"],
    answer: 1,
    explain: "Para 63: an entity need not adjust for the time value of money if, at inception, it expects the period between transfer and payment to be one year or less.", ref: "para 63"
  },
  {
    id: "q11", tags: ["options", "material right"],
    prompt: "A discount voucher gives the customer 30% off, when the entity normally offers 10% to everyone. The incremental portion is:",
    options: ["Not accounted for — it is marketing", "A material right — a separate performance obligation", "A reduction of the current sale's revenue only", "Consideration payable to a customer"],
    answer: 1,
    explain: "Para B40: the incremental discount (beyond what is normally offered to that class of customer) is a material right and a performance obligation to which price is allocated (Example 49).", ref: "para B40"
  },
  {
    id: "q12", tags: ["step-4", "allocation"],
    prompt: "Standalone selling prices are ₹50, ₹25, ₹75 and the transaction price is ₹100. What is allocated to the ₹25 PO?",
    options: ["₹25.00", "₹16.67", "₹20.00", "₹12.50"],
    answer: 1,
    explain: "Relative SSP: 25 ÷ 150 × 100 = ₹16.67 (Example 33).", ref: "Example 33"
  }
];

/* ---------------- DECISION TREES ---------------- */
SK.trees = {
  "principal-agent": {
    title: "Principal vs Agent",
    subtitle: "Determine gross vs net revenue",
    cite: "para B34–B38",
    root: "n1",
    nodes: {
      n1: { q: "Does another party provide part of the goods/services to the customer?", cite: "para B34", yes: "n2", no: "rPrincipal" },
      n2: { q: "Do you control the specified good or service BEFORE it is transferred to the customer?", cite: "para B35", yes: "rPrincipal", no: "n3" },
      n3: { q: "Are you primarily responsible for fulfilment, and/or do you hold inventory risk, and/or have pricing discretion?", cite: "para B37", yes: "rMixed", no: "rAgent" },
      rPrincipal: { result: true, title: "Principal → recognise GROSS", body: "You control the good/service before transfer. Recognise revenue at the gross amount of consideration, with the cost of the good/service in cost of sales." },
      rAgent: { result: true, title: "Agent → recognise NET", body: "Your obligation is to arrange for another party to provide the good/service. Recognise revenue net — the fee or commission you retain." },
      rMixed: { result: true, warn: true, title: "Indicators point to principal — but confirm control", body: "The indicators in para B37 support (not replace) the control test in para B35. Re-confirm whether you control the good/service before transfer, then conclude. Verify against the specific facts and para B35–B37." }
    }
  },
  "over-time": {
    title: "Over time vs Point in time",
    subtitle: "When is the performance obligation satisfied?",
    cite: "para 35–38",
    root: "n1",
    nodes: {
      n1: { q: "Does the customer simultaneously receive AND consume the benefits as you perform?", cite: "para 35(a)", yes: "rOverTime", no: "n2" },
      n2: { q: "Does your performance create or enhance an asset the customer controls as it is created/enhanced?", cite: "para 35(b)", yes: "rOverTime", no: "n3" },
      n3: { q: "Does the asset have no alternative use to you, AND do you have an enforceable right to payment for performance completed to date (incl. a reasonable margin)?", cite: "para 35(c)", yes: "rOverTime", no: "rPoint" },
      rOverTime: { result: true, title: "Over time", body: "At least one para 35 criterion is met — recognise revenue over time. Select a single method (output or input) to measure progress (para 39–45)." },
      rPoint: { result: true, title: "Point in time", body: "No para 35 criterion is met — recognise at the point control transfers. Weigh the para 38 indicators: right to payment, legal title, physical possession, risks & rewards, acceptance." }
    }
  },
  "licence": {
    title: "Licence of IP — nature of the promise",
    subtitle: "Right to access vs right to use",
    cite: "para B52–B63",
    root: "n1",
    nodes: {
      n1: { q: "Is the licence distinct from other promised goods/services in the contract?", cite: "para B54", yes: "n2", no: "rBundle" },
      n2: { q: "Do you expect to undertake activities that significantly affect the IP the customer has rights to (and is the customer exposed to those effects, without a separate good/service being transferred)?", cite: "para B58", yes: "rAccess", no: "rUse" },
      rAccess: { result: true, title: "Right to ACCESS → over time", body: "The licence provides a right to access the IP as it exists throughout the period. Recognise revenue over time (para B58). If a sales/usage-based royalty applies, use the para B63 exception." },
      rUse: { result: true, title: "Right to USE → point in time", body: "The licence provides a right to use the IP as it exists at the point granted. Recognise at that point in time (para B61). A sales/usage-based royalty still follows the para B63 exception." },
      rBundle: { result: true, warn: true, title: "Not distinct — combine with the bundle", body: "The licence is not distinct; combine it with the other promised goods/services and determine the recognition pattern of the combined performance obligation. Verify the distinct assessment (para 27–29)." }
    }
  },
  "warranty": {
    title: "Warranty type",
    subtitle: "Assurance vs service",
    cite: "para B28–B33",
    root: "n1",
    nodes: {
      n1: { q: "Can the customer purchase the warranty separately (e.g., it is separately priced or negotiated)?", cite: "para B29", yes: "rService", no: "n2" },
      n2: { q: "Beyond assuring the product meets agreed specifications, does the warranty provide an additional service to the customer?", cite: "para B30", yes: "rService", no: "rAssurance" },
      rAssurance: { result: true, title: "Assurance-type → Ind AS 37", body: "The warranty only assures the product complies with agreed specifications. It is not a performance obligation — account for it as a provision under Ind AS 37 (para B28)." },
      rService: { result: true, title: "Service-type → separate PO", body: "The warranty provides a service in addition to assurance. It is a distinct performance obligation — allocate part of the transaction price to it and recognise over the service period (para B29)." }
    }
  }
};

/* ---------------- DISCLOSURE CHECKLIST ---------------- */
SK.disclosure = [
  { group: "Disaggregation of revenue", cite: "para 114–115", items: [
    { id: "d1", text: "Revenue disaggregated into categories depicting how nature, amount, timing and uncertainty of revenue and cash flows are affected by economic factors" },
    { id: "d2", text: "Sufficient information to link disaggregated revenue to each reportable segment's revenue disclosures (Ind AS 108)" }
  ]},
  { group: "Contract balances", cite: "para 116–118", items: [
    { id: "d3", text: "Opening and closing balances of receivables, contract assets and contract liabilities" },
    { id: "d4", text: "Revenue recognised in the period that was included in the opening contract liability balance" },
    { id: "d5", text: "Revenue recognised from performance obligations satisfied (or partially) in previous periods (e.g., changes in transaction price)" },
    { id: "d6", text: "Explanation of how the timing of satisfaction relates to typical payment terms and the effect on contract asset/liability balances" },
    { id: "d7", text: "Explanation of significant changes in contract asset and contract liability balances" }
  ]},
  { group: "Performance obligations", cite: "para 119", items: [
    { id: "d8", text: "When performance obligations are typically satisfied (e.g., on shipment, on delivery, as services rendered)" },
    { id: "d9", text: "Significant payment terms (variable consideration, constraint, financing component)" },
    { id: "d10", text: "Nature of goods/services promised, including any agency arrangements" },
    { id: "d11", text: "Obligations for returns, refunds and other similar obligations" },
    { id: "d12", text: "Types of warranties and related obligations" }
  ]},
  { group: "Remaining performance obligations", cite: "para 120–122", items: [
    { id: "d13", text: "Aggregate transaction price allocated to unsatisfied (or partially unsatisfied) performance obligations" },
    { id: "d14", text: "When the entity expects to recognise that amount as revenue (time bands or qualitative)" },
    { id: "d15", text: "Practical expedients applied (contracts ≤ 1 year, or 'right to invoice') disclosed" }
  ]},
  { group: "Significant judgements", cite: "para 123–126", items: [
    { id: "d16", text: "Judgements in determining the timing of satisfaction of performance obligations" },
    { id: "d17", text: "For over-time POs — methods used to recognise revenue and why they faithfully depict transfer" },
    { id: "d18", text: "For point-in-time POs — significant judgements in evaluating when control transfers" },
    { id: "d19", text: "Methods, inputs and assumptions for determining the transaction price (variable consideration, constraint, financing, non-cash)" },
    { id: "d20", text: "Methods and assumptions for allocating the transaction price (estimating SSP, allocating discounts and variable consideration)" }
  ]},
  { group: "Assets from costs to obtain/fulfil a contract", cite: "para 127–128", items: [
    { id: "d21", text: "Judgements in determining the amount of costs incurred to obtain/fulfil a contract" },
    { id: "d22", text: "Method used to determine amortisation for each reporting period" },
    { id: "d23", text: "Closing balances of assets recognised, by main category, and amortisation and impairment losses recognised" }
  ]},
  { group: "Practical expedients used", cite: "para 129", items: [
    { id: "d24", text: "Disclosure of the use of the significant-financing-component and costs-of-obtaining practical expedients" }
  ]}
];
