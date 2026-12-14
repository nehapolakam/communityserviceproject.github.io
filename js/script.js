/* =====================================================
   HealthGuide USA - script.js
   Load with <script src="js/script.js" defer></script>
===================================================== */

/* ==========================
   MODAL CONTENT
   Keys are the card titles (the <h3> text, a data-title
   attribute, or the card's visible text). Only cards that
   have an entry here become clickable.
   Edit or add entries freely.
========================== */

const CONTENT = {
    /* Care options */
    "Primary Care": "Your primary care provider is usually the best first stop for anything that isn't an emergency. Regular visits build a record of your health, and many insurance plans cover preventive visits like annual checkups at no cost to you. Call ahead: many offices offer same-day or telehealth appointments.",
    "Urgent Care": "Urgent care centers treat problems that need attention today but aren't life threatening, such as sprains, minor cuts, ear infections, or flu symptoms. Most take walk-ins and keep evening and weekend hours. They usually cost far less than an emergency room for the same problem.",
    "Emergency Room": "Call 911 or go to the nearest ER for chest pain, signs of a stroke, severe bleeding, trouble breathing, or serious injuries. Under federal law (EMTALA), hospital emergency rooms must screen and stabilize you whether or not you can pay or have insurance.",
    "Clinic": "Community and retail clinics handle common needs like vaccinations, physicals, and mild illnesses. They are often cheaper and faster than a doctor's office, though they may not treat complex conditions.",
    "Hospital": "Hospitals provide surgery, inpatient stays, advanced imaging, and emergency care. Because they bill for the facility, the doctors, and the tests separately, hospital bills often arrive from several different places.",

    /* Medical bills */
    "Provider Fees": "What doctors, nurses, and specialists charge for their time and expertise. You may get a separate bill from each provider who treated you, even for one hospital visit.",
    "Facility Charges": "The cost of using the building, equipment, and staff support. Hospital facility fees are often the largest part of a bill.",
    "Lab Tests": "Blood work and other tests are often billed by an outside lab, so the bill may come from a company you never visited. Ask whether the lab is in your insurance network.",
    "Imaging Services": "X-rays, CT scans, and MRIs. Prices for the same scan can vary a lot between facilities, so ask for the cost and compare before a non-emergency scan.",
    "Medications": "Medications given during a visit can be billed at much higher prices than at a pharmacy. Review these charges closely on an itemized bill.",
    "Insurance Adjustments": "Insurance companies negotiate lower prices with in-network providers. Those discounts show up as adjustments, so the amount billed is not always the amount you owe.",

    /* EOB vs bill */
    "Explanation of Benefits (EOB)": "An EOB comes from your insurance company after a claim is processed. It shows what was billed, what insurance paid, and what you may owe. It is not a bill, so do not pay from it. Wait for the provider's bill and compare the two.",
    "Medical Bill": "A bill comes from the provider and asks you to pay. Before paying, check it against your EOB, ask for an itemized version, and look for duplicate charges or services you did not receive.",

    /* Insurance terms */
    "Premium": "The amount you pay every month to keep your insurance active, whether or not you use care.",
    "Deductible": "What you pay for covered care each year before insurance begins sharing the cost. Some services, like preventive care, may be covered before you meet it.",
    "Copay": "A flat fee for a service, such as a set amount for a doctor visit or prescription, paid at the time of care.",
    "Coinsurance": "Your share of a cost, as a percentage, after you meet the deductible. With 20% coinsurance, you pay 20% of the allowed amount and insurance pays 80%.",
    "Claim": "A request your provider or you send to the insurance company asking it to pay for care. If a claim is denied, you can usually appeal.",
    "Out-of-Pocket Maximum": "The most you will pay for covered, in-network care in a plan year. After you reach it, insurance pays 100% of covered services for the rest of the year. Premiums do not count toward it.",

    /* Affordability */
    "Medicaid": "Free or low-cost coverage for people with limited income. Eligibility and benefits vary by state. You can apply any time of year through your state Medicaid office or HealthCare.gov.",
    "CHIP": "The Children's Health Insurance Program covers kids in families who earn too much for Medicaid but can't afford private insurance. Rules vary by state.",
    "Government Subsidies": "Tax credits can lower monthly premiums for plans bought through the Health Insurance Marketplace at HealthCare.gov. The amount depends on your income and household size, and the rules can change, so check the current year's details.",
    "Community Health Centers": "Federally supported health centers charge based on what you can afford, whether or not you are insured. Search for one near you at findahealthcenter.hrsa.gov.",

    /* Can't afford care */
    "Charity Care Programs": "Many hospitals, especially nonprofits, must have a financial assistance policy. Depending on your income, your bill may be reduced or erased. Ask the billing office for the application.",
    "Sliding Scale Clinics": "Clinics that set the price of a visit based on your income. Community health centers and many free clinics work this way.",
    "Payment Plans": "Most providers will split a bill into monthly payments, often with no interest. Ask before the bill goes to collections, and get the agreement in writing.",
    "Financial Assistance Applications": "Ask the hospital for its financial assistance application and apply as early as possible. You may need pay stubs or tax returns. Ask that the bill be put on hold while your application is reviewed.",

    /* Patient rights */
    "Right to an Itemized Bill": "You can ask any provider for an itemized bill that lists every charge. Reviewing it is the best way to catch errors, duplicates, and services you did not receive.",
    "Surprise Billing Protections": "The No Surprises Act protects you from most surprise bills for emergency care and for out-of-network providers you did not choose at an in-network facility. You should only be responsible for your normal in-network cost sharing. Uninsured or self-pay patients can request a good faith estimate before scheduled care.",
    "Financial Assistance Information": "Hospitals must tell you about their financial assistance options, and nonprofit hospitals must have a written policy available to the public. Ask for it, even if you are not sure you qualify.",
    "Language Access Services": "You can ask for a free interpreter or translated materials at facilities that receive federal funding. You do not have to rely on a family member or friend to interpret.",

    /* Local resources */
    "Low-Cost Clinics": "Look for community health centers, free clinics, and sliding scale clinics near you. Call ahead to ask about hours, costs, and what to bring.",
    "Emergency Rooms": "In an emergency, call 911. For non-emergencies, urgent care or your doctor is usually faster and cheaper than the ER.",
    "Urgent Care Centers": "Check that a center takes your insurance before you go, or ask for the self-pay price if you are uninsured.",
    "Discount Pharmacies": "Compare prices between pharmacies, ask for the generic version of your medication, and ask about discount programs. Prices for the same drug can vary widely.",
    "Mental Health Resources": "If you or someone you know is struggling, call or text 988 to reach the Suicide & Crisis Lifeline any time. School counselors, community clinics, and your insurance provider directory can help with ongoing care.",

    /* Students and youth */
    "School Health Centers": "Many schools and colleges offer free or low-cost checkups, vaccinations, and counseling. Ask your school nurse or student health office what is available.",
    "Prescription Assistance Programs": "Drug makers, nonprofits, and state programs offer help paying for medications. Ask your doctor or pharmacist, who often know which ones to try.",
    "Insurance Through Parents": "Young adults can stay on a parent's health plan until age 26, even if they are married, live elsewhere, or are no longer a student.",

    /* Cost table rows */
    "Primary Care Visit": "With insurance, you typically pay a copay, and preventive visits may be covered in full. Without insurance, prices vary by area and provider, so ask about the self-pay rate.",
    "Urgent Care": "With insurance you usually pay a moderate copay. Without insurance, ask for the self-pay price before you are seen.",
    "ER Visit": "ER visits are the most expensive option for routine problems. With insurance you may owe a copay plus coinsurance, and without it the bill can reach thousands of dollars. If it is a real emergency, go anyway: financial assistance can be requested afterward.",
    "Hospital Stay": "Costs vary widely depending on the length of stay and treatment. Ask for an itemized bill, and apply for financial assistance if the total is more than you can pay."
};

