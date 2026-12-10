// Curated checklists for your most-asked services. These are served instantly,
// cost nothing, and don't depend on the AI. REVIEW AND EDIT them against the
// official sources before launch; rules change and vary by state.
const g = (name, ...items) => ({ name, items: items.map(([doc, note = ""]) => ({ doc, note })) });

export const CHECKLISTS = [
  {
    match: ["pan card", "new pan", "apply pan", "pan application"],
    title: "New PAN card",
    summary: "Documents commonly needed to apply for a PAN as an individual.",
    groups: [
      g("Identity proof (any one)", ["Aadhaar card"], ["Voter ID"], ["Passport"], ["Driving licence"]),
      g("Address proof (any one)", ["Aadhaar card"], ["Recent utility bill", "Usually within the last 3 months"], ["Bank statement or passbook"]),
      g("Date of birth proof (any one)", ["Birth certificate"], ["School leaving / matriculation certificate"], ["Aadhaar card"]),
      g("Other", ["Recent passport-size photograph", "If the route you use requires one"], ["Active mobile number", "For verification messages"]),
    ],
    tips: ["Your name and date of birth should match across all documents.", "Aadhaar-linked e-KYC is usually the quickest route when available."],
  },
  {
    match: ["udyam", "msme registration", "udyog aadhaar"],
    title: "Udyam (MSME) registration",
    summary: "Details and documents typically needed to register a micro, small or medium enterprise.",
    groups: [
      g("Owner / authorised person", ["Aadhaar number of the proprietor, partner or director", "Linked to an active mobile number"], ["PAN of the person or entity"]),
      g("Business details", ["Business name and address"], ["Type of organisation and date of starting"], ["Main business activity / NIC code"], ["Number of employees"]),
      g("Financial details", ["Bank account number and IFSC"], ["GSTIN, if you are GST-registered"], ["Investment and turnover figures", "Usually self-declared; use your latest records"]),
    ],
    tips: ["Keep your mobile number handy to receive verification messages. Never share OTPs with anyone.", "Confirm any charges with our team before you pay anyone."],
  },
  {
    match: ["passport"],
    title: "Passport application / renewal",
    summary: "Common documents for a new or renewed Indian passport. Exact requirements depend on your case.",
    groups: [
      g("Identity & address (any as accepted)", ["Aadhaar card"], ["Voter ID"], ["PAN card"], ["Recent utility bill, bank passbook or rental agreement", "For address proof"]),
      g("Date of birth proof", ["Birth certificate"], ["School leaving / matriculation certificate"]),
      g("For renewal or re-issue", ["Existing passport (original + photocopy of first and last pages)"], ["ECR / non-ECR page, if applicable"]),
      g("Appointment day", ["Appointment confirmation / ARN"], ["Originals of all documents you uploaded"]),
    ],
    tips: ["Names and birth details must match exactly across documents.", "Minors, name changes and Tatkal cases may need extra documents."],
  },
  {
    match: ["birth certificate", "birth registration"],
    title: "Birth certificate",
    summary: "Documents commonly requested for registering a birth. Rules vary by state and municipality.",
    groups: [
      g("Proof of birth", ["Hospital / nursing-home birth record or discharge summary"]),
      g("Parents' documents", ["Aadhaar or other ID of both parents"], ["Address proof of the parents"], ["Marriage certificate", "Asked for in some states"]),
      g("If registering late", ["Affidavit / declaration", "Format varies by state"], ["Additional proof as asked by the local registrar"]),
    ],
    tips: ["Late registration usually needs more paperwork and an order from the competent authority."],
  },
  {
    match: ["income certificate"],
    title: "Income certificate",
    summary: "Typical documents for an income certificate. State rules differ, so confirm locally.",
    groups: [
      g("Identity & address", ["Aadhaar card"], ["Ration card or address proof"]),
      g("Income evidence", ["Salary slips / Form 16", "If salaried"], ["Self-declaration or affidavit of income", "Common for self-employed or farmers"]),
      g("Other", ["Recent passport-size photograph"], ["Application form from your state portal / office"]),
    ],
    tips: ["Validity and format differ by state. Ask which office issues it for your purpose."],
  },
];
