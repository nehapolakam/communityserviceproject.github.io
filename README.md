<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Community Service Impact Project</title>

    <link rel="stylesheet" href="css/style.css">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">

    <script src="https://kit.fontawesome.com/a076d05399.js" crossorigin="anonymous"></script>
</head>
<body>

<header>
    <nav class="navbar">
        <div class="logo">
            HealthGuide USA
        </div>

        <ul class="nav-links">
            <li><a href="#care">Care Options</a></li>
            <li><a href="#billing">Medical Bills</a></li>
            <li><a href="#insurance">Insurance</a></li>
            <li><a href="#costs">Costs</a></li>
            <li><a href="#rights">Rights</a></li>
            <li><a href="#resources">Resources</a></li>
        </ul>

        <button id="menuBtn" class="menu-btn">
            ☰
        </button>
    </nav>
</header>

<section class="hero">
    <div class="hero-content">
        <h1>Understanding the U.S. Healthcare System</h1>

        <p>
            A community guide to healthcare, insurance,
            medical bills, and patient rights.
        </p>

        <div class="hero-buttons">
            <a href="#care" class="btn-primary">
                Start Learning
            </a>

            <a href="#resources" class="btn-secondary">
                Find Resources
            </a>
        </div>
    </div>
</section>

<section class="stats-section">
    <div class="stat-card">
        <h2>24/7</h2>
        <p>Emergency Room Availability</p>
    </div>

    <div class="stat-card">
        <h2>$40-$300</h2>
        <p>Typical Primary Care Cost</p>
    </div>

    <div class="stat-card">
        <h2>$1,500+</h2>
        <p>Average ER Cost Without Insurance</p>
    </div>

    <div class="stat-card">
        <h2>Millions</h2>
        <p>Use Medicaid & CHIP Programs</p>
    </div>
</section>

<section id="care" class="section">
    <h2 class="section-title">
        Where Should I Go For Care?
    </h2>

    <div class="card-grid">

        <div class="info-card clickable-card"
     data-title="Primary Care"
     data-content="Detailed information coming soon.">

    <h3>Primary Care</h3>

    <p>
        Routine checkups, preventive care,
        chronic disease management,
        and general health concerns.
    </p>

    </div>

        <div class="info-card">
            <h3>Urgent Care</h3>
            <p>
                Minor injuries, infections,
                fevers, burns, cuts,
                and same-day treatment.
            </p>
        </div>

        <div class="info-card">
            <h3>Emergency Room</h3>
            <p>
                Stroke, chest pain,
                severe bleeding,
                trauma, and life-threatening emergencies.
            </p>
        </div>

        <div class="info-card">
            <h3>Clinic</h3>
            <p>
                Physicals, vaccinations,
                flu symptoms,
                and common illnesses.
            </p>
        </div>

        <div class="info-card">
            <h3>Hospital</h3>
            <p>
                Advanced diagnostics,
                surgeries,
                inpatient care,
                and emergency services.
            </p>
        </div>

    </div>
</section>

<section class="section decision-tool">
    <h2 class="section-title">
        Healthcare Decision Helper
    </h2>

    <div class="decision-box">

        <h3>
            Is your condition life threatening?
        </h3>

        <div class="decision-buttons">
            <button id="yesBtn">Yes</button>
            <button id="noBtn">No</button>
        </div>

        <div id="decisionResult"></div>

    </div>
</section>

<section id="billing" class="section alt-section">

    <h2 class="section-title">
        Why Are Medical Bills So High?
    </h2>

    <div class="bill-grid">

        <div class="bill-item">
            Provider Fees
        </div>

        <div class="bill-item">
            Facility Charges
        </div>

        <div class="bill-item">
            Lab Tests
        </div>

        <div class="bill-item">
            Imaging Services
        </div>

        <div class="bill-item">
            Medications
        </div>

        <div class="bill-item">
            Insurance Adjustments
        </div>

    </div>

    <div class="tip-box">
        Always request an itemized bill and compare it with your Explanation of Benefits (EOB).
    </div>

</section>