/* Extra detail for FAQ answers is already in the HTML, so FAQ only toggles. */

/* ==========================
   HELPERS
========================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clean = text => text.replace(/\s+/g, " ").trim();

/* =====================================================
   AUTO-INSERT SECTIONS
   If a section from the extra content files was not pasted
   into index.html, it is added here so nothing is missing.
   (Sections already in the HTML are left alone.)
===================================================== */

const EXTRA_SECTIONS = ["<!-- ===== PASTE THIS BLOCK in index.html just above <section class=\"feedback-section\"> ===== -->\n\n<section id=\"compare\" class=\"section alt-section\">\n    <h2 class=\"section-title\">Care Options Compared</h2>\n    <div style=\"max-width:1200px;margin:auto;overflow-x:auto\">\n    <table class=\"cost-table\">\n        <thead><tr><th>Feature</th><th>Primary Care</th><th>Urgent Care</th><th>Emergency Room</th><th>Clinic</th><th>Hospital</th></tr></thead>\n        <tbody>\n            <tr><td>Best for</td><td>Preventative care, chronic issues</td><td>Sudden minor injuries and illnesses</td><td>Life or limb threatening emergencies</td><td>Minor injuries, flu/colds, physicals</td><td>Life threatening problems, major trauma</td></tr>\n            <tr><td>Wait times</td><td>Low (appointments)</td><td>Moderate (walk-ins)</td><td>High (triage based)</td><td>Low</td><td>Long (prioritized by severity)</td></tr>\n            <tr><td>Cost</td><td>Lowest ($40-$300)</td><td>Moderate ($80-$280 without insurance)</td><td>Highest ($1,500-$3,000 without insurance)</td><td>Low ($50-$200 without insurance)</td><td>High (averaging $1,000+)</td></tr>\n            <tr><td>Availability</td><td>Scheduled hours</td><td>Extended hours and weekends</td><td>24/7, every day</td><td>Evenings, weekends, walk-ins</td><td>24/7, every day</td></tr>\n        </tbody>\n    </table>\n    </div>\n</section>\n\n<section id=\"situations\" class=\"section\">\n    <h2 class=\"section-title\">What to Do in Common Situations</h2>\n    <div class=\"faq-container\">\n        <div class=\"faq-item\">\n            <button class=\"faq-question\">I just got a bill I cannot afford</button>\n            <div class=\"faq-answer\">Make sure the bill is correct first. Request an itemized bill and compare it with your insurer's EOB to confirm insurance paid its portion. Report duplicate charges, services you never received, or any other errors to the billing office. Then ask about financial assistance or a payment plan. Many hospitals and nonprofits have charity care policies based on income, so request the policy and application. Applying often makes hospitals pause sending your account to collections while they review it. Explain your situation honestly and ask for a cost reduction or lump-sum discount.</div>\n        </div>\n        <div class=\"faq-item\">\n            <button class=\"faq-question\">I need care but do not have insurance</button>\n            <div class=\"faq-answer\">Consider a Federally Qualified Health Center or a low-cost community clinic that charges on a sliding scale. If you need the emergency room, do not avoid it because of cost: under federal law (EMTALA), ERs must stabilize patients in a life threatening situation regardless of insurance, though they can transfer or discharge you once you are stable. You can ask for a \"good faith estimate\" under the No Surprises Act, and check Medicaid eligibility at HealthCare.gov or your state portal. If care is needed soon, dial 2-1-1 or visit United Way 211 to find local healthcare and county assistance programs.</div>\n        </div>\n        <div class=\"faq-item\">\n            <button class=\"faq-question\">I need medication but it is too expensive</button>\n            <div class=\"faq-answer\">Ask your doctor or pharmacist about lower cost alternatives, discount programs, or generics. Free platforms and discount cards let you compare local pharmacy prices and find coupons. Check the drug manufacturer's website for patient assistance programs, or copay savings cards if you have commercial insurance.</div>\n        </div>\n    </div>\n</section>\n\n<section id=\"questions\" class=\"section alt-section\">\n    <h2 class=\"section-title\">Questions to Ask Your Doctor, Hospital, or Insurance</h2>\n    <div class=\"comparison-container\">\n        <div class=\"comparison-card\">\n            <h3>Treatments</h3>\n            <ul>\n                <li>What are other ways people deal with problems like mine?</li>\n                <li>How might this treatment help me?</li>\n                <li>What are the possible risks and side effects?</li>\n                <li>How will I know this treatment is working?</li>\n                <li>What else do I need to know?</li>\n                <li>Can you point me to other resources?</li>\n                <li>Are you willing to coordinate with my other doctors?</li>\n                <li>What is your medical opinion on the research on this treatment?</li>\n            </ul>\n        </div>\n        <div class=\"comparison-card\">\n            <h3>Alternate Treatment Options</h3>\n            <ul>\n                <li>I read about [treatment name] for my condition. What is your opinion on it?</li>\n                <li>Someone recommended [treatment name] for this symptom. Could it work for me?</li>\n                <li>What are the pros and cons of this treatment over the current plan?</li>\n                <li>I am experiencing these [symptoms]. Are they a result of my current treatment, and can I explore other options?</li>\n            </ul>\n        </div>\n        <div class=\"comparison-card\">\n            <h3>Insurance</h3>\n            <ul>\n                <li>Does my insurance typically cover this treatment, and how much?</li>\n                <li>Will your office provide a letter of medical necessity to help me submit a claim?</li>\n                <li>Does this need a referral or prior authorization?</li>\n                <li>If insurance denies the claim, do you help with appeals?</li>\n                <li>Do you offer discounted self-pay packages or sliding scale fees if I pay upfront?</li>\n            </ul>\n        </div>\n    </div>\n</section>\n\n<section id=\"lifestages\" class=\"section\">\n    <h2 class=\"section-title\">Youth, Student &amp; Elder Care Tips</h2>\n    <div class=\"comparison-container\">\n        <div class=\"comparison-card\">\n            <h3>Youth &amp; Student Healthcare Tips</h3>\n            <ul>\n                <li>Don't wait until you are seriously sick to seek care.</li>\n                <li>Know your medical history, including allergies, medications, and past conditions.</li>\n                <li>Keep vaccinations up to date and get recommended checkups and screenings.</li>\n                <li>Ask questions if you don't understand a diagnosis, treatment, medication, or test.</li>\n                <li>Take medications exactly as directed and don't share prescriptions.</li>\n                <li>Stay on a parent or guardian's plan when eligible; many plans allow coverage until age 26.</li>\n                <li>Know what your insurance covers, and ask whether a provider is in-network.</li>\n                <li>Compare costs between providers, labs, imaging centers, and pharmacies.</li>\n            </ul>\n        </div>\n        <div class=\"comparison-card\">\n            <h3>Elder Care Considerations</h3>\n            <ul>\n                <li>Keep organized records of bills, insurance documents, and prescriptions.</li>\n                <li>Plan for future healthcare expenses before a major health event.</li>\n                <li>Be cautious of healthcare scams and unsolicited requests for payment or personal information.</li>\n                <li>Schedule regular checkups and screenings, and keep vaccinations current.</li>\n                <li>Review medications regularly with a professional to avoid interactions.</li>\n                <li>Understand long-term care costs: nursing homes, assisted living, in-home care.</li>\n                <li>Keep an updated list of medications, allergies, and conditions.</li>\n                <li>Discuss advance care planning and consider a healthcare proxy or medical power of attorney.</li>\n                <li>Make the home safer by addressing fall hazards and poor lighting.</li>\n                <li>Watch for changes in memory, mobility, mood, or daily activities.</li>\n                <li>Understand what Medicare does and does not pay for, and compare plans during enrollment periods.</li>\n            </ul>\n        </div>\n    </div>\n</section>\n\n<section id=\"sources\" class=\"section alt-section\">\n    <h2 class=\"section-title\">Sources &amp; Further Reading</h2>\n    <div class=\"comparison-card\" style=\"max-width:900px;margin:auto\">\n        <ul>\n            <li><a href=\"https://richfieldmedicalgroup.com/2025/03/01/clinic-vs-hospital-whats-the-difference/\">Clinic vs. hospital (Richfield Medical Group)</a></li>\n            <li><a href=\"https://www.healthcare.gov/glossary/out-of-pocket-maximum-limit/\">Out-of-pocket maximum (HealthCare.gov)</a></li>\n            <li><a href=\"https://www.cigna.com/knowledge-center/in-network-vs-out-of-network\">In-network vs. out-of-network (Cigna)</a></li>\n            <li><a href=\"https://www.medicaid.gov/medicaid\">Medicaid.gov</a></li>\n            <li><a href=\"https://www.healthinsurance.org/glossary/employer-sponsored-health-insurance/\">Employer-sponsored insurance (healthinsurance.org)</a></li>\n            <li><a href=\"https://dollarfor.org/charity-care/\">Charity care (Dollar For)</a></li>\n            <li><a href=\"https://www.triareahealth.org/news/what-is-the-sliding-scale-program\">Sliding scale program (Tri-Area Health)</a></li>\n            <li><a href=\"https://withcherry.com/blog/patient-payment-plans\">Patient payment plans (Cherry)</a></li>\n            <li><a href=\"https://www.experian.com/blogs/ask-experian/medical-bill-payment-plans/\">Medical bill payment plans (Experian)</a></li>\n            <li><a href=\"https://www.goodrx.com/insurance/health-insurance/access-free-or-low-cost-healthcare\">Free or low-cost healthcare (GoodRx)</a></li>\n            <li><a href=\"https://findahealthcenter.hrsa.gov/\">Find a health center (HRSA)</a></li>\n            <li><a href=\"https://www.aarp.org/health/healthcare/cant-afford-health-insurance/\">Can't afford health insurance (AARP)</a></li>\n            <li><a href=\"https://www.peoplekeep.com/blog/the-secret-to-negotiating-lower-medical-bills\">Negotiating lower medical bills (PeopleKeep)</a></li>\n            <li><a href=\"https://www.cms.gov/medical-bill-rights/help/guides/financial-assistance\">Financial assistance guide (CMS)</a></li>\n            <li><a href=\"https://help.pennie.com/hc/en-us/articles/360051085873-Coverage-Options-for-the-Unemployed\">Coverage options for the unemployed (Pennie)</a></li>\n            <li><a href=\"https://sites.lsa.umich.edu/mje/2026/01/08/op-ed-why-healthcare-is-so-expensive-in-the-u-s-how-we-got-here/\">Why U.S. healthcare is so expensive (Michigan Journal of Economics)</a></li>\n            <li><a href=\"https://www.healthpartners.com/blog/emergency-room-visit-cost/\">Emergency room visit cost (HealthPartners)</a></li>\n            <li><a href=\"https://www.cms.gov/newsroom/fact-sheets/no-surprises-understand-your-rights-against-surprise-medical-bills\">No Surprises Act fact sheet (CMS)</a></li>\n            <li><a href=\"https://www.upmc.com/patients-visitors/shared-decision-making/tools-for-patients/questions\">Questions for your doctor (UPMC)</a></li>\n        </ul>\n    </div>\n</section>\n", "<!-- ===== PASTE ABOVE <section class=\"feedback-section\"> (before or after the other new blocks) ===== -->\n\n<section id=\"learn\" class=\"section\">\n    <h2 class=\"section-title\">Medical Bills &amp; Insurance Explained</h2>\n    <div class=\"faq-container\">\n\n        <div class=\"faq-item\"><button class=\"faq-question\">What makes up a medical bill?</button>\n        <div class=\"faq-answer\">A U.S. medical bill is typically made up of itemized charges for services, medications, tests, and supplies. Insurance companies often negotiate lower rates with providers, and what they pay is subtracted from the total. The remaining balance, including deductibles, copays, and coinsurance, becomes the patient's responsibility.\n        <br><br><strong>Common charges:</strong> facility fees, provider fees, laboratory tests, imaging (X-rays, MRIs, CT scans), medications and supplies, emergency room services, surgical or procedure costs.\n        <br><br>Ask for an itemized bill rather than a summary bill so you can review each charge. <strong>Common errors:</strong> double charges for the same service, cancelled medications or procedures still billed, and incorrect quantities or dates of service.</div></div>\n\n        <div class=\"faq-item\"><button class=\"faq-question\">Why are my medical bills so high?</button>\n        <div class=\"faq-answer\">The U.S. spends more on healthcare per person than any other high-income country, yet many Americans struggle to afford care. Hospitals, doctors, and drug companies often charge higher prices than in other countries, and expensive technologies and treatments add to spending.\n        <br><br>The system is also complex, requiring large administrative staffs for billing, claims, and regulations, which adds billions in costs each year. Prescription drug prices are especially high because manufacturers face fewer pricing restrictions than in many nations. Chronic conditions such as diabetes, heart disease, and mental health disorders need ongoing treatment and account for a large share of spending.\n        <br><br>Rising premiums, deductibles, and copays mean even insured people can struggle, leading to delayed treatment, medical debt, and hardship. Experts suggest price transparency, less administrative complexity, more competition among providers, and more investment in preventive care could lower costs while improving access.</div></div>\n\n        <div class=\"faq-item\"><button class=\"faq-question\">How does insurance work?</button>\n        <div class=\"faq-answer\">Insurance is a risk management precaution: a contract (policy) in which you pay a fee, called a premium, and the company promises to pay for specific, unexpected losses.\n        <br><br><strong>Basic steps:</strong> (1) Pay a premium, monthly or annually. (2) Receive a policy, the legal document stating which losses are covered (auto, home, health, and more). (3) Something goes wrong, such as an accident, illness, or fire. (4) File a claim to ask the company to pay for the loss as outlined in your policy.\n        <br><br>Depending on whether the event is in your contract, the company will cover the cost, though some insurance covers only a percentage. This depends on your provider, contract, and the event.</div></div>\n\n        <div class=\"faq-item\"><button class=\"faq-question\">More insurance terms</button>\n        <div class=\"faq-answer\"><strong>Deductible:</strong> money you pay out of pocket before insurance starts paying a claim.\n        <br><strong>Copay:</strong> a fixed dollar amount paid at the time of service (e.g., $30 for a doctor visit), if your plan has one.\n        <br><strong>Coinsurance:</strong> a percentage of the allowed cost (e.g., you pay 20%, your insurer pays 80%), billed after the claim is processed and typically paid after the deductible is met.\n        <br><strong>Coverage limit:</strong> the most an insurer will pay for a loss. <em>Per-occurrence/claim</em> is the maximum for one incident; <em>aggregate</em> is the maximum for all claims in the policy period (usually one year).\n        <br><strong>Claim:</strong> the formal request to your insurer for payment after a loss.\n        <br><strong>Out-of-pocket maximum:</strong> the most you pay for covered services in a plan year. It does not include monthly premiums, services not covered by the plan, out-of-network services, or costs above the allowed amount that a provider may charge.\n        <br><strong>In-network providers:</strong> meet certain credentials and accept a discounted rate under your plan. <strong>Out-of-network providers:</strong> have no connection to your plan, often costing more.\n        <br><strong>Medicaid:</strong> federal and state program covering eligible low-income adults, children, pregnant women, the elderly, and people with disabilities.\n        <br><strong>CHIP:</strong> federal and state program for those with incomes too high for Medicaid but too low to afford private or group plans.\n        <br><strong>Employer-sponsored insurance:</strong> coverage provided by an employer. <strong>Small-group:</strong> plans bought by small businesses (50 or fewer employees in most states). <strong>Large-group:</strong> plans bought by larger businesses (more than 50). <strong>Self-insurance:</strong> the employer pays employees' medical claims from its own money rather than buying coverage from an insurer.</div></div>\n\n        <div class=\"faq-item\"><button class=\"faq-question\">What are common billing surprises?</button>\n        <div class=\"faq-answer\">&bull; Emergency treatment at an out-of-network facility where providers charge the difference between their full fee and what insurance paid.\n        <br>&bull; Treatments or tests you assumed were approved get rejected afterward, leaving you responsible for the cost.\n        <br>&bull; Being placed on \"observation\" status instead of being formally admitted, which changes how outpatient services and medications are billed and can cost much more out of pocket.\n        <br>&bull; Double charges.\n        <br>&bull; An in-network hospital uses an assisting specialist (such as an anesthesiologist, radiologist, or pathologist) who is out-of-network and bills you separately.</div></div>\n    </div>\n\n    <h3 class=\"section-title\" style=\"font-size:1.6rem;margin-top:3rem\">EOB vs. Medical Bill</h3>\n    <div style=\"max-width:1000px;margin:auto;overflow-x:auto\">\n    <table class=\"cost-table directory-table\">\n        <thead><tr><th></th><th>Explanation of Benefits (EOB)</th><th>Medical Bill</th></tr></thead>\n        <tbody>\n            <tr><td>What it is</td><td>A statement from your insurer saying a claim was filed and detailing the costs of your visit. It is not a bill.</td><td>A request for payment for services you received.</td></tr>\n            <tr><td>Who sends it</td><td>Health insurance company</td><td>Clinic, hospital, or healthcare provider</td></tr>\n            <tr><td>Purpose</td><td>Outlines which services were billed, how much insurance covers, and what you must cover yourself</td><td>Requests payment</td></tr>\n            <tr><td>Includes</td><td>Provider charges, insurance paid, patient responsibility, allowed amount (the rate agreed between insurer and doctor)</td><td>Amount currently due, account number, payment instructions</td></tr>\n            <tr><td>Your action</td><td>Review for accuracy and compare with your medical records</td><td>Compare the total responsibility on your EOB with the amount on the bill</td></tr>\n        </tbody>\n    </table>\n    </div>\n</section>\n\n<section id=\"afford\" class=\"section alt-section\">\n    <h2 class=\"section-title\">If You Can't Afford Insurance or Care</h2>\n    <div class=\"faq-container\">\n\n        <div class=\"faq-item\"><button class=\"faq-question\">What should I do if I can't afford insurance?</button>\n        <div class=\"faq-answer\"><strong>Apply for government subsidies.</strong> Subsidies are financial benefits such as cash payments, tax breaks, or price reductions that keep required services affordable.\n        <br><br><strong>Check government programs.</strong> Medicaid and CHIP offer free or low-cost coverage for eligible low-income individuals and families; requirements vary by state at <a href=\"https://www.medicaid.gov/\">Medicaid.gov</a>. The Affordable Care Act Marketplace is not a government program but a regulated platform offering cost-effective insurance. Around 80% of enrollees qualify for premium subsidies that can lower costs significantly.\n        <br><br><strong>Sliding-scale or free care.</strong> Community health centers (Federally Qualified Health Centers, or FQHCs) provide mental, dental, and primary care for those unable to pay. Free and charitable clinics, often staffed by volunteer clinicians, offer non-emergency care at no cost to underserved communities. Find one at <a href=\"https://findahealthcenter.hrsa.gov/\">findahealthcenter.hrsa.gov</a>.\n        <br><br><strong>Direct financial assistance.</strong> Non-profit hospitals are required by law to have financial assistance and charity care policies. Contact the billing department about a very large bill; they may connect you with financial hardship programs.</div></div>\n\n        <div class=\"faq-item\"><button class=\"faq-question\">Can I afford insurance if I'm not currently employed?</button>\n        <div class=\"faq-answer\">Eligibility and costs are often based on your or your household's income rather than employment status, so eligible people can qualify for significantly reduced premiums or free coverage.\n        <br><br>In Pennsylvania, the Pennie marketplace can lower monthly premiums, copays, and other costs through Advance Premium Tax Credits (subsidies). Learn more at <a href=\"https://help.pennie.com/\">help.pennie.com</a>.\n        <br><br>You may also be able to stay on a previous employer's plan, but you pay the full premiums yourself, making it more expensive than other options.</div></div>\n\n        <div class=\"faq-item\"><button class=\"faq-question\">What should I do if I can't afford care?</button>\n        <div class=\"faq-answer\"><strong>Charity care programs:</strong> bill forgiveness or discounts from hospitals based on income; usually you must apply, as pre-screening is rare.\n        <br><strong>Sliding scale clinics:</strong> clinics that set prices by income.\n        <br><strong>Payment plans:</strong> an agreement splitting payment into smaller installments.\n        <br><strong>Acute care:</strong> short-term treatment, typically emergency; payment comes after care and terms are usually generous with no interest.\n        <br><strong>Elective or semi-elective procedures:</strong> planned in advance; patients often pay through third-party providers such as CareCredit, which can be cheaper than credit cards.\n        <br><br><strong>If these don't work, negotiate directly:</strong>\n        <br>&bull; <em>Reach out early.</em> Negotiate with weeks to work with rather than waiting until payment is due.\n        <br>&bull; <em>Find the insured rate.</em> Insured patients often get lower rates, a helpful starting price.\n        <br>&bull; <em>Offer a discounted price upfront.</em> Many hospitals accept less if it is paid at once.\n        <br>&bull; <em>Check employer benefits.</em> Health and flexible savings accounts can reduce costs, a health reimbursement arrangement could make treatment free, and a health stipend could help but would be taxed.</div></div>\n\n        <div class=\"faq-item\"><button class=\"faq-question\">When and how do I ask for financial assistance?</button>\n        <div class=\"faq-answer\">Ask as soon as you face a costly bill or high out-of-pocket costs. The best way is to call the hospital directly; if you are in person, ask for a copy of the policy. Check your eligibility before applying.</div></div>\n    </div>\n</section>\n\n<section id=\"costsmart\" class=\"section\">\n    <h2 class=\"section-title\">Cost-Smart Decisions &amp; Common Costs</h2>\n    <div class=\"comparison-container\">\n        <div class=\"comparison-card\"><h3>Cost-smart choices</h3><ul>\n            <li><strong>Emergency room:</strong> for severe cases needing immediate care.</li>\n            <li><strong>Urgent care:</strong> for cases that aren't life threatening but can't wait for a primary care appointment; often faster and cheaper.</li>\n            <li><strong>Generic medications:</strong> clinically equal to brand names (ibuprofen is the generic of Advil) and often cheaper.</li>\n            <li><strong>Upfront cost estimates:</strong> predictions of expected expenses before you commit.</li></ul></div>\n        <div class=\"comparison-card\"><h3>Primary care visits</h3><p>Without insurance, usually $40-$300, averaging about $160-$170. With insurance, about $160. FQHCs may offer sliding fees by income. Cost varies for new vs. established patients. Telehealth visits cost about $40-$100, but consider their clinical and technological limits.</p></div>\n        <div class=\"comparison-card\"><h3>Emergency room visits</h3><p>$1,500-$3,000 without insurance. With insurance, about $400-$700 if the deductible is met, depending on copay (ER copays run about $150-$500). Bills include registration, facility, professional, and supply and medication fees. Know the difference between urgent care and the ER.</p></div>\n        <div class=\"comparison-card\"><h3>Lab tests</h3><p>Depends on test type, location, and facility. Without insurance, expect $29-$99 per test or panel. Financial assistance, payment plans, and discounts can lower this.</p></div>\n        <div class=\"comparison-card\"><h3>Imaging</h3><p>From $50 to over $12,000, depending on type, machine complexity, and location. Once your deductible is met, out of pocket for high-end imaging is about $50-$100; before that you may be billed the insurer's full rate. Some centers discount an MRI for upfront cash payment, to about $300-$700.</p></div>\n    </div>\n</section>\n\n<section id=\"rightsdetail\" class=\"section alt-section\">\n    <h2 class=\"section-title\">Your Rights in Detail</h2>\n    <div class=\"faq-container\">\n        <div class=\"faq-item\"><button class=\"faq-question\">Surprise billing protections</button>\n        <div class=\"faq-answer\">The No Surprises Act protects people in group and individual health plans from surprise bills for most emergency and non-emergency services from in-network and out-of-network providers at in-network facilities. Out-of-network air ambulance providers also cannot send surprise balance bills. If a bill violates these protections, you can start a dispute or review process. In Pennsylvania, you can also look into local guidance or request a review through state resources.</div></div>\n        <div class=\"faq-item\"><button class=\"faq-question\">Right to an itemized bill</button>\n        <div class=\"faq-answer\">Hospitals typically send a summary bill with a total balance rather than an itemized list. You have the legal right to request and receive an itemized bill from your hospital or provider, generally within 30 days of your request.</div></div>\n        <div class=\"faq-item\"><button class=\"faq-question\">Language access rights</button>\n        <div class=\"faq-answer\">People who have trouble speaking or reading English have the legal right to free language help in healthcare programs that receive federal money. Covered health groups must offer qualified interpreters and accurate document translation. Learn more from the Department of Health and Human Services (HHS).</div></div>\n    </div>\n</section>\n\n<section id=\"moreFaq\" class=\"section\">\n    <h2 class=\"section-title\">More Frequently Asked Questions</h2>\n    <div class=\"faq-container\">\n        <div class=\"faq-item\"><button class=\"faq-question\">What is the difference between in-network and out-of-network?</button>\n        <div class=\"faq-answer\">In-network means your provider (doctor, hospital, etc.) has a contract with your insurance plan to accept lower negotiated rates. Out-of-network means they have no such contract, and they can charge much higher prices.</div></div>\n        <div class=\"faq-item\"><button class=\"faq-question\">Why don't all insurance companies cover all health issues?</button>\n        <div class=\"faq-answer\">Insurers operate as financial risk pools designed to balance affordability and business costs. To keep premiums manageable, they often limit coverage to treatments they define as \"medically necessary\" and spell out in a contract. Covering every treatment would raise their risk sharply and make plans far too expensive.</div></div>\n        <div class=\"faq-item\"><button class=\"faq-question\">If my primary care doctor orders a special referral, how much will I pay upfront?</button>\n        <div class=\"faq-answer\">It depends on your plan. You will usually pay a flat copay of $30-$70 at the front desk. With a high-deductible plan where you haven't hit your yearly limit, the office may ask for the full visit cost upfront, usually $150-$300. To avoid a surprise bill, call the specialist's office beforehand to confirm they accept your exact plan and ask what you will owe at check-in.</div></div>\n    </div>\n</section>\n", "<!-- ===== PASTE THIS BLOCK in index.html above <section class=\"feedback-section\"> ===== -->\n\n<section id=\"directory\" class=\"section\">\n    <h2 class=\"section-title\">Contacts &amp; Community Directory</h2>\n\n    <input type=\"text\" id=\"directorySearch\" class=\"directory-search\" placeholder=\"Search by name, town, or email...\" aria-label=\"Search contacts\">\n\n    <div class=\"directory-wrap\">\n    <table class=\"cost-table directory-table\">\n        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Address</th><th>Found by</th></tr></thead>\n        <tbody>\n            <tr><td>Tower Health Billing Dept</td><td>&mdash;</td><td><a href=\"tel:4846285683\">484-628-5683</a></td><td>&mdash;</td><td>&mdash;</td></tr>\n            <tr><td>Tower Health Helpline</td><td><a href=\"mailto:TowerHealthHelpLine@towerhealth.org\">TowerHealthHelpLine@towerhealth.org</a></td><td>&mdash;</td><td>&mdash;</td><td>&mdash;</td></tr>\n            <tr><td>Phoenixville Patient Advocacy</td><td><a href=\"mailto:PhoenixvilleAdvocate@towerhealth.org\">PhoenixvilleAdvocate@towerhealth.org</a></td><td>&mdash;</td><td>&mdash;</td><td>&mdash;</td></tr>\n            <tr><td>Main Line Patient Billing Dept.</td><td><a href=\"mailto:BedwellJ@mlhs.org\">BedwellJ@mlhs.org</a> (Jaden Bedwell, communications manager)</td><td><a href=\"tel:4843371970\">484-337-1970</a></td><td>3803 West Chester Pike, Suite 160, Newtown Square, PA</td><td>&mdash;</td></tr>\n            <tr><td>Columbia County Traveling Library</td><td><a href=\"mailto:info@cctlibrary.org\">info@cctlibrary.org</a></td><td><a href=\"tel:5703878782\">570-387-8782</a></td><td>702 Sawmill Road, Suite 101, Bloomsburg, PA 17815</td><td>Ananya</td></tr>\n            <tr><td>Burgettstown Community Library</td><td><a href=\"mailto:librarian@burglibrary.org\">librarian@burglibrary.org</a></td><td><a href=\"tel:7249479780\">724-947-9780</a></td><td>2 Kerr Street, Burgettstown, PA 15021</td><td>Ananya</td></tr>\n            <tr><td>Susquehanna County Library</td><td><a href=\"mailto:info@susqcolibrary.org\">info@susqcolibrary.org</a></td><td><a href=\"tel:5702781881\">570-278-1881</a></td><td>458 High School Road, Montrose, PA 18801</td><td>Ananya</td></tr>\n            <tr><td>Clarion Free Library</td><td><a href=\"mailto:director@clarionfreelibrary.org\">director@clarionfreelibrary.org</a></td><td><a href=\"tel:8142267172\">814-226-7172</a></td><td>644 Main Street, Clarion, PA 16214</td><td>Ananya</td></tr>\n            <tr><td>Pike County Public Library</td><td><a href=\"mailto:director@pcpl.org\">director@pcpl.org</a></td><td><a href=\"tel:5702968211\">570-296-8211</a></td><td>119 East Harford Street, Milford, PA 18337</td><td>Ananya</td></tr>\n            <tr><td>Oil Region Library Association</td><td><a href=\"mailto:youthservices@oilregionlibraries.org\">youthservices@oilregionlibraries.org</a></td><td><a href=\"tel:8146783072\">814-678-3072</a></td><td>2 Central Avenue, Oil City, PA 16301</td><td>Ananya</td></tr>\n            <tr><td>Seneca Library District</td><td><a href=\"mailto:info@senecadistrictlibraries.org\">info@senecadistrictlibraries.org</a></td><td><a href=\"tel:8147234650\">814-723-4650</a></td><td>205 Market Street, Warren, PA 16365</td><td>Ananya</td></tr>\n            <tr><td>Annie Halenbake Ross Library</td><td><a href=\"mailto:ross1@rosslibrary.org\">ross1@rosslibrary.org</a></td><td><a href=\"tel:5707483321\">570-748-3321</a></td><td>232 West Main Street, Lock Haven, PA 17745</td><td>Ananya</td></tr>\n            <tr><td>Renovo Area Public Library</td><td><a href=\"mailto:renovo@rosslibrary.org\">renovo@rosslibrary.org</a></td><td><a href=\"tel:5709230390\">570-923-0390</a></td><td>317 Seventh Street, Renovo, PA 17764</td><td>Ananya</td></tr>\n            <tr><td>Bloomsburg Public Library</td><td><a href=\"mailto:ammon@bloomsburgpl.org\">ammon@bloomsburgpl.org</a></td><td><a href=\"tel:5707840883\">570-784-0883</a></td><td>225 Market Street, Bloomsburg, PA 17815</td><td>&mdash;</td></tr>\n            <tr><td>Lower Providence Community Library</td><td>&mdash;</td><td><a href=\"tel:6106666640\">610-666-6640</a></td><td>50 Parklane Avenue, Eagleville, PA 19403</td><td>Taruni</td></tr>\n            <tr><td>Wissahickon Valley Public Library</td><td><a href=\"mailto:questions@wvpl.org\">questions@wvpl.org</a></td><td>215-643-1320 (Blue Bell)<br>215-646-1072 (Ambler)</td><td>960C Harvest Drive, Blue Bell, PA 19422<br>209 Race Street, Ambler, PA 19002</td><td>Taruni</td></tr>\n            <tr><td>Montgomery County-Norristown Public Library</td><td><a href=\"mailto:askmcnpl@mclinc.org\">askmcnpl@mclinc.org</a></td><td><a href=\"tel:6102785100\">610-278-5100</a></td><td>1700 Markley St, Ste 116, Norristown, PA 19401</td><td>Taruni</td></tr>\n            <tr><td>Perkiomen Valley Library at Schwenksville</td><td><a href=\"mailto:askpvl@mclinc.org\">askpvl@mclinc.org</a></td><td><a href=\"tel:6102878360\">610-287-8360</a></td><td>290 2nd St., Schwenksville, PA 19473</td><td>Taruni</td></tr>\n            <tr><td>Upper Merion Township Library</td><td><a href=\"mailto:uppermeriontownshiplibrary@gmail.com\">uppermeriontownshiplibrary@gmail.com</a></td><td><a href=\"tel:6102654805\">610-265-4805</a></td><td>175 W Valley Forge Rd, King of Prussia, PA 19406</td><td>Taruni</td></tr>\n            <tr><td>Conshohocken Free Library</td><td>&mdash;</td><td><a href=\"tel:6108251656\">610-825-1656</a></td><td>301 Fayette Street, Conshohocken, PA 19428</td><td>Taruni</td></tr>\n            <tr><td>Mifflin Community Library</td><td><a href=\"mailto:mifflinlibrary@mifflinlibrary.org\">mifflinlibrary@mifflinlibrary.org</a></td><td><a href=\"tel:6107773911\">610-777-3911</a></td><td>6 Philadelphia Avenue, Shillington, PA 19607</td><td>Taruni</td></tr>\n            <tr><td>Barbara Moscato Brown Memorial Library</td><td><a href=\"mailto:librarian@barbaramoscatobrownlibrary.org\">librarian@barbaramoscatobrownlibrary.org</a></td><td><a href=\"tel:8144868011\">814-486-8011</a></td><td>27 West 4th St., Emporium, PA 15834</td><td>Taruni</td></tr>\n            <tr><td>Tionesta Public Library</td><td><a href=\"mailto:kat@tionestalibrary.org\">kat@tionestalibrary.org</a></td><td><a href=\"tel:8147554454\">814-755-4454</a></td><td>156 Elm Street, Tionesta, PA 16353</td><td>Taruni</td></tr>\n            <tr><td>Coudersport Public Library</td><td><a href=\"mailto:coudersportlibrary@gmail.com\">coudersportlibrary@gmail.com</a></td><td><a href=\"tel:8142749382\">814-274-9382</a></td><td>502 Park Ave, Coudersport, PA 16915</td><td>Theertha</td></tr>\n            <tr><td>Oswayo Valley Memorial Library</td><td><a href=\"mailto:ovmlibrary@gmail.com\">ovmlibrary@gmail.com</a></td><td><a href=\"tel:8146976691\">814-697-6691</a></td><td>103 N Pleasant St, Shinglehouse, PA 16748</td><td>Theertha</td></tr>\n            <tr><td>Ulysses Library Association</td><td><a href=\"mailto:ulylib@verizon.net\">ulylib@verizon.net</a></td><td><a href=\"tel:8148487226\">814-848-7226</a></td><td>401 N Main St, Ulysses, PA 16948</td><td>Theertha</td></tr>\n            <tr><td>Westfield Public Library</td><td><a href=\"mailto:wplibrary147@gmail.com\">wplibrary147@gmail.com</a></td><td><a href=\"tel:8143675411\">814-367-5411</a></td><td>147 Maple St, Westfield, PA 16950</td><td>Theertha</td></tr>\n            <tr><td>The Green Free Library</td><td><a href=\"mailto:frontdesk@greenfreelibrary.org\">frontdesk@greenfreelibrary.org</a></td><td><a href=\"tel:5707244876\">570-724-4876</a></td><td>134 Main St, Wellsboro, PA 16901</td><td>Theertha</td></tr>\n            <tr><td>Bradford County Library</td><td><a href=\"mailto:bcldirector@bradfordcountypa.gov\">bcldirector@bradfordcountypa.gov</a></td><td><a href=\"tel:5702972436\">570-297-2436</a></td><td>16093 Route 6, Troy, PA 16947</td><td>Theertha</td></tr>\n            <tr><td>Bradford Area Public Library</td><td><a href=\"mailto:info@bradfordlibrary.org\">info@bradfordlibrary.org</a></td><td><a href=\"tel:8143626527\">814-362-6527</a></td><td>67 W Washington St, Bradford, PA 16701</td><td>Theertha</td></tr>\n            <tr><td>Bedford County Library</td><td><a href=\"mailto:godissartm@bedfordcountylibrary.com\">godissartm@bedfordcountylibrary.com</a></td><td><a href=\"tel:8146235010\">814-623-5010</a></td><td>240 S Wood St, Bedford, PA 15522</td><td>Theertha</td></tr>\n            <tr><td>Mengle Memorial Library</td><td><a href=\"mailto:mengle@cust.usachoice.net\">mengle@cust.usachoice.net</a></td><td><a href=\"tel:8142658245\">814-265-8245</a></td><td>324 Main St, Brockway, PA 15824</td><td>Theertha</td></tr>\n            <tr><td>Friendship Community Branch Library</td><td><a href=\"mailto:friendship@rosslibrary.org\">friendship@rosslibrary.org</a></td><td><a href=\"tel:5709622048\">570-962-2048</a></td><td>127 Main St, Beech Creek, PA 16822</td><td>Theertha</td></tr>\n        </tbody>\n    </table>\n    </div>\n    <p class=\"directory-empty\" hidden>No matching contacts. Try a different word.</p>\n</section>\n"];

