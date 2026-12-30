// DRAFT text. Fill every [bracket] and have a Kenyan advocate review before launch.
export const UPDATED = "30 December 2026";
const WHO = "[Registered company name], company number [number], of [physical address] (\"TalentBridge Africa\", \"we\"). Contact: [privacy email], [phone].";

export const POLICIES = {
  terms: {
    title: "Terms and Conditions",
    sections: [
      ["Who we are", [WHO]],
      ["What TalentBridge Africa does", ["TalentBridge Africa lets you register interest in language lessons, transcription, translation and data annotation work.", "We are not your employer. An account does not guarantee work, a client or any earnings."]],
      ["Your account", ["You must be 18 or older, give true information and keep your password private. One account per person."]],
      ["Acceptable use", ["Do not impersonate others, submit work that is not yours to submit, disclose client material, or try to break or overload the service."]],
      ["Work and payment", ["The rate, deadline and ownership terms of each task are agreed in writing before you start.", "Payouts go to the method you choose. You are responsible for your own taxes unless the law requires us to deduct them."]],
      ["Fees", ["Creating an account is free. If a fee is ever offered, the amount and what it covers are shown before you pay. See the Refund Policy."]],
      ["Ending your account", ["You can delete your account at any time. We may suspend an account that breaks these terms, and will tell you why."]],
      ["Liability", ["Nothing in these terms removes rights you have under Kenyan consumer protection law or limits liability that cannot legally be limited."]],
      ["Changes, law and disputes", ["We will tell you about important changes before they apply. Kenyan law governs these terms. Contact us first; unresolved disputes go to the courts of Kenya."]],
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      ["Data controller", [WHO, "ODPC registration number: [number]."]],
      ["What we collect", ["Name, email, country, password (stored only as a hash), type of work, payout method and details (encrypted), your consent choices and their date.", "If you pay a fee: amount, currency, payment references and status. Your name and email are sent to IntaSend, and you enter payment details on IntaSend's page. Our server may also process your IP address to prevent abuse."]],
      ["Why and on what basis", ["To run your account and pay you (performance of a contract).", "To keep the service secure (legitimate interests).", "To keep financial records (legal obligation).", "To share your profile with clients or send marketing (your consent, which is optional and can be withdrawn)."]],
      ["If you do not give data", ["Account and payout details are needed to open an account. Optional consents are not."]],
      ["Who receives it", ["Our hosting and database providers: [names and countries]. IntaSend and the mobile network or bank you pay with, for fee payments. Banks or PayPal, for payouts. Clients, only with your consent. Authorities, when the law requires it."]],
      ["Transfers outside Kenya", ["Clients in the USA and some providers are outside Kenya. We transfer data only with safeguards or another basis allowed by the Data Protection Act, 2019. Safeguards used: [describe]."]],
      ["How long we keep it", ["Account data: until you delete your account, or [24] months without use. Payment records: 5 years. Backups: up to [30] days."]],
      ["Your rights", ["You may be informed, access, correct, delete, object, restrict, move your data and withdraw consent.", "Download or delete your data, and change consent, under My account. For other requests email [privacy email].", "We respond to access requests within 7 days; correction, erasure and objection within 14 days; portability within 30 days."]],
      ["Users outside Kenya", ["If you live in Uganda, Tanzania or Rwanda, the data protection law of your country may also apply, and you may complain to its data protection authority."]],
      ["Complaints", ["Contact us first if you wish. You may also complain to the Office of the Data Protection Commissioner (www.odpc.go.ke)."]],
    ],
  },
  "data-protection": {
    title: "Data Protection Policy",
    sections: [
      ["Scope", ["This applies to everyone at TalentBridge Africa, and to contractors and providers who handle personal data for us."]],
      ["Principles", ["We process data lawfully, fairly and transparently, for stated purposes only, collect the minimum needed, keep it accurate, and keep it no longer than necessary."]],
      ["Responsibility", ["Our data protection lead is [name, email]. Staff must be trained and sign a confidentiality agreement."]],
      ["Security", ["Passwords are hashed, payout details are encrypted, sign-in uses a protected cookie and repeated attempts are limited. Production access requires HTTPS, individual accounts and least privilege."]],
      ["Requests and complaints", ["Every request is logged, identity is checked, and it is answered within the time limits in the Privacy Policy."]],
      ["Breaches", ["Report a suspected breach to the lead immediately. Where there is a real risk of harm, we notify the Data Commissioner within 72 hours and affected people in writing as soon as practical."]],
      ["Providers and transfers", ["We use a written data processing agreement and check safeguards before data leaves Kenya."]],
      ["Retention schedule", ["Account data: to provide the service, until deletion or [24] months inactive. Payment records: tax and accounting, 5 years. Backups: recovery, [30] days.", "We review retained data every [6] months and delete or anonymise what is no longer needed."]],
      ["Children and review", ["The service is for adults only. This policy is reviewed at least once a year and before any new use of data."]],
    ],
  },
  refunds: {
    title: "Refund Policy",
    sections: [
      ["Current position", ["Creating an account is free."]],
      ["If a fee is charged", ["You can ask for a full refund within [14] days if we have not provided the service described, or at any time if you were charged twice or in error.", "Email [support email] with your payment reference. Approved refunds are returned to the way you paid within [7] days.", "This does not limit your rights under Kenyan law."]],
    ],
  },
  cookies: {
    title: "Cookie Policy",
    sections: [
      ["What we use", ["One essential cookie named \"session\" keeps you logged in for up to 7 days. We set no advertising or analytics cookies."]],
      ["Fonts", ["Pages load a font from Google Fonts, so your browser sends Google your IP address."]],
    ],
  },
};