<section class="section">

    <h2 class="section-title">
        EOB vs Medical Bill
    </h2>

    <div class="comparison-container">

        <div class="comparison-card">
            <h3>Explanation of Benefits (EOB)</h3>

            <ul>
                <li>Sent by insurance company</li>
                <li>Explains coverage</li>
                <li>Shows patient responsibility</li>
                <li>Not a bill</li>
            </ul>
        </div>

        <div class="comparison-card">
            <h3>Medical Bill</h3>

            <ul>
                <li>Sent by provider</li>
                <li>Requests payment</li>
                <li>Includes amount due</li>
                <li>Requires action</li>
            </ul>
        </div>

    </div>

</section>

<section id="insurance" class="section">

    <h2 class="section-title">
        Understanding Insurance
    </h2>

    <div class="insurance-grid">

        <div class="insurance-card">
            <h3>Premium</h3>
            <p>Monthly amount paid for coverage.</p>
        </div>

        <div class="insurance-card">
            <h3>Deductible</h3>
            <p>Amount paid before insurance starts helping.</p>
        </div>

        <div class="insurance-card">
            <h3>Copay</h3>
            <p>Fixed amount paid during visits.</p>
        </div>

        <div class="insurance-card">
            <h3>Coinsurance</h3>
            <p>Percentage of healthcare costs you pay.</p>
        </div>

        <div class="insurance-card">
            <h3>Claim</h3>
            <p>Request submitted to insurance.</p>
        </div>

        <div class="insurance-card">
            <h3>Out-of-Pocket Maximum</h3>
            <p>Most you'll pay for covered services in a year.</p>
        </div>

    </div>

</section>

<section class="section alt-section">

    <h2 class="section-title">
        What If I Can't Afford Insurance?
    </h2>

    <div class="card-grid">

        <div class="info-card">
            <h3>Medicaid</h3>
            <p>Coverage for eligible low-income individuals and families.</p>
        </div>

        <div class="info-card">
            <h3>CHIP</h3>
            <p>Healthcare coverage for children in qualifying households.</p>
        </div>

        <div class="info-card">
            <h3>Government Subsidies</h3>
            <p>Financial assistance to lower insurance costs.</p>
        </div>

        <div class="info-card">
            <h3>Community Health Centers</h3>
            <p>Affordable care regardless of ability to pay.</p>
        </div>

    </div>

</section>

<section class="section">

    <h2 class="section-title">
        What If I Can't Afford Care?
    </h2>

    <div class="timeline">

        <div class="timeline-item">
            Charity Care Programs
        </div>

        <div class="timeline-item">
            Sliding Scale Clinics
        </div>

        <div class="timeline-item">
            Payment Plans
        </div>

        <div class="timeline-item">
            Financial Assistance Applications
        </div>

    </div>

</section>

<section id="costs" class="section alt-section">

    <h2 class="section-title">
        Understanding Common Costs
    </h2>

    <table class="cost-table">

        <thead>
            <tr>
                <th>Service</th>
                <th>With Insurance</th>
                <th>Without Insurance</th>
            </tr>
        </thead>

        <tbody>

            <tr>
                <td>Primary Care Visit</td>
                <td>Low</td>
                <td>$40-$300</td>
            </tr>

            <tr>
                <td>Urgent Care</td>
                <td>Moderate</td>
                <td>$80-$280</td>
            </tr>

            <tr>
                <td>ER Visit</td>
                <td>High</td>
                <td>$1,500-$3,000+</td>
            </tr>

            <tr>
                <td>Hospital Stay</td>
                <td>Varies</td>
                <td>$1,000+</td>
            </tr>

        </tbody>

    </table>

</section>

<section class="section">

    <h2 class="section-title">
        Frequently Asked Questions
    </h2>

    <div class="faq-container">

        <div class="faq-item">
            <button class="faq-question">
                What should I do if I cannot afford my bill?
            </button>

            <div class="faq-answer">
                Apply for charity care, request a payment plan,
                or ask about financial assistance programs.
            </div>
        </div>

        <div class="faq-item">
            <button class="faq-question">
                What is an itemized bill?
            </button>

            <div class="faq-answer">
                A detailed list of all charges associated
                with your medical visit.
            </div>
        </div>

        <div class="faq-item">
            <button class="faq-question">
                What is the difference between in-network and out-of-network?
            </button>

            <div class="faq-answer">
                In-network providers have agreements with
                insurance companies and usually cost less.
            </div>
        </div>

    </div>

</section>