(function insertMissingSections() {
    const feedback = $(".feedback-section");
    EXTRA_SECTIONS.forEach(html => {
        const tpl = document.createElement("template");
        tpl.innerHTML = html;
        Array.from(tpl.content.children).forEach(sec => {
            if (!sec.id || document.getElementById(sec.id)) return;
            if (feedback) feedback.before(sec);
            else document.body.appendChild(sec);
        });
    });
})();

/* ==========================
   MODAL
========================== */

const modal = $("#infoModal");
const modalTitle = $("#modalTitle");
const modalBody = $("#modalBody");
const closeBtn = $(".close-modal");

let lastFocused = null;

if (modal && modalTitle && modalBody && closeBtn) {
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "modalTitle");

    closeBtn.setAttribute("role", "button");
    closeBtn.setAttribute("tabindex", "0");
    closeBtn.setAttribute("aria-label", "Close");
}

function openModal(title, text) {
    if (!modal) return;
    lastFocused = document.activeElement;

    modalTitle.textContent = title;
    modalBody.textContent = "";

    const p = document.createElement("p");
    p.textContent = text;
    modalBody.appendChild(p);

    const note = document.createElement("p");
    note.className = "modal-note";
    note.textContent = "This guide is for education only and is not medical, legal, or financial advice. In an emergency, call 911.";
    modalBody.appendChild(note);

    modal.style.display = "block";
    document.body.classList.add("modal-open");
    closeBtn.focus();
}

