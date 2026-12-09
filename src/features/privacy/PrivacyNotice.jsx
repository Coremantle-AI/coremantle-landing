// Privacy Notice body. Each clause is a numbered LegalSection; the copy is
// the legal text verbatim - change it only with sign-off.

function LegalSection({ n, title, children }) {
  return (
    <section>
      <h2>
        <span className="n">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function PrivacyNotice() {
  return (
    <div className="legal-body">
      <p className="legal-meta">
        Version 1.1 · Effective Date: December 2026 · Last Reviewed: December 2026
      </p>
      <LegalSection n="01" title="Purpose">
        <p>
          Coremantle Private Limited (“Coremantle,” “we,” “us,” or “our”) provides AI data annotation, dataset creation, and Indian‑language data services. We are committed to protecting the privacy and personal data of our customers, employees, job applicants, contributors, business partners, website visitors, and other stakeholders. This Privacy Notice explains how we collect, use, store, disclose, and protect personal data, in accordance with the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025 (together, “DPDPA”) as our primary applicable law, and the EU General Data Protection Regulation (“GDPR”) where relevant to our international stakeholders.
        </p>
        <p>
          Where Coremantle processes personal data on behalf of a client under a signed Data Processing Agreement (for example, annotation datasets a client supplies to us), Coremantle acts as a Data Processor, and that engagement is governed by the client’s own instructions and privacy notice, not this document. If you are an individual whose data appears in such a dataset, please direct your requests to the client concerned; we will assist the client in responding.
        </p>
        <p>
          This Notice is available in English. On request, we will provide it in any language listed in the Eighth Schedule to the Constitution of India, using the contact details in Section 18.
        </p>
      </LegalSection>
      <LegalSection n="02" title="Scope">
        <p>This Privacy Notice applies to:</p>
        <ul>
          <li>Customers and prospective customers</li>
          <li>Employees and former employees</li>
          <li>Job applicants</li>
          <li>Contributors, annotators, consultants, and contractors</li>
          <li>Business partners and vendors</li>
          <li>Website visitors</li>
          <li>Event participants</li>
          <li>Individuals who otherwise communicate with Coremantle</li>
        </ul>
      </LegalSection>
      <LegalSection n="03" title="Information We Collect">
        <h3>3.1 Customer Information</h3>
        <ul>
          <li>Name, company name, job title, business address, email address, phone number</li>
          <li>Payment and billing details</li>
          <li>Government identification, where legally required</li>
          <li>Communication records and contractual information</li>
          <li>Service usage information</li>
        </ul>
        <h3>3.2 Employee Information</h3>
        <ul>
          <li>Personal identification details, employee ID, date of birth, contact information</li>
          <li>Educational qualifications and employment history</li>
          <li>Background verification information and government‑issued identification</li>
          <li>Bank account, salary, payroll, and tax information</li>
          <li>Attendance, performance review, and training records</li>
          <li>Emergency contacts and, where required by law, medical information</li>
          <li>System access logs and device/network usage information</li>
        </ul>
        <h3>3.3 Job Applicant Information</h3>
        <ul>
          <li>Resume/CV, employment history, educational qualifications, references</li>
          <li>Interview notes and assessment results</li>
          <li>Background verification information, where consented</li>
        </ul>
        <h3>3.4 Website Visitor Information</h3>
        <ul>
          <li>IP address, browser type, device information, operating system</li>
          <li>Approximate geographic location, pages visited, date/time of visit, referral source</li>
          <li>Cookies, similar technologies, and website usage analytics</li>
        </ul>
        <h3>3.5 Business Partner Information</h3>
        <ul>
          <li>Contact details and company information</li>
          <li>Banking information and tax registration details</li>
          <li>Contract information and communication records</li>
        </ul>
        <h3>3.6 Contributor and Annotator Information</h3>
        <ul>
          <li>Name, contact details, and languages known</li>
          <li>Government‑issued identification and tax details for identity verification and payment, where required</li>
          <li>Bank or payment account details</li>
          <li>Task, quality, and productivity records, and platform access logs</li>
          <li>Voice recordings, written text, or other content you create for a project, where the project requires it and you have agreed to it</li>
          <li>Signed contributor agreements, confidentiality undertakings, and consent records</li>
        </ul>
      </LegalSection>
      <LegalSection n="04" title="How We Collect Information">
        <p>
          We collect personal data through direct interactions, website forms, email communications, employment applications, recruitment agencies, contributor onboarding, business contracts, cookies, analytics tools, security systems, publicly available sources, and third‑party service providers. Where we collect personal data based on consent, we give you a notice that lists the data and the purpose before or at the time we ask for consent.
        </p>
      </LegalSection>
      <LegalSection n="05" title="Purpose of Processing">
        <h3>5.1 Customer Data</h3>
        <ul>
          <li>Manage customer relationships and respond to inquiries</li>
          <li>Process payments and improve services</li>
          <li>Meet legal obligations and prevent fraud</li>
        </ul>
        <h3>5.2 Employee Data</h3>
        <ul>
          <li>Recruitment and employment administration</li>
          <li>Payroll and benefits administration</li>
          <li>Performance management, training, and workforce planning</li>
          <li>Regulatory compliance, information security, and business continuity</li>
        </ul>
        <h3>5.3 Website Visitors</h3>
        <ul>
          <li>Operate and secure the website; improve user experience</li>
          <li>Analyze website performance and respond to requests</li>
          <li>Marketing communications, only where consent has been provided</li>
        </ul>
        <h3>5.4 Contributors and Annotators</h3>
        <ul>
          <li>Onboard, verify, and train contributors</li>
          <li>Assign tasks, review quality, and pay for completed work</li>
          <li>Create and deliver datasets to clients, using contributed content only for the purposes you agreed to</li>
          <li>Meet legal, tax, and contractual obligations, and protect the security of client data</li>
        </ul>
        <h3>5.5 Job Applicants</h3>
        <ul>
          <li>Assess applications, conduct interviews, and verify backgrounds where you have consented</li>
          <li>Communicate with you about the recruitment process</li>
        </ul>
        <h3>5.6 Business Partners and Vendors</h3>
        <ul>
          <li>Manage contracts, payments, and communications</li>
          <li>Carry out vendor due diligence and security assessments</li>
          <li>Meet legal, tax, and audit obligations</li>
        </ul>
        <p>
          We do not use personal data to make any solely automated decision that produces a legal or similarly significant effect on an individual.
        </p>
      </LegalSection>
      <LegalSection n="06" title="Legal Basis for Processing">
        <p>
          Under the DPDPA, we process personal data only on one of two grounds: your consent for a specified purpose, or a “legitimate use” recognised by Section 7 of the Act. Legitimate uses include a request you have voluntarily made, the employment relationship, compliance with law or a court order, and responding to a medical emergency.
        </p>
        <p>
          Where the GDPR applies, we rely on one or more of: consent; performance of a contract; compliance with a legal obligation; legitimate interests, balanced against individual rights; protection of vital interests; or public interest. Legitimate interests is a GDPR basis only and is not used for processing governed by the DPDPA.
        </p>
      </LegalSection>
      <LegalSection n="07" title="Cookies">
        <p>
          Our website uses cookies and similar technologies to maintain website functionality, remember user preferences, analyze website traffic, improve user experience, support security, and measure marketing effectiveness. You may control cookies through your browser settings; disabling certain cookies may affect website functionality. We present a cookie consent banner and activate non‑essential analytics and marketing cookies only after consent. You can change your choice at any time through the cookie settings link on our website.
        </p>
      </LegalSection>
      <LegalSection n="08" title="Sharing of Personal Information">
        <p>
          We do not sell personal data. We may share personal data with group companies, professional advisors, auditors, payroll providers, cloud and IT service providers, recruitment partners, banks, government authorities where legally required, regulatory bodies, and law enforcement agencies. We share data only under contract and strictly for the purposes described in this Notice. Our Data Processors must protect personal data with safeguards at least as strong as ours and must delete or return it when the contract ends.
        </p>
        <p>
          For security reasons, we do not publish the identities of specific vendors or the precise locations of our infrastructure on this page; this information is available to clients under a signed Data Processing Agreement, and to regulators or auditors on lawful request. If Coremantle is involved in a merger, acquisition, or asset sale, personal data may be transferred as part of that transaction, subject to this Notice or a materially similar one.
        </p>
      </LegalSection>
      <LegalSection n="09" title="International Transfers">
        <p>
          Coremantle primarily stores and processes personal data within India. Where personal data is transferred outside the country of collection, for example to certain analytics, email, or language‑processing providers, we implement appropriate contractual and technical safeguards in accordance with applicable data protection laws. We do not transfer personal data to any country or territory that the Government of India has restricted under Section 16 of the DPDPA.
        </p>
        <p>
          For security reasons, specific data-centre locations and provider names are not published here; this information can be made available under a signed confidentiality or Data Processing Agreement. If you are located in the EEA, we transfer personal data outside the EEA only where an adequate safeguard, such as Standard Contractual Clauses or an adequacy decision, is in place.
        </p>
      </LegalSection>
      <LegalSection n="10" title="Information Security">
        <p>
          Coremantle implements appropriate technical and organizational safeguards, including access controls, encryption, multi‑factor authentication, secure network architecture, security monitoring, endpoint protection, vulnerability management, secure software development practices, employee awareness training, physical security controls, and backup and disaster recovery procedures. We keep logs of access to personal data for at least one year, to detect and investigate unauthorised access, as required by the DPDP Rules and the directions of CERT‑In.
        </p>
      </LegalSection>
      <LegalSection n="11" title="Data Retention">
        <p>
          Personal data is retained only for as long as necessary to fulfil business purposes, meet contractual obligations, comply with legal and regulatory requirements, resolve disputes, and enforce agreements. When you withdraw consent, or the purpose is no longer being served, we erase the personal data unless the law requires us to keep it. Following the applicable retention period, personal data is securely deleted, anonymized, or destroyed. As a general guide:
        </p>
        <ul>
          <li>Website enquiry data: up to 24 months from the last interaction, unless a contractual relationship begins</li>
          <li>Job application data: up to 12 months, unless applicable law requires otherwise</li>
          <li>Employee data: for the duration of employment and any legally mandated period thereafter</li>
          <li>Contributor data: for the duration of the engagement and any legally mandated period thereafter, such as for tax and payment records</li>
          <li>Access and security logs: at least one year</li>
        </ul>
      </LegalSection>
      <LegalSection n="12" title="Individual Rights">
        <p>Subject to applicable law, individuals have the following rights as Data Principals under the DPDPA:</p>
        <table className="legal-table">
          <thead><tr><th>Right</th><th>What it means</th></tr></thead>
          <tbody>
            <tr>
              <td>Right to Access</td>
              <td>Confirm whether we process your personal data and obtain a summary of it, the processing activities, and the other Data Fiduciaries and Data Processors we have shared it with.</td>
            </tr>
            <tr>
              <td>Right to Correction, Completion, Updating &amp; Erasure</td>
              <td>Ask us to correct inaccurate or misleading data, complete incomplete data, update data, or erase data we no longer need or have a lawful basis to keep.</td>
            </tr>
            <tr>
              <td>Right to Grievance Redressal</td>
              <td>
                Raise a complaint about how your data is handled and receive a response before escalating to the Data Protection Board of India.
              </td>
            </tr>
            <tr>
              <td>Right to Nominate</td>
              <td>Nominate another individual to exercise your rights on your behalf in the event of death or incapacity.</td>
            </tr>
            <tr>
              <td>Right to Withdraw Consent</td>
              <td>Withdraw consent at any time, as easily as it was given, without affecting processing already carried out.</td>
            </tr>
          </tbody>
        </table>
        <p>
          If the GDPR applies to you, you additionally have the right to data portability, the right to restrict processing, the right to object to processing based on legitimate interests or for direct marketing, and the right to lodge a complaint with your local supervisory authority.
        </p>
      </LegalSection>
      <LegalSection n="13" title="How to Exercise Your Rights">
        <p>
          You may submit a request using the contact details in Section 18, or through a Consent Manager registered with the Data Protection Board of India. Please include your name, contact details, and the right you wish to exercise.
        </p>
        <ul>
          <li><strong>Identity check:</strong> we may ask for information to confirm your identity, and will use it only for that purpose.</li>
          <li><strong>Response time:</strong> we will acknowledge your request promptly and respond within 30 days. Grievances will be resolved within 90 days at most, as permitted under the DPDP Rules.</li>
          <li><strong>Nomination:</strong> you may nominate a person by writing to the Grievance Officer with the nominee’s name and contact details.</li>
          <li><strong>Escalation:</strong> if you are not satisfied with our response to a grievance, you may complain to the Data Protection Board of India. You must first use our grievance process before approaching the Board.</li>
        </ul>
      </LegalSection>
      <LegalSection n="14" title="Employee Monitoring">
        <p>
          Coremantle may monitor the use of company systems, devices, networks, email, and other information assets for information security, regulatory compliance, business continuity, fraud prevention, protection of company assets, and investigation of security incidents. Monitoring is conducted in accordance with applicable law and internal company policy, and employees are notified of monitoring practices separately.
        </p>
      </LegalSection>
      <LegalSection n="15" title="Children’s Privacy">
        <p>
          Our services and website are not intended for individuals under the age of 18. We do not knowingly process personal data of anyone under 18 without the verifiable consent of a parent or lawful guardian, as required by the DPDPA, and we do not track, monitor the behaviour of, or target advertising at children. The same applies to persons with a disability who have a lawful guardian. If you believe a child has provided us with personal data, please contact us so we can delete it.
        </p>
      </LegalSection>
      <LegalSection n="16" title="Third‑Party Websites">
        <p>
          Our website may contain links to external websites. Coremantle is not responsible for the privacy practices or content of third‑party websites, and we encourage you to review their privacy notices before providing personal data.
        </p>
      </LegalSection>
      <LegalSection n="17" title="Data Breach Management">
        <p>
          In the event of a personal data breach, Coremantle will investigate the incident, contain and remediate the issue, assess potential risks, and implement corrective actions. We will:
        </p>
        <ul>
          <li>Inform affected individuals without delay, in plain language, describing the breach, its likely consequences, the steps we have taken, the steps you can take to protect yourself, and whom to contact</li>
          <li>Inform the Data Protection Board of India without delay, and send a detailed report within 72 hours of becoming aware of the breach, or a longer period the Board allows</li>
          <li>Report cyber security incidents to CERT‑In within 6 hours of noticing them</li>
          <li>Where the GDPR applies, notify the relevant supervisory authority within 72 hours of becoming aware of the breach where feasible</li>
        </ul>
      </LegalSection>
      <LegalSection n="18" title="Contact Information">
        <p>For questions regarding this Privacy Notice, or to exercise applicable privacy rights, please contact:</p>
        <ul className="legal-contact">
          <li><strong>Data Protection Officer</strong><a href="mailto:dpo@coremantle.ai">dpo@coremantle.ai</a></li>
          <li>
            <strong>Grievance Officer (data protection matters)</strong>
            <a href="mailto:grievance@coremantle.ai">grievance@coremantle.ai</a>
          </li>
          <li>
            <strong>Registered Office</strong>
            Coremantle Private Limited, 3rd Floor, 334, Sector 2, 27th Main, HSR Layout, Bengaluru, 560102
          </li>
        </ul>
      </LegalSection>
      <LegalSection n="19" title="Changes to This Privacy Notice">
        <p>
          This Privacy Notice may be updated periodically to reflect changes in our practices, our services, or applicable law. Material changes will be communicated through appropriate channels, including updates on our website with a revised “Last Reviewed” date. Where a change affects processing based on your consent, we will give you a new notice and, where required, ask for your consent again.
        </p>
      </LegalSection>
      <LegalSection n="20" title="Consent">
        <p>
          Where we rely on consent, we ask for it separately for each specified purpose, through a clear affirmative action such as ticking an unticked box or clicking an “I agree” button. Your consent is free, specific, informed, unconditional, and unambiguous, and covers only the personal data needed for that purpose. Visiting our website or reading this Notice does not by itself count as consent.
        </p>
        <p>
          You may withdraw consent at any time, as easily as you gave it, using the contact details in Section 18 or the link provided where you gave consent. After withdrawal, we and our Data Processors will stop processing that data within a reasonable time, unless the law requires or permits us to continue. Withdrawal does not affect processing carried out before it.
        </p>
      </LegalSection>

    </div>
  );
}