<section id="rights" class="section alt-section">

    <h2 class="section-title">
        Patient Rights & Protections
    </h2>

    <div class="card-grid">

        <div class="info-card">
            <h3>Right to an Itemized Bill</h3>
        </div>

        <div class="info-card">
            <h3>Surprise Billing Protections</h3>
        </div>

        <div class="info-card">
            <h3>Financial Assistance Information</h3>
        </div>

        <div class="info-card">
            <h3>Language Access Services</h3>
        </div>

    </div>

</section>

<section class="section">

    <h2 class="section-title">
        Healthcare Glossary
    </h2>

    <input
        type="text"
        id="glossarySearch"
        placeholder="Search healthcare terms..."
    >

    <div id="glossaryContainer">

        <div class="glossary-term">
            <strong>Claim:</strong>
            Request submitted to insurance for payment.
        </div>

        <div class="glossary-term">
            <strong>Copay:</strong>
            Fixed amount paid during a healthcare visit.
        </div>

        <div class="glossary-term">
            <strong>Deductible:</strong>
            Amount paid before insurance begins coverage.
        </div>

        <div class="glossary-term">
            <strong>Premium:</strong>
            Regular payment for insurance coverage.
        </div>

    </div>

</section>

<section id="resources" class="section alt-section">

    <h2 class="section-title">
        Local Healthcare Resource Guide
    </h2>

    <div class="resource-grid">

        <div class="resource-card">
            Low-Cost Clinics
        </div>

        <div class="resource-card">
            Emergency Rooms
        </div>

        <div class="resource-card">
            Urgent Care Centers
        </div>

        <div class="resource-card">
            Discount Pharmacies
        </div>

        <div class="resource-card">
            Mental Health Resources
        </div>

    </div>

</section>

<section class="section">

    <h2 class="section-title">
        Student & Youth Healthcare Tips
    </h2>

    <div class="card-grid">

        <div class="info-card">
            School Health Centers
        </div>

        <div class="info-card">
            Mental Health Resources
        </div>

        <div class="info-card">
            Prescription Assistance Programs
        </div>

        <div class="info-card">
            Insurance Through Parents
        </div>

    </div>

</section>
<!-- ===== PASTE ABOVE <section class="feedback-section"> (before or after the other new blocks) ===== -->