function closeModalWindow() {
    if (!modal || modal.style.display !== "block") return;
    modal.style.display = "none";
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
    }
}

if (modal && closeBtn) {
    closeBtn.addEventListener("click", closeModalWindow);
    closeBtn.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            closeModalWindow();
        }
    });

    modal.addEventListener("click", e => {
        if (e.target === modal) closeModalWindow();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeModalWindow();
        // Keep keyboard focus inside the open modal
        if (e.key === "Tab" && modal.style.display === "block") {
            e.preventDefault();
            closeBtn.focus();
        }
    });
}

/* Make a card open the modal (mouse, touch, and keyboard) */
function makeClickable(el, key) {
    el.classList.add("clickable-card");
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.setAttribute("aria-haspopup", "dialog");

    const open = () => openModal(key, CONTENT[key]);

    el.addEventListener("click", open);
    el.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
        }
    });
}

/* ==========================
   CARDS (only those with content)
========================== */

$$(`
    .info-card,
    .insurance-card,
    .resource-card,
    .timeline-item,
    .comparison-card,
    .bill-item
`).forEach(card => {
    const h3 = $("h3", card);
    const key = card.dataset.title || (h3 ? clean(h3.textContent) : clean(card.textContent));

    if (CONTENT[key]) {
        makeClickable(card, key);
    }
});

