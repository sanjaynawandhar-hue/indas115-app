/* ============================================================
   Ind AS 115 — Illustrative Examples library (complete set)
   Mirrors the Illustrative Examples accompanying IFRS 15
   (Examples 1–63, including 46A / 48A).

   Schema:
   { id, ref:"Example N", title, step:1..5|null, topics:[..],
     tags:[..], facts(html), analysis:[{para,text}],
     conclusion(html), workings(html?), journals:[{narr,lines:[{acct,dr,cr,indent}]}],
     verify:true }

   HTML-bearing fields use backtick template literals so quotes/
   apostrophes are safe. Amounts are ILLUSTRATIVE and every entry
   is Verify-flagged — trace example numbers and figures to the
   notified Ind AS 115 text before relying on them.
   ============================================================ */
window.SK = window.SK || {};

SK.examples = [

  /* ===================== STEP 1 — IDENTIFY THE CONTRACT ===================== */
  {
    id: "ex-1", ref: "Example 1", title: "Collectability of the consideration",
    step: 1, topics: ["step-1"], tags: ["collectability", "contract existence", "para 9(e)"], verify: true,
    facts: `An entity sells a commercial building to a customer for ₹1,000,000 to open a restaurant in a heavily competed area. The customer has little restaurant experience and pays a small non-refundable deposit, financing the balance with a non-recourse loan secured only on the building.`,
    analysis: [
      { para: "para 9(e)", text: `Because the loan is non-recourse, the entity's ability to collect depends on the customer's future income from a high-risk venture, so it is not probable the entity will collect the consideration.` },
      { para: "para 14", text: `The contract does not meet the para 9 criteria; do not recognise revenue. Reassess each period.` },
      { para: "para 15", text: `The non-refundable deposit received is recognised as a liability, not revenue, until the criteria are met or a para 15 event occurs.` }
    ],
    conclusion: `No contract exists under para 9 (collectability not probable). Recognise the deposit as a <strong>liability</strong>.`,
    journals: [
      { narr: "On receiving the non-refundable deposit", lines: [
        { acct: "Cash", dr: "50,000" },
        { acct: "Deposit liability", cr: "50,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-2", ref: "Example 2", title: "Consideration is not the stated price — implicit price concession",
    step: 3, topics: ["step-3", "step-1"], tags: ["variable consideration", "collectability", "price concession"], verify: true,
    facts: `An entity sells 1,000 units of a prescription drug for a promised ₹1,000,000 (₹1,000/unit). This is a new region and the entity has a customary practice of later granting price concessions, so it expects to accept a lower amount and concludes collection of the reduced amount is probable.`,
    analysis: [
      { para: "para 52", text: `The customary practice of granting concessions makes the consideration variable, even though a price is stated.` },
      { para: "para 53", text: `Using the most-likely / expected-value method the entity estimates it will be entitled to ₹400,000 (₹400/unit).` },
      { para: "para 9(e)", text: `Collectability is assessed against the ₹400,000 the entity expects to be entitled to (after the concession), which is probable — so a contract exists.` }
    ],
    conclusion: `Transaction price is <strong>₹400,000</strong>, not ₹1,000,000 — the difference is an implicit price concession (variable consideration), not an impairment loss.`,
    journals: [
      { narr: "On transfer of the drugs", lines: [
        { acct: "Trade receivable / Contract asset", dr: "400,000" },
        { acct: "Revenue", cr: "400,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-3", ref: "Example 3", title: "Implicit price concession",
    step: 3, topics: ["step-3", "step-1"], tags: ["price concession", "variable consideration", "collectability"], verify: true,
    facts: `A hospital provides emergency treatment to an uninsured patient. The entity's standard rate is ₹10,000, but it has a practice of accepting a lower amount from self-pay patients and, on entering the contract, does not expect to collect the full standard rate.`,
    analysis: [
      { para: "para 52", text: `The entity is willing to accept less than the standard rate — the promised consideration is variable (an implicit price concession).` },
      { para: "para 53/56", text: `Estimate the amount to which the entity expects to be entitled (e.g., ₹1,000) and apply the constraint.` }
    ],
    conclusion: `Recognise revenue at the estimated <strong>₹1,000</strong>. The shortfall from the standard rate is a price concession, distinguished from a subsequent impairment (bad debt).`,
    journals: [
      { narr: "On providing the treatment", lines: [
        { acct: "Receivable", dr: "1,000" },
        { acct: "Revenue", cr: "1,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-4", ref: "Example 4", title: "Reassessing the criteria for identifying a contract",
    step: 1, topics: ["step-1"], tags: ["reassessment", "contract existence", "para 14"], verify: true,
    facts: `An entity begins a contract that initially fails the collectability criterion (para 9(e)). The customer subsequently improves its financial position and begins paying reliably.`,
    analysis: [
      { para: "para 14", text: `When a contract fails para 9 at inception, the entity continues to reassess it each period to determine whether the criteria are later met.` },
      { para: "para 15", text: `Until the criteria are met (or a para 15 event occurs), any consideration received is recognised as a liability, not revenue.` }
    ],
    conclusion: `Only when the para 9 criteria are met is the arrangement accounted for as a contract; revenue is then recognised from that point.`,
    journals: []
  },
  {
    id: "ex-5a", ref: "Example 5 (Case A)", title: "Modification of a contract for goods — separate contract",
    step: 1, topics: ["step-1"], tags: ["contract modification", "separate contract", "para 20"], verify: true,
    facts: `An entity promises to sell 120 products at ₹100 each, transferred over time. After 60 units are delivered, the contract is modified to add 30 more products at ₹95 each — reflecting their standalone selling price at the modification date.`,
    analysis: [
      { para: "para 20", text: `The additional 30 products are distinct and priced at their standalone selling price (adjusted for contract circumstances).` },
      { para: "para 20", text: `Therefore account for the modification as a separate contract; the original contract accounting is unaffected.` }
    ],
    conclusion: `Original 120 units stay at ₹100 each; the 30 added units are a <strong>separate contract</strong> at ₹95 each.`,
    journals: [
      { narr: "Each additional product delivered (separate contract)", lines: [
        { acct: "Trade receivable", dr: "95" },
        { acct: "Revenue", cr: "95", indent: true }
      ]}
    ]
  },
  {
    id: "ex-5b", ref: "Example 5 (Case B)", title: "Modification of a contract for goods — prospective (blended price)",
    step: 1, topics: ["step-1"], tags: ["contract modification", "prospective", "distinct", "para 21(a)"], verify: true,
    facts: `Same as Case A, but the 30 additional products are priced at ₹80 each — below their standalone selling price. At the modification date, 60 of the original 120 units (₹100 each) remain undelivered. The remaining goods are distinct from those already transferred.`,
    analysis: [
      { para: "para 21(a)", text: `Because the additional price does not reflect standalone selling price, this is not a separate contract; but as the remaining goods are distinct, account for it prospectively — terminate the old contract and treat the remainder as a new one.` },
      { para: "para 21(a)", text: `Blend the consideration for the remaining 90 units: (60 × ₹100) + (30 × ₹80) = ₹8,400 → ₹93.33 per unit.` }
    ],
    conclusion: `The 90 remaining units are recognised at a <strong>blended ₹93.33</strong> each; already-delivered units are unaffected.`,
    workings: `<div class="tbl-wrap"><table class="data"><thead><tr><th>Component</th><th class="num">Units</th><th class="num">Price ₹</th><th class="num">Amount ₹</th></tr></thead><tbody>
      <tr><td>Remaining original units</td><td class="num">60</td><td class="num">100</td><td class="num">6,000</td></tr>
      <tr><td>New units</td><td class="num">30</td><td class="num">80</td><td class="num">2,400</td></tr>
      <tr class="total"><td>Blended</td><td class="num">90</td><td class="num">93.33</td><td class="num">8,400</td></tr>
    </tbody></table></div>`,
    journals: [
      { narr: "Each remaining unit delivered after modification", lines: [
        { acct: "Trade receivable", dr: "93.33" },
        { acct: "Revenue", cr: "93.33", indent: true }
      ]}
    ]
  },
  {
    id: "ex-6", ref: "Example 6", title: "Change in the transaction price after a contract modification",
    step: 4, topics: ["step-1", "step-4"], tags: ["contract modification", "transaction price change", "para 90"], verify: true,
    facts: `After a modification that was accounted for prospectively (as a termination and new contract), the estimate of variable consideration that existed <em>before</em> the modification changes.`,
    analysis: [
      { para: "para 90", text: `Allocate a change in transaction price arising from variability that existed before the modification to the performance obligations identified in the contract before the modification.` },
      { para: "para 90(b)", text: `In all other cases, allocate the change to the performance obligations in the modified contract.` }
    ],
    conclusion: `A pre-modification change in price attaches to the <strong>pre-modification</strong> obligations; other changes attach to the modified contract.`,
    journals: []
  },
  {
    id: "ex-7", ref: "Example 7", title: "Modification of a services contract",
    step: 1, topics: ["step-1", "step-5"], tags: ["contract modification", "services", "prospective"], verify: true,
    facts: `An entity provides three years of cleaning services at ₹100,000 per year (₹300,000 total). At the end of year 2 the contract is extended by one year and the total price for the two remaining years is reduced to ₹160,000 (₹80,000/year). The remaining services are distinct and satisfied over time.`,
    analysis: [
      { para: "para 21(a)", text: `The extra services are distinct but not priced at standalone selling price, so account prospectively.` },
      { para: "para 21(a)", text: `Remaining consideration = ₹100,000 (unrecognised year-3 amount from the original) + ₹160,000 (modification) = ₹260,000, but the guidance blends the not-yet-recognised original consideration with the modification consideration over the remaining distinct services.` }
    ],
    conclusion: `Recognise the remaining services at a <strong>blended per-period rate</strong> going forward; services already provided are unaffected.`,
    journals: []
  },
  {
    id: "ex-8", ref: "Example 8", title: "Modification resulting in a cumulative catch-up adjustment",
    step: 1, topics: ["step-1", "step-5"], tags: ["contract modification", "cumulative catch-up", "not distinct", "para 21(b)"], verify: true,
    facts: `An entity is constructing a piece of equipment for ₹1,000,000 — a single performance obligation satisfied over time (60% complete). A modification adds work that is <strong>not</strong> distinct from the partially-completed obligation, increasing the price by ₹200,000.`,
    analysis: [
      { para: "para 21(b)", text: `Because the remaining goods/services are not distinct and form part of a single partially-satisfied performance obligation, the modification is not a separate contract nor prospective.` },
      { para: "para 21(b)", text: `Adjust revenue on a cumulative catch-up basis at the modification date: recompute progress on the revised total price of ₹1,200,000.` }
    ],
    conclusion: `Recognise a <strong>cumulative catch-up</strong> so that revenue-to-date reflects the revised progress on the ₹1,200,000 total.`,
    workings: `<div class="tbl-wrap"><table class="data"><thead><tr><th>Item</th><th class="num">₹</th></tr></thead><tbody>
      <tr><td>Revised total price</td><td class="num">1,200,000</td></tr>
      <tr><td>Progress at modification (60%)</td><td class="num">720,000</td></tr>
      <tr><td>Revenue already recognised (60% × 1,000,000)</td><td class="num">600,000</td></tr>
      <tr class="total"><td>Catch-up adjustment</td><td class="num">120,000</td></tr>
    </tbody></table></div>`,
    journals: [
      { narr: "Cumulative catch-up at modification date", lines: [
        { acct: "Contract asset", dr: "120,000" },
        { acct: "Revenue", cr: "120,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-9", ref: "Example 9", title: "Unapproved change in scope and price (a claim)",
    step: 1, topics: ["step-1", "step-3"], tags: ["contract modification", "claim", "unapproved", "variable consideration"], verify: true,
    facts: `During a construction contract the customer directs additional work but the parties have not yet agreed the corresponding price change (a claim / unpriced change order).`,
    analysis: [
      { para: "para 18", text: `A modification is accounted for only when approved. Until approval, apply the existing contract accounting.` },
      { para: "para 19", text: `If scope is approved but price is not, estimate the change to the transaction price as variable consideration (subject to the constraint) — recognise only to the extent highly probable of no significant reversal.` }
    ],
    conclusion: `Recognise the claim as <strong>variable consideration</strong> to the extent it is highly probable no significant reversal will occur; otherwise defer until enforceable.`,
    journals: []
  },

  /* ============ STEP 2 — IDENTIFY PERFORMANCE OBLIGATIONS ============ */
  {
    id: "ex-10", ref: "Example 10", title: "Goods and services are not distinct — single performance obligation",
    step: 2, topics: ["step-2"], tags: ["distinct", "integration service", "single PO", "para 29"], verify: true,
    facts: `A contractor agrees to build a hospital, responsible for overall management and providing engineering, site clearance, foundation, procurement, construction, piping, wiring, installation and finishing.`,
    analysis: [
      { para: "para 27(a)", text: `The individual goods/services are capable of being distinct.` },
      { para: "para 29(a)", text: `But they are not distinct within the context of the contract — the entity provides a significant service of integrating them into the combined output (the hospital).` }
    ],
    conclusion: `The bundle is a <strong>single performance obligation</strong>; assess Step 5 (likely over time) for the whole build.`,
    journals: []
  },
  {
    id: "ex-11", ref: "Example 11", title: "Determining whether goods or services are distinct",
    step: 2, topics: ["step-2", "licences"], tags: ["distinct", "software", "licence", "multiple PO", "para 27"], verify: true,
    facts: `An entity grants a licence to standard software, plus installation (not significantly modifying the software), unspecified updates, and two years of technical support. The software is functional without the updates and support.`,
    analysis: [
      { para: "para 27", text: `Each promise is capable of being distinct and separately identifiable — installation is routine and available from others; updates/support do not significantly modify the software.` },
      { para: "para 22", text: `Four performance obligations: software licence, installation, updates, and technical support.` }
    ],
    conclusion: `<strong>Four performance obligations</strong>; allocate the transaction price across them by relative standalone selling price.`,
    journals: []
  },
  {
    id: "ex-12", ref: "Example 12", title: "Explicit and implicit promises in a contract",
    step: 2, topics: ["step-2", "warranties"], tags: ["implicit promise", "distinct", "customary practice", "para 24"], verify: true,
    facts: `A manufacturer sells products to a distributor for resale. It has a customary business practice of providing free maintenance services to the end customers who buy from the distributor, even though this is not written into the contract.`,
    analysis: [
      { para: "para 24", text: `Promises include those implied by customary business practice that create a valid expectation in the customer.` },
      { para: "para 26", text: `The implicit maintenance service is a distinct performance obligation to which part of the transaction price is allocated.` }
    ],
    conclusion: `The free maintenance is an <strong>implied performance obligation</strong> — allocate consideration to it and recognise as the service is provided.`,
    journals: []
  },

  /* ============ STEP 5 — OVER TIME / POINT IN TIME / PROGRESS ============ */
  {
    id: "ex-13", ref: "Example 13", title: "Customer simultaneously receives and consumes the benefits",
    step: 5, topics: ["step-5"], tags: ["over time", "para 35(a)", "series"], verify: true,
    facts: `An entity enters a contract to provide monthly payroll-processing services to a customer for one year.`,
    analysis: [
      { para: "para 35(a)", text: `The customer simultaneously receives and consumes the benefits of each month's processing as the entity performs — another entity would not need to re-perform work already done.` },
      { para: "para 22(b)", text: `The service is a series of distinct services with the same pattern of transfer — a single performance obligation satisfied over time.` }
    ],
    conclusion: `Recognise revenue <strong>over time</strong> as the processing is performed (e.g., ratably each month).`,
    journals: [
      { narr: "Each month of service (₹120,000 annual fee)", lines: [
        { acct: "Receivable", dr: "10,000" },
        { acct: "Revenue", cr: "10,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-14", ref: "Example 14", title: "Assessing alternative use and right to payment",
    step: 5, topics: ["step-5"], tags: ["over time", "para 35(c)", "no alternative use", "right to payment"], verify: true,
    facts: `An entity builds a specialised consulting report (or asset) unique to the customer. The contract prohibits redirecting the asset to another customer, and the entity has an enforceable right to payment (including a reasonable margin) for work completed to date if the customer cancels.`,
    analysis: [
      { para: "para 36", text: `The asset has no alternative use to the entity because of contractual and practical limitations on redirecting it.` },
      { para: "para 37", text: `The entity has an enforceable right to payment for performance completed to date, including a reasonable margin.` }
    ],
    conclusion: `Both conditions of para 35(c) are met — recognise revenue <strong>over time</strong>.`,
    journals: []
  },
  {
    id: "ex-15", ref: "Example 15", title: "Asset has no alternative use to the entity",
    step: 5, topics: ["step-5"], tags: ["over time", "no alternative use", "para 36"], verify: true,
    facts: `An entity manufactures units to a basic design but a substantive contractual restriction prevents it from directing a partially-completed unit to another customer; practically, redirecting a completed unit would require costly rework.`,
    analysis: [
      { para: "para 36", text: `A substantive contractual restriction (or significant practical/economic limitation on redirection) means the asset has no alternative use to the entity.` }
    ],
    conclusion: `The asset has <strong>no alternative use</strong>; combined with an enforceable right to payment, this supports over-time recognition under para 35(c).`,
    journals: []
  },
  {
    id: "ex-16", ref: "Example 16", title: "Enforceable right to payment for performance completed to date",
    step: 5, topics: ["step-5"], tags: ["over time", "right to payment", "para 37"], verify: true,
    facts: `A developer sells a multi-unit building. Under the contract, if the customer defaults the entity is entitled only to retain deposits and cannot compel payment for construction completed to date.`,
    analysis: [
      { para: "para 37", text: `A right to payment for performance completed to date must compensate for work performed (including a reasonable profit margin) on termination for reasons other than the entity's failure to perform.` },
      { para: "para 37", text: `Retaining a deposit is not equivalent to a right to payment for performance completed to date.` }
    ],
    conclusion: `Without an enforceable right to payment for work done, para 35(c) is not met — the obligation may be satisfied at a <strong>point in time</strong>.`,
    journals: []
  },
  {
    id: "ex-17", ref: "Example 17", title: "Point in time vs over time — assessing the criteria together",
    step: 5, topics: ["step-5"], tags: ["over time", "point in time", "para 35", "para 38"], verify: true,
    facts: `A developer constructs a residential unit. The entity assesses each over-time criterion: the customer does not control the asset as it is built, the asset has an alternative use, and there is no enforceable right to payment for performance to date.`,
    analysis: [
      { para: "para 35", text: `None of the three over-time criteria is met.` },
      { para: "para 38", text: `Therefore the obligation is satisfied at a point in time — weigh the indicators of control transfer (title, possession, risks and rewards, acceptance, right to payment).` }
    ],
    conclusion: `Recognise revenue <strong>at the point in time</strong> control of the completed unit transfers to the customer.`,
    journals: []
  },
  {
    id: "ex-18", ref: "Example 18", title: "Measuring progress when making goods or services available",
    step: 5, topics: ["step-5"], tags: ["over time", "output method", "time-based", "para 39"], verify: true,
    facts: `A health club grants a member unlimited access to its facilities for one year for an annual fee. The entity's obligation is to stand ready to provide facilities.`,
    analysis: [
      { para: "para 35(a)", text: `The member simultaneously receives and consumes the benefit of access as the entity performs — recognise over time.` },
      { para: "para B15/39", text: `Because the benefit is the availability of the facilities evenly across the period, a time-based measure of progress faithfully depicts the transfer.` }
    ],
    conclusion: `Recognise the annual fee <strong>ratably over the year</strong> (a time-based measure of progress).`,
    journals: [
      { narr: "Each month (₹12,000 annual fee)", lines: [
        { acct: "Cash / Receivable", dr: "1,000" },
        { acct: "Revenue", cr: "1,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-19", ref: "Example 19", title: "Uninstalled materials",
    step: 5, topics: ["step-5"], tags: ["over time", "input method", "cost-to-cost", "uninstalled materials", "para B19"], verify: true,
    facts: `A contractor refurbishes a building (a single over-time PO) for ₹5,000,000. It uses a cost-to-cost input method. The design specifies a large piece of equipment costing ₹1,500,000 which the customer controls before installation; total expected costs (incl. equipment) are ₹4,000,000. At period end, costs of ₹2,000,000 (incl. the ₹1,500,000 equipment) have been incurred.`,
    analysis: [
      { para: "para B19", text: `A cost-to-cost measure must be adjusted for goods that are not proportionate to progress — e.g., costly uninstalled materials the entity merely procures.` },
      { para: "para B19", text: `Exclude the equipment cost from both incurred and total costs when measuring progress, and recognise revenue for the equipment only up to its cost (zero margin).` }
    ],
    conclusion: `Measure progress on the other costs (₹500,000 of ₹2,500,000 = 20%), recognising ₹700,000 on those, plus ₹1,500,000 revenue = cost on the equipment (no margin).`,
    workings: `<div class="tbl-wrap"><table class="data"><thead><tr><th>Item</th><th class="num">₹</th></tr></thead><tbody>
      <tr><td>Progress on non-equipment costs: 500,000 ÷ 2,500,000 = 20%</td><td class="num">20%</td></tr>
      <tr><td>Revenue on non-equipment scope: 20% × (5,000,000 − 1,500,000)</td><td class="num">700,000</td></tr>
      <tr><td>Revenue on equipment (= cost, zero margin)</td><td class="num">1,500,000</td></tr>
      <tr class="total"><td>Total revenue to date</td><td class="num">2,200,000</td></tr>
    </tbody></table></div>`,
    journals: [
      { narr: "Revenue to date (uninstalled materials adjusted)", lines: [
        { acct: "Contract asset", dr: "2,200,000" },
        { acct: "Revenue", cr: "2,200,000", indent: true }
      ]}
    ]
  },

  /* ============ STEP 3 — TRANSACTION PRICE ============ */
  {
    id: "ex-20", ref: "Example 20", title: "Penalty gives rise to variable consideration",
    step: 3, topics: ["step-3"], tags: ["variable consideration", "penalty", "para 51"], verify: true,
    facts: `An entity contracts to build an asset for ₹1,000,000, with the consideration reduced by ₹100,000 if construction is not completed by a specified date (a penalty).`,
    analysis: [
      { para: "para 51", text: `The penalty makes the promised consideration variable — the amount depends on whether the deadline is met.` },
      { para: "para 53/56", text: `Estimate using expected value or most likely amount and include only to the extent highly probable of no significant reversal.` }
    ],
    conclusion: `The ₹100,000 penalty is <strong>variable consideration</strong>; the transaction price is estimated (e.g., ₹1,000,000 if timely completion is highly probable) subject to the constraint.`,
    journals: []
  },
  {
    id: "ex-21", ref: "Example 21", title: "Estimating variable consideration",
    step: 3, topics: ["step-3"], tags: ["variable consideration", "expected value", "most likely amount", "para 53"], verify: true,
    facts: `An entity is building a customised asset with a completion bonus. In scenario (a) there is a wide range of possible bonus outcomes; in scenario (b) there are only two outcomes — the bonus is earned or it is not.`,
    analysis: [
      { para: "para 53(a)", text: `Where there is a large range/number of possible amounts, the expected value (probability-weighted) method may better predict the consideration.` },
      { para: "para 53(b)", text: `Where there are only two possible outcomes, the most likely amount may be the better predictor.` }
    ],
    conclusion: `Select the method that better predicts the amount and apply it consistently: <strong>expected value</strong> for many outcomes, <strong>most likely amount</strong> for binary outcomes.`,
    journals: []
  },
  {
    id: "ex-22", ref: "Example 22", title: "Right of return",
    step: 3, topics: ["step-3", "presentation"], tags: ["right of return", "refund liability", "variable consideration", "para 55"], verify: true,
    facts: `An entity sells 100 products at ₹100 each with a 30-day full-refund return right. Cost per product is ₹60. It estimates 3 returns and concludes the constraint is met for 97 products.`,
    analysis: [
      { para: "para 55", text: `A right of return creates variable consideration — recognise revenue only for products not expected to be returned (97) and a refund liability for the rest.` },
      { para: "para B25", text: `Recognise an asset (and adjust cost of sales) for the right to recover products, at former carrying amount less recovery costs.` }
    ],
    conclusion: `Revenue = 97 × ₹100 = <strong>₹9,700</strong>; refund liability ₹300; recovery asset 3 × ₹60 = ₹180.`,
    journals: [
      { narr: "On transfer of 100 products", lines: [
        { acct: "Cash / Receivable", dr: "10,000" },
        { acct: "Revenue (97 units)", cr: "9,700", indent: true },
        { acct: "Refund liability (3 units)", cr: "300", indent: true }
      ]},
      { narr: "Cost of sales and recovery asset", lines: [
        { acct: "Cost of sales (97 × ₹60)", dr: "5,820" },
        { acct: "Asset — right to recover products (3 × ₹60)", dr: "180" },
        { acct: "Inventory", cr: "6,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-23", ref: "Example 23", title: "Price concessions",
    step: 3, topics: ["step-3"], tags: ["variable consideration", "price concession", "para 56"], verify: true,
    facts: `An entity sells products to a distributor and has a practice of giving retrospective price reductions (concessions) to help the distributor clear inventory. It sells 1,000 products at a list price of ₹100 and expects to grant an average ₹10 concession.`,
    analysis: [
      { para: "para 52", text: `The expected concessions make the consideration variable.` },
      { para: "para 56", text: `Include variable consideration only to the extent highly probable of no significant reversal — the entity estimates ₹90/unit.` }
    ],
    conclusion: `Transaction price = 1,000 × <strong>₹90 = ₹90,000</strong>, reflecting the expected price concession.`,
    journals: [
      { narr: "On sale (net of expected concession)", lines: [
        { acct: "Receivable", dr: "90,000" },
        { acct: "Revenue", cr: "90,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-24", ref: "Example 24", title: "Volume discount incentive",
    step: 3, topics: ["step-3"], tags: ["variable consideration", "volume discount", "para 56"], verify: true,
    facts: `An entity sells Product A at ₹100/unit but reduces the price retrospectively to ₹90/unit if the customer buys more than 1,000 units in the calendar year. In Q1 it sells 75 units and estimates purchases will not exceed 1,000.`,
    analysis: [
      { para: "para 50", text: `The retrospective volume discount makes consideration variable.` },
      { para: "para 56/59", text: `The entity estimates ₹100/unit (threshold not expected to be exceeded) and re-estimates each period; if the threshold later becomes expected, it adjusts to ₹90 with a cumulative catch-up.` }
    ],
    conclusion: `Q1 revenue = 75 × <strong>₹100 = ₹7,500</strong>; re-estimate each period.`,
    journals: [
      { narr: "Q1 sales (75 units @ ₹100)", lines: [
        { acct: "Receivable", dr: "7,500" },
        { acct: "Revenue", cr: "7,500", indent: true }
      ]}
    ]
  },
  {
    id: "ex-25", ref: "Example 25", title: "Management fees subject to the constraint",
    step: 3, topics: ["step-3"], tags: ["variable consideration", "constraint", "asset management", "para 56"], verify: true,
    facts: `An asset manager is entitled to a quarterly management fee of 2% of assets under management, plus a performance fee if fund returns exceed a benchmark. Both depend on the fund's market value, which is highly susceptible to factors outside the manager's control.`,
    analysis: [
      { para: "para 56/57", text: `The fees are variable and highly susceptible to market factors outside the entity's influence, increasing the likelihood/magnitude of a reversal.` },
      { para: "para 56", text: `Include amounts only to the extent it is highly probable no significant reversal will occur — often only as each quarter's value becomes known.` }
    ],
    conclusion: `Recognise the fees as the uncertainty resolves (e.g., at each quarter-end value); the performance fee is typically <strong>constrained</strong> until the measurement date.`,
    journals: []
  },
  {
    id: "ex-26", ref: "Example 26", title: "Significant financing component and right of return",
    step: 3, topics: ["step-3"], tags: ["financing component", "right of return", "para 60"], verify: true,
    facts: `An entity sells a product for ₹121, payable in two years, and grants the customer a right to return the product within 90 days. An appropriate discount rate is 10%.`,
    analysis: [
      { para: "para 60", text: `The two-year deferral gives a significant financing benefit; recognise revenue at the cash selling price and interest over time.` },
      { para: "para 55", text: `The return right is variable consideration — recognise revenue only for the amount not expected to be returned.` }
    ],
    conclusion: `Revenue ≈ ₹121 ÷ (1.10)² = <strong>₹100</strong> (cash selling price), adjusted for expected returns; the ₹21 difference is interest income over two years.`,
    journals: [
      { narr: "At transfer of control (after return period)", lines: [
        { acct: "Receivable", dr: "100" },
        { acct: "Revenue", cr: "100", indent: true }
      ]}
    ]
  },
  {
    id: "ex-27", ref: "Example 27", title: "Withheld payments (retention) on a long-term contract",
    step: 3, topics: ["step-3", "presentation"], tags: ["financing component", "retention", "para 62"], verify: true,
    facts: `In a long-term construction contract the customer withholds 5% of each progress payment as retention, released on satisfactory final completion.`,
    analysis: [
      { para: "para 62", text: `A difference in timing that exists to protect the customer from the entity failing to complete (retention) is generally not a significant financing component.` },
      { para: "para 60", text: `Judgement is required — the primary purpose of the retention is performance assurance, not financing.` }
    ],
    conclusion: `Retention withheld for performance assurance typically does <strong>not</strong> give rise to a significant financing component.`,
    journals: []
  },
  {
    id: "ex-28", ref: "Example 28", title: "Determining the discount rate",
    step: 3, topics: ["step-3"], tags: ["financing component", "discount rate", "cash selling price", "para 64"], verify: true,
    facts: `An entity sells equipment with two years' interest-free credit. The stated price is ₹5,000; the entity would sell for ₹4,000 cash today. The rate that discounts ₹5,000 to ₹4,000 over two years is ~11.8%.`,
    analysis: [
      { para: "para 64", text: `Use the rate that would be reflected in a separate financing transaction between the entity and customer at inception, reflecting the customer's credit characteristics.` },
      { para: "para 64", text: `The rate can be tested against the discount that equates the promised consideration to the cash selling price.` }
    ],
    conclusion: `Recognise revenue at the <strong>₹4,000 cash selling price</strong>; the ₹1,000 difference is interest income over two years.`,
    workings: `<div class="tbl-wrap"><table class="data"><thead><tr><th>Item</th><th class="num">₹</th></tr></thead><tbody>
      <tr><td>Revenue (cash selling price)</td><td class="num">4,000</td></tr>
      <tr><td>Total interest income over 2 years</td><td class="num">1,000</td></tr>
      <tr class="total"><td>Cash collected</td><td class="num">5,000</td></tr>
    </tbody></table></div>`,
    journals: [
      { narr: "At transfer of control", lines: [
        { acct: "Receivable", dr: "4,000" },
        { acct: "Revenue", cr: "4,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-29", ref: "Example 29", title: "Advance payment and assessment of a significant financing component",
    step: 3, topics: ["step-3"], tags: ["financing component", "advance payment", "para 62"], verify: true,
    facts: `A customer pays the full ₹5,000 price upfront, and the entity delivers the good two years later. The customer chose to pay in advance for its own reasons and controls the timing of transfer.`,
    analysis: [
      { para: "para 62(a)", text: `No significant financing component arises where the customer paid in advance and controls the timing of transfer of the good/service.` },
      { para: "para 60", text: `If instead the advance reflects a financing benefit to the entity, adjust for the time value of money.` }
    ],
    conclusion: `If the customer controls the timing (para 62(a)), <strong>no financing adjustment</strong>; otherwise accrete interest on the contract liability.`,
    journals: []
  },
  {
    id: "ex-30", ref: "Example 30", title: "Advance payment with a significant financing component",
    step: 3, topics: ["step-3"], tags: ["financing component", "advance payment", "contract liability", "para 60"], verify: true,
    facts: `An entity receives ₹4,000 upfront and delivers a good in two years. The arrangement provides the entity with a financing benefit; an appropriate rate is 6%.`,
    analysis: [
      { para: "para 60", text: `Recognise a contract liability of ₹4,000 and accrete interest expense over two years (increasing the liability).` },
      { para: "para 65", text: `At delivery, recognise revenue equal to the accreted contract liability.` }
    ],
    conclusion: `Revenue at delivery ≈ ₹4,000 × (1.06)² = <strong>₹4,494</strong>; the ₹494 accretion is interest expense.`,
    journals: [
      { narr: "On receiving advance", lines: [
        { acct: "Cash", dr: "4,000" },
        { acct: "Contract liability", cr: "4,000", indent: true }
      ]},
      { narr: "Interest accretion over the term", lines: [
        { acct: "Interest expense", dr: "494" },
        { acct: "Contract liability", cr: "494", indent: true }
      ]},
      { narr: "On delivery of the good", lines: [
        { acct: "Contract liability", dr: "4,494" },
        { acct: "Revenue", cr: "4,494", indent: true }
      ]}
    ]
  },
  {
    id: "ex-31", ref: "Example 31", title: "Entitlement to non-cash consideration",
    step: 3, topics: ["step-3"], tags: ["non-cash consideration", "fair value", "para 66"], verify: true,
    facts: `An entity provides a service in exchange for 100 shares of the customer, receivable on completion. The shares' fair value at contract inception is ₹10 each.`,
    analysis: [
      { para: "para 66", text: `Measure non-cash consideration at fair value.` },
      { para: "para 68", text: `If fair value varies for reasons other than its form (e.g., performance), apply the variable-consideration constraint; variability due only to the share price form is treated differently.` }
    ],
    conclusion: `Measure the transaction price using the <strong>fair value of the shares</strong> (₹1,000 at inception); recognise as the service is transferred.`,
    journals: [
      { narr: "On completing the service (shares received)", lines: [
        { acct: "Investment in shares (fair value)", dr: "1,000" },
        { acct: "Revenue", cr: "1,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-32", ref: "Example 32", title: "Consideration payable to a customer",
    step: 3, topics: ["step-3"], tags: ["consideration payable", "slotting fee", "para 70"], verify: true,
    facts: `A manufacturer sells goods to a retailer for ₹1,000,000 over a year and separately pays the retailer a ₹100,000 slotting fee for shelf space. The shelf access is not a distinct good/service transferred to the manufacturer.`,
    analysis: [
      { para: "para 70", text: `Because the payment is not for a distinct good/service, treat it as a reduction of the transaction price (and hence revenue).` },
      { para: "para 72", text: `Recognise the reduction at the later of transferring the goods or promising to pay.` }
    ],
    conclusion: `Recognise revenue of <strong>₹900,000</strong> (₹1,000,000 less the ₹100,000 slotting fee).`,
    journals: [
      { narr: "Slotting fee reduces revenue", lines: [
        { acct: "Revenue", dr: "100,000" },
        { acct: "Cash / Payable to customer", cr: "100,000", indent: true }
      ]}
    ]
  },

  /* ============ STEP 4 — ALLOCATION ============ */
  {
    id: "ex-33", ref: "Example 33", title: "Allocation methodology — relative standalone selling price",
    step: 4, topics: ["step-4"], tags: ["allocation", "SSP", "relative", "para 76"], verify: true,
    facts: `An entity has three performance obligations with standalone selling prices of ₹50, ₹25 and ₹75 (total ₹150). The transaction price is ₹100.`,
    analysis: [
      { para: "para 76", text: `Allocate the ₹100 in proportion to relative standalone selling prices.` },
      { para: "para 81", text: `The ₹50 aggregate discount is allocated proportionately across all three POs.` }
    ],
    conclusion: `Allocated: PO1 ₹33.33, PO2 ₹16.67, PO3 ₹50.00.`,
    workings: `<div class="tbl-wrap"><table class="data"><thead><tr><th>PO</th><th class="num">SSP ₹</th><th class="num">% of total</th><th class="num">Allocated ₹</th></tr></thead><tbody>
      <tr><td>PO 1</td><td class="num">50</td><td class="num">33.3%</td><td class="num">33.33</td></tr>
      <tr><td>PO 2</td><td class="num">25</td><td class="num">16.7%</td><td class="num">16.67</td></tr>
      <tr><td>PO 3</td><td class="num">75</td><td class="num">50.0%</td><td class="num">50.00</td></tr>
      <tr class="total"><td>Total</td><td class="num">150</td><td class="num">100%</td><td class="num">100.00</td></tr>
    </tbody></table></div>`,
    journals: []
  },
  {
    id: "ex-34", ref: "Example 34", title: "Allocating a discount to specific performance obligations",
    step: 4, topics: ["step-4"], tags: ["allocation", "discount", "bundle", "para 82"], verify: true,
    facts: `An entity regularly sells Products A, B and C individually at SSPs of ₹40, ₹55 and ₹45. It also regularly sells B and C together for ₹60. A customer buys all three for ₹100.`,
    analysis: [
      { para: "para 82", text: `There is observable evidence that the ₹40 discount belongs entirely to Products B and C (they are regularly sold together at a ₹40 discount).` },
      { para: "para 82", text: `Allocate the entire discount to B and C; Product A gets its full SSP of ₹40.` }
    ],
    conclusion: `A = ₹40 (full SSP); B + C = ₹60. Within B+C, allocate by relative SSP: B ₹33, C ₹27.`,
    workings: `<div class="tbl-wrap"><table class="data"><thead><tr><th>Product</th><th class="num">SSP ₹</th><th class="num">Allocated ₹</th></tr></thead><tbody>
      <tr><td>A</td><td class="num">40</td><td class="num">40.00</td></tr>
      <tr><td>B</td><td class="num">55</td><td class="num">33.00</td></tr>
      <tr><td>C</td><td class="num">45</td><td class="num">27.00</td></tr>
      <tr class="total"><td>Total</td><td class="num">140</td><td class="num">100.00</td></tr>
    </tbody></table></div>`,
    journals: []
  },
  {
    id: "ex-35", ref: "Example 35", title: "Allocation of variable consideration",
    step: 4, topics: ["step-4", "step-3"], tags: ["allocation", "variable consideration", "para 85"], verify: true,
    facts: `An entity has two performance obligations (a licence and a related service). Consideration includes a fixed amount plus a bonus that relates specifically to the entity's efforts on the second obligation.`,
    analysis: [
      { para: "para 85", text: `Allocate variable consideration entirely to one PO when it relates specifically to the entity's efforts to satisfy that PO and doing so meets the allocation objective.` },
      { para: "para 84", text: `The fixed amount is allocated on relative standalone selling prices.` }
    ],
    conclusion: `Allocate the bonus <strong>entirely to the second obligation</strong>; allocate the fixed amount by relative SSP.`,
    journals: []
  },

  /* ============ CONTRACT COSTS ============ */
  {
    id: "ex-36", ref: "Example 36", title: "Incremental costs of obtaining a contract",
    step: null, topics: ["contract-costs"], tags: ["contract costs", "commission", "amortisation", "para 91"], verify: true,
    facts: `An entity pays a ₹10,000 sales commission to obtain a 5-year service contract and expects to recover it. A separate ₹500 travel cost would have been incurred regardless of winning the contract.`,
    analysis: [
      { para: "para 91", text: `The ₹10,000 commission is an incremental cost of obtaining the contract and is expected to be recovered — recognise it as an asset.` },
      { para: "para 92", text: `The ₹500 travel is not incremental — expense it.` },
      { para: "para 99", text: `Amortise the ₹10,000 over the 5-year period consistent with the transfer of services (₹2,000/year).` }
    ],
    conclusion: `Capitalise <strong>₹10,000</strong>, amortise ₹2,000/year; expense the ₹500 travel immediately.`,
    journals: [
      { narr: "On paying the commission", lines: [
        { acct: "Contract cost asset", dr: "10,000" },
        { acct: "Cash", cr: "10,000", indent: true }
      ]},
      { narr: "Annual amortisation", lines: [
        { acct: "Amortisation expense", dr: "2,000" },
        { acct: "Contract cost asset", cr: "2,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-37", ref: "Example 37", title: "Costs that give rise to an asset (costs to fulfil)",
    step: null, topics: ["contract-costs"], tags: ["contract costs", "costs to fulfil", "para 95"], verify: true,
    facts: `An entity wins an outsourcing contract and incurs ₹40,000 of design/migration costs to set up its systems before providing the service. These costs relate directly to the contract, enhance resources used to satisfy future obligations, and are expected to be recovered.`,
    analysis: [
      { para: "para 95", text: `The set-up costs meet the criteria to be capitalised as costs to fulfil (directly related, enhance future resources, recoverable) and are not within another standard.` },
      { para: "para 99", text: `Amortise over the period the related services are provided.` }
    ],
    conclusion: `Capitalise the <strong>₹40,000</strong> fulfilment costs and amortise them over the service period.`,
    journals: [
      { narr: "On incurring set-up costs", lines: [
        { acct: "Contract fulfilment asset", dr: "40,000" },
        { acct: "Cash / Payables", cr: "40,000", indent: true }
      ]}
    ]
  },

  /* ============ PRESENTATION ============ */
  {
    id: "ex-38", ref: "Example 38", title: "Contract liability and receivable",
    step: null, topics: ["presentation"], tags: ["contract liability", "receivable", "para 106"], verify: true,
    facts: `On 1 January an entity enters a non-cancellable contract to transfer goods on 31 March for ₹1,000, payable on 1 March. The entity invoices and has an unconditional right to the ₹1,000 on 1 March.`,
    analysis: [
      { para: "para 106", text: `The entity has an unconditional right to consideration (a receivable) on 1 March, before it transfers the goods, so it recognises a receivable and a contract liability.` },
      { para: "para 105", text: `On 31 March, when control transfers, revenue is recognised and the contract liability is derecognised.` }
    ],
    conclusion: `On 1 March: recognise a <strong>receivable and contract liability</strong> of ₹1,000. On 31 March: recognise revenue.`,
    journals: [
      { narr: "1 March — unconditional right arises", lines: [
        { acct: "Receivable", dr: "1,000" },
        { acct: "Contract liability", cr: "1,000", indent: true }
      ]},
      { narr: "31 March — control of goods transfers", lines: [
        { acct: "Contract liability", dr: "1,000" },
        { acct: "Revenue", cr: "1,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-39", ref: "Example 39", title: "Contract asset recognised for the entity's performance",
    step: null, topics: ["presentation"], tags: ["contract asset", "conditional right", "para 107"], verify: true,
    facts: `An entity transfers Product A to a customer but its right to the ₹1,000 for Product A is conditional on also delivering Product B (a single price for both). Product B is delivered later.`,
    analysis: [
      { para: "para 107", text: `On transferring Product A, the entity's right to consideration is conditional on transferring Product B, so it recognises a contract asset (not a receivable).` },
      { para: "para 108", text: `When Product B transfers, the right becomes unconditional and the contract asset is reclassified to a receivable.` }
    ],
    conclusion: `Recognise a <strong>contract asset</strong> on delivering Product A; reclassify to a receivable when Product B transfers.`,
    journals: [
      { narr: "On transferring Product A (conditional right)", lines: [
        { acct: "Contract asset", dr: "1,000" },
        { acct: "Revenue — Product A", cr: "1,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-40", ref: "Example 40", title: "Receivable recognised for the entity's performance",
    step: null, topics: ["presentation"], tags: ["receivable", "unconditional right", "para 108"], verify: true,
    facts: `An entity transfers a product for which it has an unconditional right to ₹1,000 (only the passage of time is required before payment is due).`,
    analysis: [
      { para: "para 108", text: `Because the right to consideration is unconditional, recognise a receivable — subject to Ind AS 109 (impairment).` },
      { para: "para 107", text: `Contrast with a contract asset, which arises when the right is conditional on something other than the passage of time.` }
    ],
    conclusion: `Recognise a <strong>receivable</strong> of ₹1,000 with corresponding revenue.`,
    journals: [
      { narr: "On transfer of the product", lines: [
        { acct: "Receivable", dr: "1,000" },
        { acct: "Revenue", cr: "1,000", indent: true }
      ]}
    ]
  },

  /* ============ DISCLOSURE ============ */
  {
    id: "ex-41", ref: "Example 41", title: "Disaggregation of revenue — quantitative disclosure",
    step: null, topics: ["disclosure"], tags: ["disclosure", "disaggregation", "para 114"], verify: true,
    facts: `An entity reports two segments (consumer products and transport). It presents a table disaggregating revenue by primary geographical market, major product line, and timing of transfer (point in time vs over time), reconciled to segment revenue.`,
    analysis: [
      { para: "para 114", text: `Disaggregate revenue into categories that depict how the nature, amount, timing and uncertainty of revenue and cash flows are affected by economic factors.` },
      { para: "para 115", text: `Provide enough information to relate disaggregated revenue to each reportable segment's revenue.` }
    ],
    conclusion: `Present a disaggregation table (e.g., by market, product line and timing) reconciled to <strong>segment revenue</strong>.`,
    journals: []
  },
  {
    id: "ex-42", ref: "Example 42", title: "Remaining performance obligations — quantitative disclosure",
    step: null, topics: ["disclosure"], tags: ["disclosure", "remaining performance obligations", "para 120"], verify: true,
    facts: `An entity has multi-year contracts and discloses the aggregate transaction price allocated to unsatisfied performance obligations and when it expects to recognise that amount as revenue (in time bands, e.g., within 1 year, 1–2 years, beyond).`,
    analysis: [
      { para: "para 120", text: `Disclose the transaction price allocated to remaining (unsatisfied or partially unsatisfied) performance obligations, and when it will be recognised.` },
      { para: "para 121", text: `Practical expedients (contracts ≤ 1 year, or the right-to-invoice expedient) may exempt certain amounts, which must be disclosed.` }
    ],
    conclusion: `Disclose the remaining transaction price in <strong>time bands</strong>, noting any expedients applied.`,
    journals: []
  },
  {
    id: "ex-43", ref: "Example 43", title: "Remaining performance obligations — qualitative disclosure / expedient",
    step: null, topics: ["disclosure"], tags: ["disclosure", "practical expedient", "para 122"], verify: true,
    facts: `An entity uses the practical expedient not to disclose remaining performance obligations for contracts with an original expected duration of one year or less, and where it recognises revenue at the amount it has the right to invoice.`,
    analysis: [
      { para: "para 122", text: `Where a quantitative disclosure is not provided because of an expedient, provide a qualitative explanation of the nature of the remaining obligations and why the expedient applies.` }
    ],
    conclusion: `Provide a <strong>qualitative explanation</strong> of remaining obligations and disclose the expedient used.`,
    journals: []
  },

  /* ============ WARRANTIES ============ */
  {
    id: "ex-44", ref: "Example 44", title: "Warranties — assurance vs service type",
    step: null, topics: ["warranties"], tags: ["warranty", "service-type", "separate PO", "para B28"], verify: true,
    facts: `An entity sells a product for ₹1,000 with a standard 1-year assurance warranty (required by law) and an optional 2-year extended warranty separately priced at ₹150, which the customer buys.`,
    analysis: [
      { para: "para B28", text: `The 1-year assurance warranty is not a performance obligation — account for it under Ind AS 37 as a provision.` },
      { para: "para B29", text: `The extended warranty is sold separately, so it is a service-type warranty and a distinct performance obligation.` }
    ],
    conclusion: `Allocate price between the product and the service warranty; recognise the ₹150 over the 2-year service period.`,
    journals: [
      { narr: "On sale (product + extended warranty)", lines: [
        { acct: "Cash", dr: "1,150" },
        { acct: "Revenue — product", cr: "1,000", indent: true },
        { acct: "Contract liability — service warranty", cr: "150", indent: true }
      ]},
      { narr: "Assurance warranty provision (Ind AS 37)", lines: [
        { acct: "Warranty expense", dr: "XX" },
        { acct: "Warranty provision", cr: "XX", indent: true }
      ]}
    ]
  },

  /* ============ PRINCIPAL VS AGENT ============ */
  {
    id: "ex-45", ref: "Example 45", title: "Arranging for the provision of goods or services — entity is an agent",
    step: null, topics: ["principal-agent"], tags: ["principal vs agent", "net", "control", "para B36"], verify: true,
    facts: `An entity operates a website letting customers buy goods from various suppliers. Suppliers set prices, hold inventory risk and are responsible for fulfilment; the entity never obtains control of the goods and earns a 10% commission.`,
    analysis: [
      { para: "para B35/B37", text: `The entity does not control the goods before transfer — the supplier is primarily responsible, holds inventory risk and sets prices.` },
      { para: "para B36", text: `Its promise is to arrange for the goods to be provided — it is an agent.` }
    ],
    conclusion: `Recognise revenue <strong>net</strong> — the 10% commission only.`,
    journals: [
      { narr: "On a ₹1,000 sale processed for a supplier", lines: [
        { acct: "Cash", dr: "1,000" },
        { acct: "Payable to supplier", cr: "900", indent: true },
        { acct: "Revenue (commission)", cr: "100", indent: true }
      ]}
    ]
  },
  {
    id: "ex-46", ref: "Example 46", title: "Promise to provide goods or services — entity is a principal",
    step: null, topics: ["principal-agent"], tags: ["principal vs agent", "gross", "control", "para B35"], verify: true,
    facts: `An entity contracts to provide equipment. It obtains legal title momentarily before transferring each unit to the customer, is primarily responsible for acceptability, and has discretion in setting the price.`,
    analysis: [
      { para: "para B35", text: `The entity controls each unit before transfer — it obtains title, directs its use, and bears responsibility and pricing discretion.` },
      { para: "para B35", text: `It is a principal for the equipment.` }
    ],
    conclusion: `Recognise revenue <strong>gross</strong> (full sale price), with the purchase cost in cost of sales.`,
    journals: [
      { narr: "On sale of a unit for ₹1,000 (cost ₹700)", lines: [
        { acct: "Cash / Receivable", dr: "1,000" },
        { acct: "Revenue", cr: "1,000", indent: true },
        { acct: "Cost of sales", dr: "700" },
        { acct: "Inventory", cr: "700", indent: true }
      ]}
    ]
  },
  {
    id: "ex-46a", ref: "Example 46A", title: "Principal — entity controls a right to a service before transfer",
    step: null, topics: ["principal-agent"], tags: ["principal vs agent", "gross", "right to service", "para B35A"], verify: true,
    facts: `An entity contracts with a customer to provide airline tickets. It buys the tickets (obtaining a right to fly on specified flights) before selling them on, controls that right, and sets the price to the customer.`,
    analysis: [
      { para: "para B35A", text: `A specified good/service can be a right to a good/service to be provided by another party — control of that right before transfer indicates the entity is a principal.` },
      { para: "para B37", text: `The entity has pricing discretion and controls the ticket (right) before transfer, indicating principal status.` }
    ],
    conclusion: `The entity is a <strong>principal</strong> — recognise revenue gross for the tickets.`,
    journals: []
  },
  {
    id: "ex-47", ref: "Example 47", title: "Promise to provide goods or services — principal (integrated service)",
    step: null, topics: ["principal-agent"], tags: ["principal vs agent", "gross", "integration", "para B35"], verify: true,
    facts: `An entity contracts to provide office maintenance, engaging third-party contractors to perform parts of the work. It is responsible to the customer for the overall service, directs the contractors, and integrates their work into the combined service it provides.`,
    analysis: [
      { para: "para B35", text: `The entity controls the specified services (an integrated maintenance service) before they are transferred, using the subcontractors as inputs.` },
      { para: "para B37", text: `It is primarily responsible for fulfilment and directs the contractors — indicators of principal status.` }
    ],
    conclusion: `The entity is a <strong>principal</strong> — recognise revenue gross, with subcontractor costs in cost of sales.`,
    journals: []
  },
  {
    id: "ex-48", ref: "Example 48", title: "Arranging for the provision of goods or services — agent",
    step: null, topics: ["principal-agent"], tags: ["principal vs agent", "net", "para B36"], verify: true,
    facts: `An entity sells vouchers redeemable for services provided by third-party spas. It does not control the spa services before transfer, is not responsible for fulfilment and has no inventory risk; it retains a commission.`,
    analysis: [
      { para: "para B36", text: `The entity's promise is to arrange for another party to provide the spa services.` },
      { para: "para B37", text: `It does not control the service before transfer and lacks the principal indicators.` }
    ],
    conclusion: `The entity is an <strong>agent</strong> — recognise revenue net (the commission retained).`,
    journals: []
  },
  {
    id: "ex-48a", ref: "Example 48A", title: "Entity is a principal and an agent in the same contract",
    step: null, topics: ["principal-agent"], tags: ["principal vs agent", "mixed", "para B34"], verify: true,
    facts: `An entity sells a package that includes goods it controls before transfer (as principal) and a separate service arranged from a third party (as agent).`,
    analysis: [
      { para: "para B34", text: `The principal/agent assessment is made separately for each specified good or service (or distinct bundle) promised to the customer.` },
      { para: "para B35/B36", text: `The entity is a principal for the goods it controls and an agent for the arranged service.` }
    ],
    conclusion: `Recognise revenue <strong>gross for the goods</strong> (principal) and <strong>net for the arranged service</strong> (agent).`,
    journals: []
  },

  /* ============ CUSTOMER OPTIONS & MATERIAL RIGHTS ============ */
  {
    id: "ex-49", ref: "Example 49", title: "Option that provides a material right — discount voucher",
    step: null, topics: ["options"], tags: ["material right", "customer option", "allocation", "para B40"], verify: true,
    facts: `An entity sells Product A for ₹100 and gives the customer a coupon for 40% off any purchase in the next 30 days. The entity normally offers a 10% seasonal discount to all customers. It estimates 80% redemption on an average ₹50 purchase.`,
    analysis: [
      { para: "para B40", text: `The incremental discount (40% vs the 10% normally available) is a material right the customer would not receive without the contract — a performance obligation.` },
      { para: "para B42", text: `Estimate the option's SSP: incremental 30% × ₹50 average × 80% redemption = ₹12.` },
      { para: "para 74", text: `Allocate ₹100 between Product A (SSP ₹100) and the option (SSP ₹12): A = ₹89.29, option = ₹10.71.` }
    ],
    conclusion: `Recognise <strong>₹89.29</strong> for Product A now; defer <strong>₹10.71</strong> until the option is exercised or expires.`,
    workings: `<div class="tbl-wrap"><table class="data"><thead><tr><th>Item</th><th class="num">SSP ₹</th><th class="num">Allocated ₹</th></tr></thead><tbody>
      <tr><td>Product A</td><td class="num">100.00</td><td class="num">89.29</td></tr>
      <tr><td>Option (material right)</td><td class="num">12.00</td><td class="num">10.71</td></tr>
      <tr class="total"><td>Total</td><td class="num">112.00</td><td class="num">100.00</td></tr>
    </tbody></table></div>`,
    journals: [
      { narr: "On sale of Product A", lines: [
        { acct: "Cash", dr: "100.00" },
        { acct: "Revenue — Product A", cr: "89.29", indent: true },
        { acct: "Contract liability — option", cr: "10.71", indent: true }
      ]}
    ]
  },
  {
    id: "ex-50", ref: "Example 50", title: "Option that does not provide a material right",
    step: null, topics: ["options"], tags: ["customer option", "no material right", "para B41"], verify: true,
    facts: `An entity sells Product A for ₹100 and gives the customer a 10% discount voucher for future purchases. The entity offers the same 10% discount to all customers as part of a marketing programme.`,
    analysis: [
      { para: "para B41", text: `A discount that a customer could receive without entering into the contract (available to a wide class of customers) does not provide a material right.` },
      { para: "para B40", text: `Only the incremental discount beyond that normally available is a material right.` }
    ],
    conclusion: `No material right exists — <strong>no separate performance obligation</strong>; the future discount is accounted for only if and when exercised.`,
    journals: []
  },
  {
    id: "ex-51", ref: "Example 51", title: "Option that provides a material right — renewal option",
    step: null, topics: ["options", "upfront-fees"], tags: ["material right", "renewal option", "para B40"], verify: true,
    facts: `An entity provides a one-year service for ₹100 with an option to renew each year at ₹100. Because existing customers can renew at a rate below what a new customer would pay (or without repeating a set-up cost), the renewal option confers a material right; average customer life is three years.`,
    analysis: [
      { para: "para B40", text: `The renewal option gives a material right the customer would not obtain without the initial contract.` },
      { para: "para B43", text: `Alternatively, use the practical approach that looks through to the total goods/services expected to be provided over the anticipated customer life.` }
    ],
    conclusion: `Allocate part of the consideration to the renewal right and recognise it over the <strong>expected customer life</strong> (e.g., three years).`,
    journals: []
  },
  {
    id: "ex-52", ref: "Example 52", title: "Customer loyalty programme (points) and breakage",
    step: null, topics: ["options", "breakage"], tags: ["loyalty points", "material right", "breakage", "para B42"], verify: true,
    facts: `A retailer grants 1 loyalty point for every ₹10 of purchases; each point is redeemable for a ₹1 discount on future purchases. A customer buys ₹100,000 of goods and earns 10,000 points. The entity estimates 9,500 points will be redeemed, so the standalone selling price of a point is ₹0.95 (₹1 × 9,500 ÷ 10,000).`,
    analysis: [
      { para: "para B40", text: `The points give the customer a material right — a performance obligation.` },
      { para: "para B42", text: `SSP of the points = 10,000 × ₹0.95 = ₹9,500. Allocate the ₹100,000 between goods (SSP ₹100,000) and points (SSP ₹9,500) by relative SSP.` },
      { para: "para B46", text: `Recognise revenue for the points as they are redeemed; the expected breakage (the 500 points not expected to be redeemed) is recognised in proportion to the pattern of redemptions.` }
    ],
    conclusion: `Allocate <strong>₹8,676</strong> to the points (deferred) and <strong>₹91,324</strong> to the goods; recognise the points as redeemed, releasing breakage in proportion.`,
    workings: `<div class="tbl-wrap"><table class="data"><thead><tr><th>Item</th><th class="num">SSP ₹</th><th class="num">Allocated ₹</th></tr></thead><tbody>
      <tr><td>Goods</td><td class="num">100,000</td><td class="num">91,324</td></tr>
      <tr><td>Points (10,000 × ₹0.95)</td><td class="num">9,500</td><td class="num">8,676</td></tr>
      <tr class="total"><td>Total</td><td class="num">109,500</td><td class="num">100,000</td></tr>
    </tbody></table></div>
    <p style="font-size:var(--fs-sm)">Allocation: goods = 100,000 × (100,000 ÷ 109,500) = ₹91,324; points = 100,000 × (9,500 ÷ 109,500) = ₹8,676. If 4,750 points (half of the 9,500 expected) are redeemed in period 1, recognise ₹8,676 × (4,750 ÷ 9,500) = ₹4,338 of the deferred points revenue.</p>`,
    journals: [
      { narr: "On the ₹100,000 sale", lines: [
        { acct: "Cash", dr: "100,000" },
        { acct: "Revenue — goods", cr: "91,324", indent: true },
        { acct: "Contract liability — points", cr: "8,676", indent: true }
      ]},
      { narr: "Period 1 — 4,750 points redeemed (of 9,500 expected)", lines: [
        { acct: "Contract liability — points", dr: "4,338" },
        { acct: "Revenue — points", cr: "4,338", indent: true }
      ]}
    ]
  },

  /* ============ NON-REFUNDABLE UPFRONT FEES ============ */
  {
    id: "ex-53", ref: "Example 53", title: "Non-refundable upfront fee (joining fee)",
    step: null, topics: ["upfront-fees", "options"], tags: ["upfront fee", "material right", "membership", "para B49"], verify: true,
    facts: `A health club charges a non-refundable joining fee of ₹150 plus ₹40 per month. The joining activity does not transfer a promised service. Members stay on average three years.`,
    analysis: [
      { para: "para B49", text: `The joining fee is an advance payment for future services; the set-up activity is not a performance obligation.` },
      { para: "para B49", text: `Recognise the ₹150 over the period the customer benefits — the expected membership (including a material right to renew) of three years, i.e., ~₹4.17/month.` }
    ],
    conclusion: `Do not recognise the ₹150 upfront — spread it over the <strong>expected 3-year</strong> relationship alongside the ₹40 monthly fee.`,
    journals: [
      { narr: "On receipt of joining fee", lines: [
        { acct: "Cash", dr: "150" },
        { acct: "Contract liability", cr: "150", indent: true }
      ]},
      { narr: "Each month (portion of upfront + monthly)", lines: [
        { acct: "Cash (monthly fee)", dr: "40" },
        { acct: "Contract liability (150 ÷ 36)", dr: "4.17" },
        { acct: "Revenue", cr: "44.17", indent: true }
      ]}
    ]
  },

  /* ============ LICENCES OF IP ============ */
  {
    id: "ex-54", ref: "Example 54", title: "Licence combined with other goods/services — is the licence distinct?",
    step: null, topics: ["licences", "step-2"], tags: ["licence", "distinct", "para B54"], verify: true,
    facts: `A pharmaceutical entity licenses a drug formula and also promises to manufacture the drug for the customer. The manufacturing process is specialised and only the entity can perform it; the licence and manufacturing are highly interrelated.`,
    analysis: [
      { para: "para B54", text: `The licence is not distinct from the manufacturing service because the customer cannot benefit from the licence without the entity's specialised manufacturing.` },
      { para: "para 30", text: `Combine the licence and manufacturing into a single performance obligation and determine its recognition pattern.` }
    ],
    conclusion: `The licence is <strong>not distinct</strong> — account for the combined obligation as a whole (not as a separate licence).`,
    journals: []
  },
  {
    id: "ex-55", ref: "Example 55", title: "Licence of intellectual property — distinct licence",
    step: null, topics: ["licences"], tags: ["licence", "distinct", "right to use", "para B58"], verify: true,
    facts: `An entity licenses a completed film to a customer for a fixed fee, with no further obligations. The entity does not undertake activities that change the film after the licence is granted.`,
    analysis: [
      { para: "para B61", text: `Because the entity's activities do not significantly affect the IP after transfer, the licence is a right to use the IP as it exists at the point granted.` },
      { para: "para B58", text: `Contrast with a right to access, which applies when the entity's ongoing activities significantly affect the IP.` }
    ],
    conclusion: `A distinct right-to-use licence — recognise the fixed fee <strong>at the point in time</strong> the licence transfers.`,
    journals: [
      { narr: "On granting the licence (right to use)", lines: [
        { acct: "Receivable", dr: "500,000" },
        { acct: "Revenue — licence", cr: "500,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-56", ref: "Example 56", title: "Identifying a distinct licence within a bundle",
    step: null, topics: ["licences", "step-2"], tags: ["licence", "distinct", "software", "para B54"], verify: true,
    facts: `An entity licenses software and also provides significant customisation that substantially modifies the software so it functions as the customer requires.`,
    analysis: [
      { para: "para B54", text: `The licence and the customisation are not separately identifiable — the customisation significantly modifies the licensed software.` },
      { para: "para 29(b)", text: `Combine them into a single performance obligation (typically satisfied over time as the customised solution is created).` }
    ],
    conclusion: `The licence is <strong>not distinct</strong> from the customisation — a single combined performance obligation.`,
    journals: []
  },
  {
    id: "ex-57", ref: "Example 57", title: "Franchise rights — access to intellectual property",
    step: null, topics: ["licences"], tags: ["licence", "franchise", "right to access", "para B58"], verify: true,
    facts: `An entity grants a franchisee the right to use its trade name and business system for 10 years, plus ongoing marketing and system support. The entity's continuing activities (brand promotion, updates) significantly affect the IP the franchisee has rights to.`,
    analysis: [
      { para: "para B58", text: `The franchise licence is a right to access the IP — the entity's ongoing activities significantly affect the IP, the customer is exposed to those effects, and they do not transfer a separate good/service.` },
      { para: "para B58", text: `Recognise the licence revenue over the franchise term.` }
    ],
    conclusion: `The franchise right is a <strong>right to access</strong> — recognise over time across the 10-year term (a fixed fee spread; sales-based royalties per para B63).`,
    journals: []
  },
  {
    id: "ex-58", ref: "Example 58", title: "Access to intellectual property (ongoing entity activities)",
    step: null, topics: ["licences"], tags: ["licence", "right to access", "over time", "para B58"], verify: true,
    facts: `An entity licenses a sports team's name and logo for use on the customer's products for four years. The entity continues to support and develop the brand (e.g., games, promotion) throughout the period.`,
    analysis: [
      { para: "para B58", text: `The entity's ongoing activities significantly affect the IP; the customer is exposed to any positive or negative effects — this is a right to access.` }
    ],
    conclusion: `Recognise the licence revenue <strong>over the four-year term</strong> (right to access).`,
    journals: []
  },
  {
    id: "ex-59", ref: "Example 59", title: "Right to use intellectual property (static IP)",
    step: null, topics: ["licences"], tags: ["licence", "right to use", "point in time", "para B61"], verify: true,
    facts: `An entity licenses a classic song recording for use in a customer's advertisement. The entity will not change the recording, and the licence gives the customer the right to use the IP as it exists when granted.`,
    analysis: [
      { para: "para B61", text: `The IP is static (the entity undertakes no activities that change it) — the licence is a right to use.` }
    ],
    conclusion: `Recognise the licence fee <strong>at the point in time</strong> the customer can use the recording.`,
    journals: []
  },
  {
    id: "ex-60", ref: "Example 60", title: "Sales-based royalty promised for a licence of IP",
    step: null, topics: ["licences"], tags: ["licence", "royalty", "para B63", "sales-based"], verify: true,
    facts: `An entity licenses a film to a customer in exchange for 5% of the customer's box-office receipts (a sales-based royalty). The licence is a right to use the IP as it exists when granted.`,
    analysis: [
      { para: "para B63", text: `The royalty exception applies: recognise revenue at the later of (a) the subsequent sale/usage occurring, or (b) satisfaction of the related performance obligation.` },
      { para: "para B63", text: `Since the licence (the PO) is already satisfied, recognise royalty revenue as box-office receipts occur.` }
    ],
    conclusion: `Recognise the 5% royalty <strong>as receipts are earned</strong> — not upfront, despite it being a right-to-use licence.`,
    journals: [
      { narr: "As ₹1,000,000 box-office receipts arise (5%)", lines: [
        { acct: "Receivable", dr: "50,000" },
        { acct: "Revenue — royalty", cr: "50,000", indent: true }
      ]}
    ]
  },
  {
    id: "ex-61", ref: "Example 61", title: "Sales-based royalty for a licence plus other goods/services",
    step: null, topics: ["licences"], tags: ["licence", "royalty", "para B63", "predominant"], verify: true,
    facts: `An entity licenses a brand name and also supplies related consumable products. It receives a single sales-based royalty that relates to both the licence and the products, but the royalty relates predominantly to the licence.`,
    analysis: [
      { para: "para B63A", text: `The royalty exception applies to the whole royalty when it relates predominantly to a licence of IP (do not split it).` },
      { para: "para B63", text: `Recognise the royalty at the later of the sale/usage occurring or satisfaction of the related PO.` }
    ],
    conclusion: `Because the royalty relates <strong>predominantly to the licence</strong>, apply the para B63 exception to the entire royalty.`,
    journals: []
  },

  /* ============ REPURCHASE AGREEMENTS ============ */
  {
    id: "ex-62", ref: "Example 62", title: "Repurchase agreement — call option (financing)",
    step: null, topics: ["repurchase"], tags: ["repurchase", "financing", "call option", "para B66"], verify: true,
    facts: `An entity sells an asset for ₹1,000,000 and simultaneously enters a call option to repurchase it for ₹1,100,000 in two years.`,
    analysis: [
      { para: "para B66", text: `The entity has a right to repurchase (call option) at a price above the original selling price — this is a financing arrangement, not a sale.` },
      { para: "para B68", text: `Continue to recognise the asset; recognise a financial liability of ₹1,000,000; recognise the ₹100,000 difference as interest expense over two years.` }
    ],
    conclusion: `<strong>No revenue.</strong> Treat as a financing: liability ₹1,000,000; interest expense ₹100,000 over the term.`,
    journals: [
      { narr: "On receipt of consideration", lines: [
        { acct: "Cash", dr: "1,000,000" },
        { acct: "Financial liability", cr: "1,000,000", indent: true }
      ]},
      { narr: "Over the term — interest", lines: [
        { acct: "Interest expense", dr: "100,000" },
        { acct: "Financial liability", cr: "100,000", indent: true }
      ]}
    ]
  },

  /* ============ BILL-AND-HOLD ============ */
  {
    id: "ex-63", ref: "Example 63", title: "Bill-and-hold arrangement",
    step: null, topics: ["bill-hold"], tags: ["bill and hold", "control", "custodial", "para B81"], verify: true,
    facts: `A customer buys machinery for ₹500,000 but asks the entity to retain it in the entity's warehouse for three months due to lack of space. The machine is separately identified as the customer's, ready to ship, and cannot be redirected.`,
    analysis: [
      { para: "para B81", text: `All bill-and-hold criteria are met: substantive reason (customer request), separately identified, ready for transfer, and the entity cannot use/redirect it.` },
      { para: "para B82", text: `The custodial (storage) service is a separate performance obligation — allocate part of the price to it.` }
    ],
    conclusion: `Recognise revenue for the machine when control transfers (now); recognise the <strong>custodial service separately over three months</strong>.`,
    journals: [
      { narr: "On transfer of control (machine)", lines: [
        { acct: "Receivable", dr: "500,000" },
        { acct: "Revenue — machine", cr: "490,000", indent: true },
        { acct: "Contract liability — custodial service", cr: "10,000", indent: true }
      ]}
    ]
  },

  /* ============ CONSIGNMENT (application guidance illustration) ============ */
  {
    id: "ex-cons", ref: "Consignment (paras B77–B78)", title: "Consignment arrangement — no revenue on delivery",
    step: null, topics: ["consignment"], tags: ["consignment", "control", "para B78"], verify: true,
    facts: `An entity delivers products to a dealer but retains the ability to require their return or transfer to another dealer, and the dealer has no unconditional obligation to pay until the products are sold to an end customer.`,
    analysis: [
      { para: "para B78", text: `The indicators show the dealer has not obtained control — the entity controls the products until a specified event (sale) and can require return.` },
      { para: "para B77", text: `Do not recognise revenue on delivery to the dealer; recognise when the dealer sells to the end customer (control transfers).` }
    ],
    conclusion: `No revenue on delivery — the goods remain the entity's inventory <strong>on consignment</strong> until sold to the end customer.`,
    journals: [
      { narr: "On sale by the dealer to an end customer", lines: [
        { acct: "Receivable / Cash", dr: "XX" },
        { acct: "Revenue", cr: "XX", indent: true }
      ]}
    ]
  }
];