<section id="learn" class="section">
    <h2 class="section-title">Medical Bills &amp; Insurance Explained</h2>
    <div class="faq-container">

        <div class="faq-item"><button class="faq-question">What makes up a medical bill?</button>
        <div class="faq-answer">A U.S. medical bill is typically made up of itemized charges for services, medications, tests, and supplies. Insurance companies often negotiate lower rates with providers, and what they pay is subtracted from the total. The remaining balance, including deductibles, copays, and coinsurance, becomes the patient's responsibility.
        <br><br><strong>Common charges:</strong> facility fees, provider fees, laboratory tests, imaging (X-rays, MRIs, CT scans), medications and supplies, emergency room services, surgical or procedure costs.
        <br><br>Ask for an itemized bill rather than a summary bill so you can review each charge. <strong>Common errors:</strong> double charges for the same service, cancelled medications or procedures still billed, and incorrect quantities or dates of service.</div></div>

        <div class="faq-item"><button class="faq-question">Why are my medical bills so high?</button>
        <div class="faq-answer">The U.S. spends more on healthcare per person than any other high-income country, yet many Americans struggle to afford care. Hospitals, doctors, and drug companies often charge higher prices than in other countries, and expensive technologies and treatments add to spending.
        <br><br>The system is also complex, requiring large administrative staffs for billing, claims, and regulations, which adds billions in costs each year. Prescription drug prices are especially high because manufacturers face fewer pricing restrictions than in many nations. Chronic conditions such as diabetes, heart disease, and mental health disorders need ongoing treatment and account for a large share of spending.
        <br><br>Rising premiums, deductibles, and copays mean even insured people can struggle, leading to delayed treatment, medical debt, and hardship. Experts suggest price transparency, less administrative complexity, more competition among providers, and more investment in preventive care could lower costs while improving access.</div></div>

        <div class="faq-item"><button class="faq-question">How does insurance work?</button>
        <div class="faq-answer">Insurance is a risk management precaution: a contract (policy) in which you pay a fee, called a premium, and the company promises to pay for specific, unexpected losses.
        <br><br><strong>Basic steps:</strong> (1) Pay a premium, monthly or annually. (2) Receive a policy, the legal document stating which losses are covered (auto, home, health, and more). (3) Something goes wrong, such as an accident, illness, or fire. (4) File a claim to ask the company to pay for the loss as outlined in your policy.
        <br><br>Depending on whether the event is in your contract, the company will cover the cost, though some insurance covers only a percentage. This depends on your provider, contract, and the event.</div></div>

        <div class="faq-item"><button class="faq-question">More insurance terms</button>
        <div class="faq-answer"><strong>Deductible:</strong> money you pay out of pocket before insurance starts paying a claim.
        <br><strong>Copay:</strong> a fixed dollar amount paid at the time of service (e.g., $30 for a doctor visit), if your plan has one.
        <br><strong>Coinsurance:</strong> a percentage of the allowed cost (e.g., you pay 20%, your insurer pays 80%), billed after the claim is processed and typically paid after the deductible is met.
        <br><strong>Coverage limit:</strong> the most an insurer will pay for a loss. <em>Per-occurrence/claim</em> is the maximum for one incident; <em>aggregate</em> is the maximum for all claims in the policy period (usually one year).
        <br><strong>Claim:</strong> the formal request to your insurer for payment after a loss.
        <br><strong>Out-of-pocket maximum:</strong> the most you pay for covered services in a plan year. It does not include monthly premiums, services not covered by the plan, out-of-network services, or costs above the allowed amount that a provider may charge.
        <br><strong>In-network providers:</strong> meet certain credentials and accept a discounted rate under your plan. <strong>Out-of-network providers:</strong> have no connection to your plan, often costing more.
        <br><strong>Medicaid:</strong> federal and state program covering eligible low-income adults, children, pregnant women, the elderly, and people with disabilities.
        <br><strong>CHIP:</strong> federal and state program for those with incomes too high for Medicaid but too low to afford private or group plans.
        <br><strong>Employer-sponsored insurance:</strong> coverage provided by an employer. <strong>Small-group:</strong> plans bought by small businesses (50 or fewer employees in most states). <strong>Large-group:</strong> plans bought by larger businesses (more than 50). <strong>Self-insurance:</strong> the employer pays employees' medical claims from its own money rather than buying coverage from an insurer.</div></div>

        <div class="faq-item"><button class="faq-question">What are common billing surprises?</button>
        <div class="faq-answer">&bull; Emergency treatment at an out-of-network facility where providers charge the difference between their full fee and what insurance paid.
        <br>&bull; Treatments or tests you assumed were approved get rejected afterward, leaving you responsible for the cost.
        <br>&bull; Being placed on "observation" status instead of being formally admitted, which changes how outpatient services and medications are billed and can cost much more out of pocket.
        <br>&bull; Double charges.
        <br>&bull; An in-network hospital uses an assisting specialist (such as an anesthesiologist, radiologist, or pathologist) who is out-of-network and bills you separately.</div></div>
    </div>

    <h3 class="section-title" style="font-size:1.6rem;margin-top:3rem">EOB vs. Medical Bill</h3>
    <div style="max-width:1000px;margin:auto;overflow-x:auto">
    <table class="cost-table directory-table">
        <thead><tr><th></th><th>Explanation of Benefits (EOB)</th><th>Medical Bill</th></tr></thead>
        <tbody>
            <tr><td>What it is</td><td>A statement from your insurer saying a claim was filed and detailing the costs of your visit. It is not a bill.</td><td>A request for payment for services you received.</td></tr>
            <tr><td>Who sends it</td><td>Health insurance company</td><td>Clinic, hospital, or healthcare provider</td></tr>
            <tr><td>Purpose</td><td>Outlines which services were billed, how much insurance covers, and what you must cover yourself</td><td>Requests payment</td></tr>
            <tr><td>Includes</td><td>Provider charges, insurance paid, patient responsibility, allowed amount (the rate agreed between insurer and doctor)</td><td>Amount currently due, account number, payment instructions</td></tr>
            <tr><td>Your action</td><td>Review for accuracy and compare with your medical records</td><td>Compare the total responsibility on your EOB with the amount on the bill</td></tr>
        </tbody>
    </table>
    </div>
</section>