/* ==========================
   COST TABLE ROWS
========================== */

$$(".cost-table tbody tr").forEach(row => {
    const key = clean(row.children[0].textContent);

    if (CONTENT[key]) {
        makeClickable(row, key);
        row.setAttribute("role", "button");
    }
});

/* ==========================
   FAQ (click to open / close)
========================== */

$$(".faq-item").forEach(item => {
    const question = $(".faq-question", item);
    const answer = $(".faq-answer", item);
    if (!question || !answer) return;

    question.setAttribute("aria-expanded", "false");

    question.addEventListener("click", () => {
        const open = item.classList.toggle("open");
        answer.style.display = open ? "block" : "none";
        question.setAttribute("aria-expanded", String(open));
    });
});

/* ==========================
   MOBILE MENU
========================== */

const menuBtn = $("#menuBtn");
const navLinks = $(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.setAttribute("aria-label", "Toggle navigation menu");
    menuBtn.setAttribute("aria-expanded", "false");

    const setMenu = open => {
        navLinks.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.textContent = open ? "\u2715" : "\u2630";
    };

    menuBtn.addEventListener("click", () => {
        setMenu(!navLinks.classList.contains("open"));
    });

    navLinks.addEventListener("click", e => {
        if (e.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") setMenu(false);
    });
}

/* ==========================
   DECISION HELPER
========================== */

const yesBtn = $("#yesBtn");
const noBtn = $("#noBtn");
const decisionResult = $("#decisionResult");

if (yesBtn && noBtn && decisionResult) {
    decisionResult.setAttribute("aria-live", "polite");

    yesBtn.addEventListener("click", () => {
        decisionResult.textContent =
            "Call 911 now or go to the nearest emergency room. Do not wait, and do not drive yourself if you feel faint or unsafe.";
        decisionResult.style.color = "#b91c1c";
    });

    noBtn.addEventListener("click", () => {
        decisionResult.textContent =
            "Urgent care or your primary care provider can likely help. If symptoms get worse or you're unsure, call your doctor's office or insurance nurse line, or go to the ER.";
        decisionResult.style.color = "#0f766e";
    });
}

/* ==========================
   GLOSSARY SEARCH
========================== */

const glossarySearch = $("#glossarySearch");
const glossaryTerms = $$(".glossary-term");

if (glossarySearch && glossaryTerms.length) {
    const empty = document.createElement("p");
    empty.className = "glossary-empty";
    empty.textContent = "No matching terms. Try a different word.";
    empty.hidden = true;
    $("#glossaryContainer").appendChild(empty);

    glossarySearch.setAttribute("aria-label", "Search healthcare terms");

    glossarySearch.addEventListener("input", () => {
        const q = glossarySearch.value.trim().toLowerCase();
        let shown = 0;

        glossaryTerms.forEach(term => {
            const match = term.textContent.toLowerCase().includes(q);
            term.style.display = match ? "" : "none";
            if (match) shown++;
        });

        empty.hidden = shown !== 0;
    });
}

/* ==========================
   FEEDBACK FORM
   (No server yet: this only shows a thank-you message.
   Connect it to a form service to actually collect responses.)
========================== */

const form = $(".feedback-section form");

if (form) {
    const status = document.createElement("p");
    status.setAttribute("aria-live", "polite");
    status.className = "form-status";
    form.appendChild(status);

    form.addEventListener("submit", e => {
        e.preventDefault();
        status.textContent = "Thank you for your feedback!";
        form.reset();
    });
}

/* ==========================
   SCROLL REVEAL
   Elements are only hidden once JS is running, so
   content never stays invisible if something fails.
========================== */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    $$(".section > *, .feedback-section > *").forEach(el => {
        el.classList.add("hidden");
        observer.observe(el);
    });
}

