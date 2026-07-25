/* ============================================================
   Ind AS 115 — Core content (5-step model + special topics)
   Data-driven. Each section: {id, title, cite, verify, body(html)}
   `cite` renders a §/IE chip; `verify` marks the amber flag.
   NOTE: Ind AS 115 is based on IFRS 15 but carries India-specific
   carve-ins — paras 51AA (penalties), 109AA (excise duty),
   126AA (revenue-to-contract-price reconciliation) and B20AA
   (transfer of control with an unconditional right of return).
   See the "Ind AS 115 vs IFRS 15 & old AS" topic.
   Paragraph numbers are given to be traceable to the bare
   standard; treat flagged items as "verify against source".
   ============================================================ */
window.SK = window.SK || {};

SK.content = {
  /* ---------------- THE 5 STEPS ---------------- */
  steps: [
    {
      id: "step-1", num: 1, icon: "①",
      title: "Identify the Contract",
      lead: "A contract with a customer exists — and falls within Ind AS 115 — only when five criteria are met. Combination and modification rules decide the unit of account.",
      sections: [
        {
          id: "s1-scope", title: "Scope & the core principle", cite: ["para 2", "para 5"],
          body: `
          <div class="callout principle"><div class="tag">Core principle · para 2</div>
          <p>An entity recognises revenue to depict the transfer of promised goods or services to customers in an amount that reflects the <strong>consideration to which the entity expects to be entitled</strong> in exchange for those goods or services.</p></div>
          <p>Apply the standard to all contracts with customers, <em>except</em>: lease contracts (Ind AS 116), insurance contracts (Ind AS 117 / Ind AS 104), financial instruments and other contractual rights within Ind AS 109 / 110 / 111 / 27 / 28, and certain non-monetary exchanges between entities in the same line of business to facilitate sales to third parties.</p>
          <p>A <em>customer</em> is a party that has contracted with the entity to obtain goods or services that are an output of the entity's ordinary activities in exchange for consideration.</p>`
        },
        {
          id: "s1-criteria", title: "The five contract-existence criteria", cite: ["para 9"], verify: true,
          body: `
          <div class="callout requirement"><div class="tag">Requirement · para 9</div>
          <p>Account for a contract with a customer only when <strong>all</strong> of the following are met:</p></div>
          <ol>
            <li><strong>Approval & commitment</strong> — the parties have approved the contract (in writing, orally, or per customary practice) and are committed to perform.</li>
            <li><strong>Rights identifiable</strong> — the entity can identify each party's rights regarding the goods or services to be transferred.</li>
            <li><strong>Payment terms identifiable</strong> — the entity can identify the payment terms.</li>
            <li><strong>Commercial substance</strong> — the contract has commercial substance (risk, timing or amount of future cash flows is expected to change).</li>
            <li><strong>Collectability probable</strong> — it is probable the entity will collect the consideration it is entitled to in exchange for the goods or services that <em>will be transferred</em>. Assess only the amount for goods/services that will actually be transferred (i.e., after considering price concessions).</li>
          </ol>
          <div class="callout tip"><div class="tag">Teaching note</div><p>"Probable" under Ind AS 115 means <em>more likely than not</em> — consistent with Ind AS usage. If any criterion fails, revisit continuously; a contract that fails is <em>not</em> accounted for as a contract until criteria are met.</p></div>`
        },
        {
          id: "s1-noncontract", title: "Consideration received when no contract exists", cite: ["para 15", "para 16"],
          body: `
          <p>If the criteria are not met but the entity receives consideration, recognise the consideration as <strong>revenue only when</strong> either: (a) the entity has no remaining obligations and all (or substantially all) consideration has been received and is non-refundable; or (b) the contract has been terminated and consideration received is non-refundable.</p>
          <p>Otherwise, recognise consideration received as a <strong>liability</strong> until one of those events occurs or the criteria are subsequently met.</p>`
        },
        {
          id: "s1-combination", title: "Combination of contracts", cite: ["para 17"],
          body: `
          <p>Combine two or more contracts entered into at or near the same time with the same customer (or related parties) and account for them as a single contract if <strong>one or more</strong> of:</p>
          <ul>
            <li>They are negotiated as a package with a single commercial objective;</li>
            <li>The consideration in one contract depends on the price or performance of the other;</li>
            <li>The goods or services promised (or some of them) are a single performance obligation under Step 2.</li>
          </ul>`
        },
        {
          id: "s1-modification", title: "Contract modifications", cite: ["para 18", "para 21"], verify: true,
          body: `
          <p>A <strong>contract modification</strong> is a change in scope and/or price approved by both parties. Account for it in one of three ways:</p>
          <div class="tbl-wrap"><table class="data">
            <thead><tr><th>Situation</th><th>Treatment</th><th>Cite</th></tr></thead>
            <tbody>
            <tr><td>Adds <strong>distinct</strong> goods/services <em>and</em> price increases by their <strong>standalone selling price</strong> (SSP, adjusted for contract-specific circumstances)</td><td>Account as a <strong>separate contract</strong></td><td class="mono">para 20</td></tr>
            <tr><td>Remaining goods/services are <strong>distinct</strong> from those already transferred (but not a separate contract)</td><td><strong>Prospective</strong> — terminate old, treat as new contract; allocate remaining consideration to remaining POs</td><td class="mono">para 21(a)</td></tr>
            <tr><td>Remaining goods/services are <strong>not distinct</strong> — part of a single PO partially satisfied</td><td><strong>Cumulative catch-up</strong> — adjust revenue at the modification date</td><td class="mono">para 21(b)</td></tr>
            <tr><td>Combination of the above</td><td>Apply each treatment to the relevant part</td><td class="mono">para 21(c)</td></tr>
            </tbody>
          </table></div>
          <div class="callout tip"><div class="tag">Teaching note</div><p>The prospective (21a) approach uses a <em>blended</em> price: the consideration not yet recognised plus the modification consideration, spread over the remaining distinct goods/services. See <span class="cite ie">Example 5–9</span>.</p></div>`
        }
      ]
    },
    {
      id: "step-2", num: 2, icon: "②",
      title: "Identify the Performance Obligations",
      lead: "At contract inception, assess the promised goods and services and identify as a performance obligation each promise that is distinct — or a distinct series.",
      sections: [
        {
          id: "s2-po", title: "What is a performance obligation?", cite: ["para 22"],
          body: `
          <div class="callout requirement"><div class="tag">Requirement · para 22</div>
          <p>At contract inception, identify as a performance obligation each promise to transfer to the customer either: (a) a good or service (or a bundle) that is <strong>distinct</strong>; or (b) a <strong>series</strong> of distinct goods or services that are substantially the same and have the same pattern of transfer.</p></div>
          <p>Promises can be explicit, implicit (from customary business practice creating a valid expectation), or arise from published policies. Activities that do not transfer a good or service to the customer (e.g., set-up/administrative tasks) are <em>not</em> performance obligations.</p>`
        },
        {
          id: "s2-distinct", title: "The two-part 'distinct' test", cite: ["para 27"], verify: true,
          body: `
          <p>A good or service is <strong>distinct</strong> if <em>both</em>:</p>
          <div class="grid cols-2" style="margin:16px 0">
            <div class="card"><div class="kicker">Criterion 1 · para 27(a)</div><h3>Capable of being distinct</h3><p>The customer can benefit from the good/service on its own or together with resources readily available to them.</p></div>
            <div class="card"><div class="kicker">Criterion 2 · para 27(b)</div><h3>Distinct within the context of the contract</h3><p>The promise is separately identifiable from other promises in the contract.</p></div>
          </div>
          <p>Factors indicating a promise is <strong>not</strong> separately identifiable (para 29):</p>
          <ul>
            <li><strong>Significant integration service</strong> — the entity uses the goods/services as inputs to produce a combined output;</li>
            <li><strong>Significant modification or customisation</strong> — one item significantly modifies/customises another;</li>
            <li><strong>Highly interdependent or interrelated</strong> — each item significantly affects the others.</li>
          </ul>
          <div class="callout tip"><div class="tag">Teaching note</div><p>If a promised good/service is <em>not</em> distinct, combine it with others until a distinct bundle is identified — sometimes the whole contract is a single PO. See <span class="cite ie">Example 10 & 11</span>.</p></div>`
        },
        {
          id: "s2-series", title: "The 'series' guidance", cite: ["para 22(b)", "para 23"],
          body: `
          <p>Treat a series of distinct goods/services as a <strong>single</strong> performance obligation when both: (a) each distinct good/service in the series meets the criteria to be recognised <strong>over time</strong> (Step 5); and (b) the same method would be used to measure progress toward satisfaction.</p>
          <p>Common examples: repetitive services such as cleaning, transaction processing, or a multi-year electricity supply. The series provision drives how variable consideration and modifications are allocated (Step 4).</p>`
        }
      ]
    },
    {
      id: "step-3", num: 3, icon: "③",
      title: "Determine the Transaction Price",
      lead: "The transaction price is the consideration the entity expects to be entitled to, excluding amounts collected for third parties — adjusted for variability, financing, non-cash consideration and amounts payable to the customer.",
      sections: [
        {
          id: "s3-def", title: "Definition", cite: ["para 47"],
          body: `
          <div class="callout requirement"><div class="tag">Requirement · para 47</div>
          <p>The <strong>transaction price</strong> is the amount of consideration to which an entity expects to be entitled in exchange for transferring promised goods or services, <strong>excluding amounts collected on behalf of third parties</strong> (e.g., some sales taxes / GST).</p></div>
          <p>Assume the goods/services will be transferred per the existing contract and that it will not be cancelled, renewed or modified. Consider the effects of all four elements below.</p>`
        },
        {
          id: "s3-variable", title: "Variable consideration & estimation", cite: ["para 50", "para 53"], verify: true,
          body: `
          <p>Consideration can vary due to discounts, rebates, refunds, credits, price concessions, incentives, performance bonuses, penalties or contingencies. Estimate variable consideration using whichever method better predicts the amount:</p>
          <div class="grid cols-2" style="margin:16px 0">
            <div class="card"><div class="kicker">para 53(a)</div><h3>Expected value</h3><p>Sum of probability-weighted amounts. Better for a large number of contracts with similar characteristics.</p></div>
            <div class="card"><div class="kicker">para 53(b)</div><h3>Most likely amount</h3><p>The single most likely outcome. Better where there are only two outcomes (e.g., a bonus is earned or not).</p></div>
          </div>
          <p>Apply the chosen method consistently and update the estimate at each reporting date (para 59).</p>
          <div class="callout"><div class="tag">🇮🇳 India carve-in · para 51AA — penalties</div><p>Ind AS 115 differs from IFRS 15 here: a <strong>penalty is accounted for per the substance of the contract</strong>. If the penalty is inherent in determining the transaction price, it forms part of <em>variable consideration</em>; otherwise it is excluded and the transaction price is treated as <em>fixed</em>. See <a href="#/topic/india-specifics">Ind AS 115 vs IFRS 15</a>.</p></div>`
        },
        {
          id: "s3-constraint", title: "The constraint on variable consideration", cite: ["para 56"], verify: true,
          body: `
          <div class="callout requirement"><div class="tag">Requirement · para 56</div>
          <p>Include variable consideration only to the extent it is <strong>highly probable</strong> that a significant reversal in cumulative revenue will not occur when the uncertainty is subsequently resolved.</p></div>
          <p>Factors that increase the likelihood/magnitude of a reversal (para 57): high susceptibility to factors outside the entity's influence; long time before uncertainty resolves; limited experience; a practice of offering concessions; a broad range of possible outcomes.</p>
          <div class="callout tip"><div class="tag">Sales- & usage-based royalties</div><p>For licences of IP, a specific exception applies — see the <a href="#/topic/licences">Licences</a> topic (para B63): recognise royalty revenue only at the later of the sale/usage occurring, or satisfaction of the related PO.</p></div>`
        },
        {
          id: "s3-financing", title: "Significant financing component", cite: ["para 60", "para 63"], verify: true,
          body: `
          <p>Adjust the promised consideration for the time value of money if the timing of payments provides the customer or the entity with a <strong>significant financing benefit</strong>. Recognise revenue at an amount reflecting the <strong>cash selling price</strong>; present financing effect as interest income/expense.</p>
          <div class="callout tip"><div class="tag">Practical expedient · para 63</div><p>An entity need not adjust for a financing component if, at inception, it expects the period between transfer and payment to be <strong>one year or less</strong>.</p></div>
          <p>No significant financing component exists where (para 62): the customer paid in advance and controls timing; consideration is variable based on future events outside the parties' control; or the difference relates to something other than financing (e.g., performance protection).</p>`
        },
        {
          id: "s3-noncash", title: "Non-cash consideration", cite: ["para 66"],
          body: `
          <p>Measure non-cash consideration (or the promise of it) at <strong>fair value</strong>. If fair value cannot be reasonably estimated, measure indirectly by reference to the standalone selling price of the goods/services promised. Fair-value variability that arises from the <em>form</em> of the consideration is not subject to the variable-consideration constraint in the same way (para 68).</p>`
        },
        {
          id: "s3-payable", title: "Consideration payable to a customer", cite: ["para 70"], verify: true,
          body: `
          <p>Consideration payable to a customer (cash, credit, coupons, vouchers) is a <strong>reduction of the transaction price</strong> — and therefore of revenue — <em>unless</em> the payment is in exchange for a distinct good or service the customer transfers to the entity (then account for it as a purchase, subject to fair-value limits).</p>
          <p>Recognise the reduction at the later of: recognising the related revenue, or the entity promising to pay (which may be implied by customary practice).</p>`
        }
      ]
    },
    {
      id: "step-4", num: 4, icon: "④",
      title: "Allocate the Transaction Price",
      lead: "Allocate the transaction price to each performance obligation in proportion to standalone selling prices — with special rules for discounts and variable consideration.",
      sections: [
        {
          id: "s4-ssp", title: "Standalone selling price basis", cite: ["para 73", "para 76"], verify: true,
          body: `
          <div class="callout requirement"><div class="tag">Requirement · para 76</div>
          <p>Allocate the transaction price to each performance obligation on the basis of the relative <strong>standalone selling price (SSP)</strong> of each distinct good or service.</p></div>
          <p>The SSP is the price at which the entity would sell a promised good/service <em>separately</em> to a customer. The best evidence is an observable price; where not available, estimate it.</p>
          <p>Estimation methods (para 79): <strong>adjusted market assessment</strong>, <strong>expected cost plus a margin</strong>, or a <strong>residual approach</strong> (only if the SSP is highly variable or uncertain — estimate by reference to total transaction price less observable SSPs of other goods/services).</p>`
        },
        {
          id: "s4-discount", title: "Allocating a discount", cite: ["para 81", "para 82"],
          body: `
          <p>A discount (transaction price &lt; sum of SSPs) is generally allocated <strong>proportionately to all</strong> performance obligations. Allocate a discount <strong>entirely to one or more</strong> (but not all) POs only when all of the following are met (para 82):</p>
          <ul>
            <li>The entity regularly sells each distinct good/service (or bundle) on a standalone basis;</li>
            <li>It also regularly sells a bundle of some of them at a discount to the SSPs of those items;</li>
            <li>That bundle discount is substantially the same as the contract's discount and provides observable evidence of the PO(s) to which it belongs.</li>
          </ul>
          <div class="callout tip"><div class="tag">Teaching note</div><p>Allocate any such isolated discount <em>before</em> using a residual approach to estimate an SSP. See <span class="cite ie">Example 33–35</span>.</p></div>`
        },
        {
          id: "s4-variable-alloc", title: "Allocating variable consideration", cite: ["para 84", "para 85"], verify: true,
          body: `
          <p>Allocate variable consideration (and subsequent changes) <strong>entirely to a specific PO</strong> — or to a distinct good/service within a series — when both (para 85):</p>
          <ul>
            <li>The variable terms relate specifically to the entity's efforts to satisfy that PO (or transfer that distinct good/service); and</li>
            <li>Doing so is consistent with the allocation objective (para 73) considering all POs and consideration.</li>
          </ul>
          <p>Changes in the transaction price after inception are allocated on the <strong>same basis as at inception</strong> (para 88); amounts allocated to satisfied POs are recognised as revenue (or a reduction) in the period of change.</p>`
        }
      ]
    },
    {
      id: "step-5", num: 5, icon: "⑤",
      title: "Recognise Revenue",
      lead: "Recognise revenue when (or as) the entity satisfies a performance obligation by transferring control of a promised good or service — either over time or at a point in time.",
      sections: [
        {
          id: "s5-control", title: "Control is the trigger", cite: ["para 31", "para 33"],
          body: `
          <div class="callout requirement"><div class="tag">Requirement · para 31</div>
          <p>Recognise revenue when (or as) the entity satisfies a performance obligation by transferring a promised good or service — i.e., an <strong>asset</strong> — to a customer. An asset is transferred when (or as) the customer obtains <strong>control</strong>.</p></div>
          <p><strong>Control</strong> (para 33) = the ability to direct the use of, and obtain substantially all of the remaining benefits from, the asset — including the ability to prevent others from doing so.</p>`
        },
        {
          id: "s5-overtime", title: "Over-time recognition — the three criteria", cite: ["para 35"], verify: true,
          body: `
          <div class="callout requirement"><div class="tag">Requirement · para 35 — meet ANY one</div>
          <p>An entity transfers control over time (and recognises revenue over time) if <strong>any one</strong> of these is met:</p></div>
          <ol>
            <li><strong>Simultaneous receipt & consumption</strong> — the customer simultaneously receives and consumes the benefits as the entity performs (e.g., recurring cleaning services). Test: another entity would not need to substantially re-perform work completed to date.</li>
            <li><strong>Creates/enhances a customer-controlled asset</strong> — the entity's performance creates or enhances an asset the customer controls as it is created (e.g., building on the customer's land).</li>
            <li><strong>No alternative use + enforceable right to payment</strong> — the asset has no alternative use to the entity, and the entity has an enforceable right to payment for performance completed to date (including a reasonable margin).</li>
          </ol>
          <p>If none is met, the PO is satisfied at a <strong>point in time</strong>.</p>`
        },
        {
          id: "s5-progress", title: "Measuring progress (over time)", cite: ["para 39", "para 41"], verify: true,
          body: `
          <p>For each over-time PO, recognise revenue by measuring progress toward complete satisfaction — using a <strong>single method</strong> applied consistently to similar POs.</p>
          <div class="grid cols-2" style="margin:16px 0">
            <div class="card"><div class="kicker">para B15</div><h3>Output methods</h3><p>Surveys of performance, milestones reached, units produced/delivered, appraisals of results achieved. Directly measure value transferred.</p></div>
            <div class="card"><div class="kicker">para B18</div><h3>Input methods</h3><p>Resources consumed, costs incurred, labour hours, time elapsed. Adjust for inefficiencies / wasted materials not reflecting progress.</p></div>
          </div>
          <div class="callout tip"><div class="tag">Cannot measure progress?</div><p>If progress cannot be reasonably measured but the entity expects to recover its costs, recognise revenue <strong>only to the extent of costs incurred</strong> until progress can be reasonably measured (para 45).</p></div>`
        },
        {
          id: "s5-pointintime", title: "Point-in-time — indicators of control transfer", cite: ["para 38"],
          body: `
          <p>Where a PO is not satisfied over time, it is satisfied at the point control transfers. Indicators (para 38):</p>
          <ul>
            <li>Present <strong>right to payment</strong> for the asset;</li>
            <li>Customer has <strong>legal title</strong>;</li>
            <li><strong>Physical possession</strong> has transferred;</li>
            <li>Customer has the <strong>significant risks and rewards</strong> of ownership;</li>
            <li>Customer has <strong>accepted</strong> the asset.</li>
          </ul>
          <p>No single indicator is determinative — weigh them collectively against the control definition.</p>`
        }
      ]
    }
  ],

  /* ---------------- SPECIAL / APPLICATION TOPICS ---------------- */
  topics: [
    {
      id: "principal-agent", group: "Application guidance", icon: "⇄",
      title: "Principal vs Agent", lead: "When another party is involved, determine whether you control the good/service before transfer (principal) or arrange for another to provide it (agent).",
      sections: [
        { id: "pa-core", title: "The control principle", cite: ["para B34", "para B35"], verify: true, body: `
          <p>When another party is involved in providing goods/services to a customer, determine whether the entity's promise is to <strong>provide the specified goods/services itself (principal)</strong> or to <strong>arrange for another party to provide them (agent)</strong>.</p>
          <div class="callout requirement"><div class="tag">Requirement · para B35</div><p>An entity is a <strong>principal</strong> if it <strong>controls</strong> the specified good or service <em>before</em> it is transferred to the customer. Recognise revenue <strong>gross</strong>.</p></div>
          <div class="callout principle"><div class="tag">Agent · para B36</div><p>An entity is an <strong>agent</strong> if its performance obligation is to arrange for provision by another party. Recognise revenue <strong>net</strong> — i.e., the fee or commission retained.</p></div>` },
        { id: "pa-indicators", title: "Indicators the entity is a principal", cite: ["para B37"], body: `
          <ul>
            <li>The entity is <strong>primarily responsible</strong> for fulfilling the promise (acceptability of the good/service);</li>
            <li>The entity has <strong>inventory risk</strong> before or after transfer (e.g., on returns);</li>
            <li>The entity has <strong>discretion in establishing prices</strong>.</li>
          </ul>
          <p>These indicators <em>support</em> the control assessment; they are not a separate or overriding test. See <a href="#/tree/principal-agent">the decision tree</a> and <span class="cite ie">Example 45–48A</span>.</p>` }
      ]
    },
    {
      id: "licences", group: "Application guidance", icon: "©",
      title: "Licences of Intellectual Property", lead: "Right-to-access vs right-to-use, and the sales-/usage-based royalty exception.",
      sections: [
        { id: "lic-nature", title: "Right to access vs right to use", cite: ["para B58", "para B61"], verify: true, body: `
          <p>A licence establishes a customer's rights to an entity's IP. First determine whether the licence is <strong>distinct</strong> from other promises. If distinct, classify the nature of the promise:</p>
          <div class="grid cols-2" style="margin:16px 0">
            <div class="card"><div class="kicker">para B58 · over time</div><h3>Right to ACCESS</h3><p>IP as it exists <em>throughout</em> the licence period. Applies when the entity's activities significantly affect the IP, the customer is exposed to those effects, and they don't transfer a separate good/service. Recognise <strong>over time</strong>.</p></div>
            <div class="card"><div class="kicker">para B61 · point in time</div><h3>Right to USE</h3><p>IP as it exists at the <em>point in time</em> the licence is granted. Recognise <strong>at a point in time</strong>.</p></div>
          </div>` },
        { id: "lic-royalty", title: "Sales- and usage-based royalties", cite: ["para B63"], verify: true, body: `
          <div class="callout requirement"><div class="tag">Requirement · para B63 — royalty exception</div><p>For a royalty promised in exchange for a <strong>licence of IP</strong>, recognise revenue only at the <strong>later</strong> of: (a) the subsequent sale or usage occurs; or (b) the performance obligation to which the royalty relates has been satisfied.</p></div>
          <p>This exception overrides the general variable-consideration/constraint guidance and applies when the royalty relates <em>predominantly</em> to a licence of IP. See <span class="cite ie">Example 57–61</span>.</p>` }
      ]
    },
    {
      id: "warranties", group: "Application guidance", icon: "🛡",
      title: "Warranties", lead: "Assurance-type warranties (a cost accrual) versus service-type warranties (a separate performance obligation).",
      sections: [
        { id: "war-types", title: "Assurance vs service warranties", cite: ["para B28", "para B30"], verify: true, body: `
          <div class="grid cols-2" style="margin:16px 0">
            <div class="card"><div class="kicker">para B28 · not a PO</div><h3>Assurance-type</h3><p>Assures the product complies with agreed specifications. <strong>Not</strong> a performance obligation — account for under Ind AS 37 as a warranty provision.</p></div>
            <div class="card"><div class="kicker">para B29 · separate PO</div><h3>Service-type</h3><p>Provides a service <em>in addition</em> to assurance. It is a <strong>distinct performance obligation</strong> — allocate part of the transaction price to it and recognise over the service period.</p></div>
          </div>
          <p>Factors indicating a service-type warranty (para B31): whether the warranty is required by law (→ assurance), the length of the coverage period, and the nature of tasks promised. If a customer can purchase the warranty separately, it is a distinct service. See <a href="#/tree/warranty">the decision tree</a> and <span class="cite ie">Example 44</span>.</p>` }
      ]
    },
    {
      id: "options", group: "Application guidance", icon: "🎟",
      title: "Customer Options & Material Rights", lead: "Options for additional goods/services give rise to a performance obligation only if they grant a material right.",
      sections: [
        { id: "opt-material", title: "Material rights", cite: ["para B40", "para B42"], verify: true, body: `
          <p>An option to acquire additional goods/services (discounts, loyalty points, renewal options) gives rise to a performance obligation <strong>only if</strong> it provides a <strong>material right</strong> the customer would not receive without entering into the contract (e.g., a discount incremental to the range normally given to that class of customer).</p>
          <p>Allocate part of the transaction price to the material right and recognise revenue when the future goods/services transfer or the option expires. A practical alternative (para B43) estimates the standalone selling price of the option by reference to the expected value including the likelihood of exercise. See <span class="cite ie">Example 49–52</span>.</p>` }
      ]
    },
    {
      id: "breakage", group: "Application guidance", icon: "⏳",
      title: "Customers' Unexercised Rights (Breakage)", lead: "Prepaid amounts customers may never redeem — gift cards, loyalty points.",
      sections: [
        { id: "brk-core", title: "Recognising breakage", cite: ["para B44", "para B46"], verify: true, body: `
          <p>Upon receipt of a prepayment, recognise a <strong>contract liability</strong>. Recognise revenue as the goods/services transfer. For amounts not expected to be redeemed (<strong>breakage</strong>):</p>
          <ul>
            <li>If the entity expects to be entitled to breakage, recognise it <strong>in proportion to the pattern of rights exercised</strong> by the customer (para B46);</li>
            <li>Otherwise, recognise breakage when the likelihood of exercise becomes <strong>remote</strong>.</li>
          </ul>
          <p>If the entity is required to remit unclaimed amounts (e.g., to government under unclaimed-property laws), recognise a liability, not revenue. See <span class="cite ie">Example 52</span>.</p>` }
      ]
    },
    {
      id: "upfront-fees", group: "Application guidance", icon: "⇥",
      title: "Non-refundable Upfront Fees", lead: "Activation, joining, set-up and initiation fees.",
      sections: [
        { id: "uf-core", title: "Assessing upfront fees", cite: ["para B48", "para B51"], body: `
          <p>Assess whether a non-refundable upfront fee relates to the transfer of a promised good/service. Often the fee is an <strong>advance payment for future goods/services</strong> and is recognised as those future goods/services are provided — potentially over the expected period of the customer relationship (including anticipated renewals) if a material right exists.</p>
          <p>If the upfront activity does not transfer a good/service to the customer, it is not a performance obligation — the fee relates to future performance. See <span class="cite ie">Example 53</span>.</p>` }
      ]
    },
    {
      id: "bill-hold", group: "Application guidance", icon: "📦",
      title: "Bill-and-Hold Arrangements", lead: "Customer is billed but the entity retains physical possession.",
      sections: [
        { id: "bh-core", title: "When control transfers", cite: ["para B79", "para B81"], verify: true, body: `
          <p>For a customer to have obtained control in a bill-and-hold arrangement, <strong>all</strong> must be met (para B81):</p>
          <ul>
            <li>The reason for the arrangement is <strong>substantive</strong> (e.g., the customer requested it);</li>
            <li>The product is <strong>separately identified</strong> as belonging to the customer;</li>
            <li>The product is <strong>ready for physical transfer</strong>; and</li>
            <li>The entity <strong>cannot use</strong> the product or direct it to another customer.</li>
          </ul>
          <p>Also consider whether custodial services are a separate performance obligation. See <span class="cite ie">Example 63</span>.</p>` }
      ]
    },
    {
      id: "consignment", group: "Application guidance", icon: "🏬",
      title: "Consignment Arrangements", lead: "Goods delivered to a dealer/distributor who has not obtained control.",
      sections: [
        { id: "cons-core", title: "Indicators of a consignment", cite: ["para B77", "para B78"], body: `
          <p>Products delivered to another party (dealer/distributor) may be held on <strong>consignment</strong> if that party has not obtained control. Do not recognise revenue on delivery. Indicators (para B78):</p>
          <ul>
            <li>The entity <strong>controls</strong> the product until a specified event (sale to end-customer, or a period expires);</li>
            <li>The entity can <strong>require return</strong> or transfer to a third party;</li>
            <li>The dealer has <strong>no unconditional obligation</strong> to pay (though it may pay a deposit).</li>
          </ul>` }
      ]
    },
    {
      id: "repurchase", group: "Application guidance", icon: "↩",
      title: "Repurchase Agreements", lead: "Forwards, calls, and put options — the accounting turns on which party holds the right.",
      sections: [
        { id: "rp-core", title: "Three forms", cite: ["para B64", "para B66", "para B70"], verify: true, body: `
          <div class="tbl-wrap"><table class="data"><thead><tr><th>Form</th><th>Who holds right</th><th>Treatment</th></tr></thead>
          <tbody>
          <tr><td>Forward / Call option</td><td>Entity's obligation/right to repurchase</td><td>If repurchase price &lt; original → <strong>lease</strong> (Ind AS 116); if ≥ original → <strong>financing</strong> arrangement (para B66)</td></tr>
          <tr><td>Put option — customer can require repurchase</td><td>Customer's right</td><td>Compare repurchase price to original and to expected market value; classify as <strong>lease</strong>, <strong>financing</strong>, or <strong>sale with right of return</strong> (para B70–B76)</td></tr>
          </tbody></table></div>
          <p>Under a financing arrangement, the entity continues to recognise the asset and recognises a financial liability; the difference between consideration and repurchase price is interest (and holding costs). See <span class="cite ie">Example 62</span>.</p>` }
      ]
    },
    {
      id: "contract-costs", group: "Presentation & costs", icon: "💠",
      title: "Contract Costs", lead: "Incremental costs of obtaining a contract, and costs to fulfil — when to capitalise and how to amortise.",
      sections: [
        { id: "cc-obtain", title: "Incremental costs of obtaining a contract", cite: ["para 91", "para 94"], verify: true, body: `
          <p>Recognise as an <strong>asset</strong> the incremental costs of obtaining a contract (costs that would not have been incurred had the contract not been obtained, e.g., sales commissions) if the entity expects to recover them.</p>
          <div class="callout tip"><div class="tag">Practical expedient · para 94</div><p>Expense obtaining costs when incurred if the amortisation period would be <strong>one year or less</strong>.</p></div>
          <p>Costs incurred regardless of whether the contract is obtained are expensed unless explicitly chargeable to the customer.</p>` },
        { id: "cc-fulfil", title: "Costs to fulfil a contract", cite: ["para 95"], body: `
          <p>If fulfilment costs are not within another standard (e.g., Ind AS 2, 16, 38), capitalise them as an asset only if <strong>all</strong>: (a) they relate directly to a contract; (b) they generate or enhance resources used to satisfy POs in the future; and (c) they are expected to be recovered.</p>
          <p>Examples: direct labour, direct materials, allocations, costs explicitly chargeable, other costs incurred only because of the contract. General & administrative costs, wasted materials, and costs relating to satisfied (or partially satisfied) POs are expensed.</p>` },
        { id: "cc-amort", title: "Amortisation & impairment", cite: ["para 99", "para 101"], body: `
          <p>Amortise the capitalised asset on a <strong>systematic basis consistent with the transfer</strong> of the related goods/services. Update for significant changes in expected timing (para 100). Recognise an <strong>impairment</strong> loss to the extent the carrying amount exceeds remaining consideration expected less directly-related costs not yet recognised (para 101).</p>` }
      ]
    },
    {
      id: "presentation", group: "Presentation & costs", icon: "▤",
      title: "Presentation", lead: "Contract asset, contract liability and receivable — the balance-sheet mechanics of a contract.",
      sections: [
        { id: "pr-core", title: "Contract asset, liability & receivable", cite: ["para 105", "para 107", "para 108"], verify: true, body: `
          <p>When either party has performed, present the contract in the balance sheet as a <strong>contract asset</strong> or <strong>contract liability</strong>. Present any unconditional right to consideration separately as a <strong>receivable</strong>.</p>
          <div class="grid cols-3" style="margin:16px 0">
            <div class="card"><div class="kicker">para 107</div><h3>Contract liability</h3><p>Obligation to transfer goods/services for which consideration has been received (or is due). "Deferred revenue".</p></div>
            <div class="card"><div class="kicker">para 107</div><h3>Contract asset</h3><p>Right to consideration in exchange for goods/services already transferred, when that right is <em>conditional</em> on something other than the passage of time.</p></div>
            <div class="card"><div class="kicker">para 108</div><h3>Receivable</h3><p>An <em>unconditional</em> right to consideration (only the passage of time is required before payment is due). Subject to Ind AS 109.</p></div>
          </div>
          <div class="callout"><div class="tag">🇮🇳 India carve-in · para 109AA</div><p>Ind AS 115 (unlike IFRS 15) requires an entity to <strong>present separately the amount of excise duty included in revenue</strong> recognised in the statement of profit and loss.</p></div>` }
      ]
    },
    {
      id: "disclosure", group: "Presentation & costs", icon: "🗂",
      title: "Disclosure Requirements", lead: "The objective and the specific disclosures on contracts, judgements and assets.",
      sections: [
        { id: "dis-core", title: "Disclosure objective & categories", cite: ["para 110", "para 113"], body: `
          <div class="callout principle"><div class="tag">Objective · para 110</div><p>Disclose sufficient information to enable users to understand the <strong>nature, amount, timing and uncertainty</strong> of revenue and cash flows arising from contracts with customers.</p></div>
          <p>The disclosures span three areas — <strong>contracts with customers</strong> (disaggregation of revenue, contract balances, performance obligations), <strong>significant judgements</strong> (timing of satisfaction; determining and allocating the transaction price), and <strong>assets recognised from costs</strong> to obtain/fulfil a contract.</p>
          <p>A practical, tickable version lives in the <a href="#/disclosure">Disclosure Checklist</a>.</p>
          <div class="callout"><div class="tag">🇮🇳 India carve-in · para 126AA</div><p>Ind AS 115 (unlike IFRS 15) requires a <strong>reconciliation of the amount of revenue recognised in the statement of profit and loss with the contracted price</strong>, showing separately the nature and amount of each adjustment made to the contract price.</p></div>` }
      ]
    },
    {
      id: "transition", group: "Adoption & India specifics", icon: "⏻",
      title: "Effective Date & Transition", lead: "When Ind AS 115 came in, and the two transition routes — full retrospective and modified retrospective — with their practical expedients.",
      sections: [
        { id: "tr-date", title: "Effective date", cite: ["para C1"], verify: true, body: `
          <p>Ind AS 115 is effective for annual reporting periods beginning on or after <strong>1 April 2018</strong> (it superseded the earlier Ind AS 18 <em>Revenue</em> and Ind AS 11 <em>Construction Contracts</em> guidance for Ind AS preparers). Apply it to contracts with customers from that date using one of the two transition methods below.</p>` },
        { id: "tr-methods", title: "The two transition methods", cite: ["para C3"], verify: true, body: `
          <div class="grid cols-2" style="margin:16px 0">
            <div class="card"><div class="kicker">para C3(a) · full retrospective</div><h3>Retrospective to each period</h3><p>Apply to each prior period presented per Ind AS 8, subject to the practical expedients in para C5. Restate comparatives.</p></div>
            <div class="card"><div class="kicker">para C3(b) · modified retrospective</div><h3>Cumulative-effect on the date of initial application</h3><p>Recognise the cumulative effect as an adjustment to opening retained earnings on the date of initial application; comparatives are not restated. Apply either to all contracts, or only to contracts not completed at that date.</p></div>
          </div>` },
        { id: "tr-expedients", title: "Transition practical expedients", cite: ["para C5", "para C7"], verify: true, body: `
          <ul>
            <li><strong>Completed contracts</strong> — need not restate contracts that begin and end within the same annual period, or that are completed at the beginning of the earliest period presented (para C5(a)).</li>
            <li><strong>Variable consideration</strong> — for completed contracts with variable consideration, may use the transaction price at the date the contract was completed rather than estimating (para C5(b)).</li>
            <li><strong>Contract modifications</strong> — may reflect the aggregate effect of all modifications before the beginning of the earliest period presented (para C5(c)).</li>
            <li><strong>Disclosure of remaining performance obligations</strong> — need not disclose for periods before the date of initial application (para C5(d)).</li>
          </ul>
          <div class="callout tip"><div class="tag">Disclose the choice</div><p>Whichever method is used, disclose it and, for the modified approach, the amount by which each financial-statement line item is affected in the year of adoption. See <span class="cite ie">Example (Q60–61 of the ICAI Educational Material)</span>.</p></div>` }
      ]
    },
    {
      id: "india-specifics", group: "Adoption & India specifics", icon: "🇮🇳",
      title: "Ind AS 115 vs IFRS 15 & old AS", lead: "How Ind AS 115 differs from IFRS 15 (four India carve-in paragraphs) and from the superseded AS 9 / AS 7.",
      sections: [
        { id: "ind-ifrs", title: "Carve-ins from IFRS 15", cite: ["Appendix I"], verify: true, body: `
          <p>Ind AS 115 is substantially the same as IFRS 15, but the MCA notified <strong>four India-specific carve-ins</strong> (so it is <em>not</em> a word-for-word copy):</p>
          <div class="tbl-wrap"><table class="data"><thead><tr><th>Para</th><th>India carve-in</th></tr></thead><tbody>
            <tr><td class="mono">51AA</td><td><strong>Penalties.</strong> Account for penalties per the <em>substance</em> of the contract. If the penalty is inherent in determining the transaction price, it forms part of variable consideration; otherwise it is excluded and the transaction price is treated as fixed. (IFRS 15 treats penalties as variable consideration.)</td></tr>
            <tr><td class="mono">109AA</td><td><strong>Excise duty.</strong> Present separately the amount of excise duty included in revenue in the statement of profit and loss.</td></tr>
            <tr><td class="mono">126AA</td><td><strong>Reconciliation.</strong> Reconcile revenue recognised in the P&L with the contracted price, showing each adjustment (nature and amount) separately.</td></tr>
            <tr><td class="mono">B20AA</td><td><strong>Right of return.</strong> Application guidance on the accounting where control of a product transfers to a customer together with an unconditional right of return.</td></tr>
          </tbody></table></div>` },
        { id: "ind-as9", title: "vs the superseded AS 9 / AS 7", cite: ["Appendix II"], body: `
          <ul>
            <li><strong>An overarching principle.</strong> Ind AS 115 gives a single core principle (transfer of control for the consideration expected); AS 9 / AS 7 had no such fall-back principle.</li>
            <li><strong>Multiple-element contracts.</strong> Ind AS 115 gives comprehensive guidance on identifying and measuring multiple performance obligations; AS 9 / AS 7 did not.</li>
            <li><strong>Recognition trigger.</strong> AS 9 recognised on transfer of <em>significant risks and rewards</em>; AS 7 by stage of completion. Ind AS 115 recognises on transfer of <strong>control</strong>.</li>
            <li><strong>Measurement.</strong> Ind AS 115 measures at the <strong>transaction price</strong> (excluding amounts collected for third parties); it excludes interest and dividends (covered by Ind AS 109).</li>
            <li><strong>Contract costs &amp; disclosures.</strong> Ind AS 115 adds guidance on capitalising costs to obtain/fulfil a contract, on service concession arrangements, and far more detailed disclosures.</li>
          </ul>` }
      ]
    }
  ]
};