<section id="afford" class="section alt-section">
    <h2 class="section-title">If You Can't Afford Insurance or Care</h2>
    <div class="faq-container">

        <div class="faq-item"><button class="faq-question">What should I do if I can't afford insurance?</button>
        <div class="faq-answer"><strong>Apply for government subsidies.</strong> Subsidies are financial benefits such as cash payments, tax breaks, or price reductions that keep required services affordable.
        <br><br><strong>Check government programs.</strong> Medicaid and CHIP offer free or low-cost coverage for eligible low-income individuals and families; requirements vary by state at <a href="https://www.medicaid.gov/">Medicaid.gov</a>. The Affordable Care Act Marketplace is not a government program but a regulated platform offering cost-effective insurance. Around 80% of enrollees qualify for premium subsidies that can lower costs significantly.
        <br><br><strong>Sliding-scale or free care.</strong> Community health centers (Federally Qualified Health Centers, or FQHCs) provide mental, dental, and primary care for those unable to pay. Free and charitable clinics, often staffed by volunteer clinicians, offer non-emergency care at no cost to underserved communities. Find one at <a href="https://findahealthcenter.hrsa.gov/">findahealthcenter.hrsa.gov</a>.
        <br><br><strong>Direct financial assistance.</strong> Non-profit hospitals are required by law to have financial assistance and charity care policies. Contact the billing department about a very large bill; they may connect you with financial hardship programs.</div></div>

        <div class="faq-item"><button class="faq-question">Can I afford insurance if I'm not currently employed?</button>
        <div class="faq-answer">Eligibility and costs are often based on your or your household's income rather than employment status, so eligible people can qualify for significantly reduced premiums or free coverage.
        <br><br>In Pennsylvania, the Pennie marketplace can lower monthly premiums, copays, and other costs through Advance Premium Tax Credits (subsidies). Learn more at <a href="https://help.pennie.com/">help.pennie.com</a>.
        <br><br>You may also be able to stay on a previous employer's plan, but you pay the full premiums yourself, making it more expensive than other options.</div></div>

        <div class="faq-item"><button class="faq-question">What should I do if I can't afford care?</button>
        <div class="faq-answer"><strong>Charity care programs:</strong> bill forgiveness or discounts from hospitals based on income; usually you must apply, as pre-screening is rare.
        <br><strong>Sliding scale clinics:</strong> clinics that set prices by income.
        <br><strong>Payment plans:</strong> an agreement splitting payment into smaller installments.
        <br><strong>Acute care:</strong> short-term treatment, typically emergency; payment comes after care and terms are usually generous with no interest.
        <br><strong>Elective or semi-elective procedures:</strong> planned in advance; patients often pay through third-party providers such as CareCredit, which can be cheaper than credit cards.
        <br><br><strong>If these don't work, negotiate directly:</strong>
        <br>&bull; <em>Reach out early.</em> Negotiate with weeks to work with rather than waiting until payment is due.
        <br>&bull; <em>Find the insured rate.</em> Insured patients often get lower rates, a helpful starting price.
        <br>&bull; <em>Offer a discounted price upfront.</em> Many hospitals accept less if it is paid at once.
        <br>&bull; <em>Check employer benefits.</em> Health and flexible savings accounts can reduce costs, a health reimbursement arrangement could make treatment free, and a health stipend could help but would be taxed.</div></div>

        <div class="faq-item"><button class="faq-question">When and how do I ask for financial assistance?</button>
        <div class="faq-answer">Ask as soon as you face a costly bill or high out-of-pocket costs. The best way is to call the hospital directly; if you are in person, ask for a copy of the policy. Check your eligibility before applying.</div></div>
    </div>
</section>