/* ==========================
   CONTACT DIRECTORY SEARCH
========================== */

const dirSearch = $("#directorySearch");
const dirRows = $$(".directory-table tbody tr");
const dirEmpty = $(".directory-empty");

if (dirSearch && dirRows.length) {
    dirSearch.addEventListener("input", () => {
        const q = dirSearch.value.trim().toLowerCase();
        let shown = 0;

        dirRows.forEach(row => {
            const match = row.textContent.toLowerCase().includes(q);
            row.style.display = match ? "" : "none";
            if (match) shown++;
        });

        if (dirEmpty) dirEmpty.hidden = shown !== 0;
    });
}

/* =====================================================
   MULTI-PAGE NAVIGATION
   Shows one topic at a time instead of one long page.
   Sections are matched to pages by id or heading text,
   so index.html needs no changes. Old links like
   #billing or #costs still work.
===================================================== */

const PAGES = [
    { id: "care",      title: "Where to Get Care",   desc: "Primary care, urgent care, the ER, and how to choose between them." },
    { id: "bills",     title: "Medical Bills",       desc: "What's in a bill, why it costs so much, and how to read an EOB." },
    { id: "insurance", title: "Insurance",           desc: "Key terms, how coverage works, and options if you can't afford it." },
    { id: "afford",    title: "Paying for Care",     desc: "Financial assistance, payment plans, and what common care costs." },
    { id: "rights",    title: "Your Rights & FAQs",  desc: "Billing protections, questions to ask, and common questions." },
    { id: "resources", title: "Resources & Tips",    desc: "Local resources, student and elder tips, and sources." },
    { id: "contacts",  title: "Contacts Directory",  desc: "Billing offices and community libraries to call or email." }
];