<section id="costsmart" class="section">
    <h2 class="section-title">Cost-Smart Decisions &amp; Common Costs</h2>
    <div class="comparison-container">
        <div class="comparison-card"><h3>Cost-smart choices</h3><ul>
            <li><strong>Emergency room:</strong> for severe cases needing immediate care.</li>
            <li><strong>Urgent care:</strong> for cases that aren't life threatening but can't wait for a primary care appointment; often faster and cheaper.</li>
            <li><strong>Generic medications:</strong> clinically equal to brand names (ibuprofen is the generic of Advil) and often cheaper.</li>
            <li><strong>Upfront cost estimates:</strong> predictions of expected expenses before you commit.</li></ul></div>
        <div class="comparison-card"><h3>Primary care visits</h3><p>Without insurance, usually $40-$300, averaging about $160-$170. With insurance, about $160. FQHCs may offer sliding fees by income. Cost varies for new vs. established patients. Telehealth visits cost about $40-$100, but consider their clinical and technological limits.</p></div>
        <div class="comparison-card"><h3>Emergency room visits</h3><p>$1,500-$3,000 without insurance. With insurance, about $400-$700 if the deductible is met, depending on copay (ER copays run about $150-$500). Bills include registration, facility, professional, and supply and medication fees. Know the difference between urgent care and the ER.</p></div>
        <div class="comparison-card"><h3>Lab tests</h3><p>Depends on test type, location, and facility. Without insurance, expect $29-$99 per test or panel. Financial assistance, payment plans, and discounts can lower this.</p></div>
        <div class="comparison-card"><h3>Imaging</h3><p>From $50 to over $12,000, depending on type, machine complexity, and location. Once your deductible is met, out of pocket for high-end imaging is about $50-$100; before that you may be billed the insurer's full rate. Some centers discount an MRI for upfront cash payment, to about $300-$700.</p></div>
    </div>
</section>

<section id="rightsdetail" class="section alt-section">
    <h2 class="section-title">Your Rights in Detail</h2>
    <div class="faq-container">
        <div class="faq-item"><button class="faq-question">Surprise billing protections</button>
        <div class="faq-answer">The No Surprises Act protects people in group and individual health plans from surprise bills for most emergency and non-emergency services from in-network and out-of-network providers at in-network facilities. Out-of-network air ambulance providers also cannot send surprise balance bills. If a bill violates these protections, you can start a dispute or review process. In Pennsylvania, you can also look into local guidance or request a review through state resources.</div></div>
        <div class="faq-item"><button class="faq-question">Right to an itemized bill</button>
        <div class="faq-answer">Hospitals typically send a summary bill with a total balance rather than an itemized list. You have the legal right to request and receive an itemized bill from your hospital or provider, generally within 30 days of your request.</div></div>
        <div class="faq-item"><button class="faq-question">Language access rights</button>
        <div class="faq-answer">People who have trouble speaking or reading English have the legal right to free language help in healthcare programs that receive federal money. Covered health groups must offer qualified interpreters and accurate document translation. Learn more from the Department of Health and Human Services (HHS).</div></div>
    </div>
</section>

<section id="moreFaq" class="section">
    <h2 class="section-title">More Frequently Asked Questions</h2>
    <div class="faq-container">
        <div class="faq-item"><button class="faq-question">What is the difference between in-network and out-of-network?</button>
        <div class="faq-answer">In-network means your provider (doctor, hospital, etc.) has a contract with your insurance plan to accept lower negotiated rates. Out-of-network means they have no such contract, and they can charge much higher prices.</div></div>
        <div class="faq-item"><button class="faq-question">Why don't all insurance companies cover all health issues?</button>
        <div class="faq-answer">Insurers operate as financial risk pools designed to balance affordability and business costs. To keep premiums manageable, they often limit coverage to treatments they define as "medically necessary" and spell out in a contract. Covering every treatment would raise their risk sharply and make plans far too expensive.</div></div>
        <div class="faq-item"><button class="faq-question">If my primary care doctor orders a special referral, how much will I pay upfront?</button>
        <div class="faq-answer">It depends on your plan. You will usually pay a flat copay of $30-$70 at the front desk. With a high-deductible plan where you haven't hit your yearly limit, the office may ask for the full visit cost upfront, usually $150-$300. To avoid a surprise bill, call the specialist's office beforehand to confirm they accept your exact plan and ask what you will owe at check-in.</div></div>
    </div>
</section>
<section class="feedback-section">

    <h2>Help Improve This Guide</h2>

    <form>

        <input type="text" placeholder="Name">

        <input type="email" placeholder="Email">

        <textarea
            placeholder="Share feedback..."
        ></textarea>

        <button type="submit">
            Submit
        </button>

    </form>

</section>
<!-- INFORMATION MODAL -->

<div id="infoModal" class="modal">

    <div class="modal-content">

        <span class="close-modal">&times;</span>

        <h2 id="modalTitle"></h2>

        <div id="modalBody"></div>

    </div>

</div>
<footer>

    <p>
        Community Healthcare Education Project
    </p>

    <p>
        Designed to improve healthcare literacy and access.
    </p>

</footer>

<script src="js/script.js"></script>

</body>
</html>