const ID_TO_PAGE = {
    care: "care", compare: "care",
    billing: "bills", learn: "bills",
    insurance: "insurance",
    afford: "afford", situations: "afford", costs: "afford", costsmart: "afford",
    rights: "rights", rightsdetail: "rights", moreFaq: "rights", questions: "rights",
    resources: "resources", lifestages: "resources", sources: "resources",
    directory: "contacts"
};

const TITLE_TO_PAGE = {
    "where should i go for care?": "care",
    "healthcare decision helper": "care",
    "why are medical bills so high?": "bills",
    "eob vs medical bill": "bills",
    "understanding insurance": "insurance",
    "what if i can't afford insurance?": "insurance",
    "healthcare glossary": "insurance",
    "what if i can't afford care?": "afford",
    "understanding common costs": "afford",
    "frequently asked questions": "rights",
    "patient rights & protections": "rights",
    "local healthcare resource guide": "resources",
    "student & youth healthcare tips": "resources"
};

const pageOf = new Map();
let lastPage = "care";

$$("body > section").forEach(sec => {
    if (sec.classList.contains("hero") || sec.classList.contains("stats-section")) {
        pageOf.set(sec, "home");
        return;
    }
    if (sec.classList.contains("feedback-section")) {
        pageOf.set(sec, "all");
        return;
    }
    const heading = $(".section-title", sec);
    const title = heading ? clean(heading.textContent).replace(/\u2019/g, "'").toLowerCase() : "";
    const page = sec.dataset.page || ID_TO_PAGE[sec.id] || TITLE_TO_PAGE[title] || lastPage;
    pageOf.set(sec, page);
    lastPage = page;
});

/* Home page: a grid of links to every topic */
const homeSection = document.createElement("section");
homeSection.className = "section home-section";
homeSection.innerHTML = '<h2 class="section-title">Explore the Guide</h2><div class="home-grid"></div>';
PAGES.forEach(p => {
    const a = document.createElement("a");
    a.className = "home-card";
    a.href = "#" + p.id;
    const h = document.createElement("h3");
    h.textContent = p.title;
    const d = document.createElement("p");
    d.textContent = p.desc;
    a.append(h, d);
    $(".home-grid", homeSection).appendChild(a);
});
const statsEl = $(".stats-section");
if (statsEl) statsEl.after(homeSection); else document.body.prepend(homeSection);
pageOf.set(homeSection, "home");

/* Top navigation */
if (navLinks) {
    navLinks.textContent = "";
    [{ id: "home", title: "Home" }, ...PAGES].forEach(p => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#" + p.id;
        a.textContent = p.title;
        a.dataset.page = p.id;
        li.appendChild(a);
        navLinks.appendChild(li);
    });
}

const logo = $(".logo");
if (logo) {
    logo.style.cursor = "pointer";
    logo.addEventListener("click", () => { location.hash = "home"; });
}

/* Back bar shown on topic pages */
const pageBar = document.createElement("div");
pageBar.className = "page-bar";
$("header").after(pageBar);

const SITE_NAME = "Community Service Impact Project";

function showPage(pageId, sectionId) {
    pageOf.forEach((page, sec) => {
        sec.classList.toggle("page-hidden", !(page === pageId || page === "all"));
    });

    $$(".nav-links a").forEach(a => {
        a.toggleAttribute("aria-current", a.dataset.page === pageId);
    });

    const info = PAGES.find(p => p.id === pageId);
    pageBar.textContent = "";
    if (info) {
        const back = document.createElement("a");
        back.href = "#home";
        back.textContent = "\u2190 All topics";
        const name = document.createElement("strong");
        name.textContent = info.title;
        pageBar.append(back, name);
        pageBar.style.display = "flex";
        document.title = info.title + " | " + SITE_NAME;
    } else {
        pageBar.style.display = "none";
        document.title = SITE_NAME;
    }

    const target = sectionId ? document.getElementById(sectionId) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
}

function route() {
    const hash = decodeURIComponent(location.hash.replace("#", ""));
    if (!hash || hash === "home") return showPage("home");
    if (PAGES.some(p => p.id === hash)) return showPage(hash);

    const el = document.getElementById(hash);
    const sec = el && el.closest("body > section");
    if (sec && pageOf.has(sec)) return showPage(pageOf.get(sec), hash);
    showPage("home");
}

window.addEventListener("hashchange", route);
route();

