import React, { useEffect, useMemo, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  CONTENT  (source: Master Comprehensive Disclaimer, Terms of Use,  */
/*  Privacy Notice & Limitation of Liability – M/S VSB Studio)        */
/*  Block types: p (paragraph), ul (bullets), dl (term: text bullets) */
/* ------------------------------------------------------------------ */
const EFFECTIVE_DATE = "October 11, 2026";

const PARTS = [
    {
        id: "part-1",
        title: "Definitions and Interpretation",
        sections: [
            {
                blocks: [
                    {
                        type: "p",
                        text: "For the purposes of this Comprehensive Master Disclaimer, Terms of Use, Privacy Policy, and Limitation of Liability, the following legal definitions shall apply in full force and effect across all transactions, platform interactions, data processing activities, and contractual relationships:",
                    },
                    {
                        type: "dl",
                        items: [
                            ["Buyer", "a person who is registered as a user to access the Website and/or Mobile Application and buys or agrees to buy an Object from the Website and/or Mobile Application."],
                            ["Client / VSB Studio / We / Us / Our", "Varun Bhargava / VSB Studio (a partnership firm duly incorporated under the laws of India, having its principal place of business located at 104-107, 1st Floor, Square One District Centre, Saket, New Delhi – 110017), their respective employees, directors, officers, partners, agents, successors, and assigns."],
                            ["Description", "all the details, attributes, cataloguing, and specifications of an Object as set out on the Website and/or Mobile Application of VSB Studio and may include, without limitation: (a) for artworks: the name of the artist, title of the Object, signature of the artist, date of the Object (if any), surface, medium, dimensions, year, provenance, and any additional information related to the Object; (b) for jewellery, watches, and precious stones: any other features, weight, carat, purity, or physical/gemmological characteristics mentioned on the Website and/or Mobile Application."],
                            ["Developer / Service Provider", "Corewave Tech Private Limited, and their respective employees, directors, officers, agents, successors, and assigns. The term also includes all other developers, technology contractors, software architects, and service providers hired or engaged by the Client for the purpose of conducting or supporting the business of the Client."],
                            ["Object", "the artwork, jewellery, watches, loose precious stones, antiquities, collectibles, and other such articles offered by VSB Studio for sale either individually or collectively (as a single unit) through the Website and/or Mobile Application."],
                            ["Platform / Sites", "collectively, the website www.vsbstudio.com, the mobile application of VSB Studio, all other URLs or allied applications forming part thereof, administrative back-ends, APIs, and any associated digital services owned or operated by VSB Studio."],
                            ["User / You", "any person (natural or legal) who accesses, browses, registers on, or uses the Platform, including but not limited to Buyers, Sellers, bidders, visitors, and any member of the public."],
                            ["Data Principal", "the individual to whom the personal data relates, and where such individual is a child (under 18 years), includes the parent or lawful guardian of such child, and where such individual is a person with disability, includes the lawful guardian acting on her behalf."],
                            ["Data Fiduciary", "VSB Studio, which alone or in conjunction with other persons determines the purpose and means of processing of personal data."],
                            ["Data Processor", "any person or entity who processes personal data on behalf of VSB Studio (including Corewave Tech Private Limited, third-party hosting, logistics, payment, or verification providers)."],
                            ["Personal Data", "any data about an individual who is identifiable by or in relation to such data."],
                            ["Processing", "a wholly or partly automated operation or set of operations performed on digital personal data, including collection, recording, organisation, structuring, storage, adaptation, retrieval, use, alignment or combination, indexing, sharing, disclosure by transmission, dissemination or otherwise making available, restriction, erasure or destruction."],
                            ["Consent", "consent given by the Data Principal which is free, specific, informed, unconditional and unambiguous with a clear affirmative action, signifying agreement to the processing of her personal data for the specified purpose."],
                            ["Consent Manager", "a person registered with the Data Protection Board of India who acts as a single point of contact to enable a Data Principal to give, manage, review and withdraw her consent through an accessible, transparent and interoperable platform."],
                            ["Board / Data Protection Board", "the Data Protection Board of India established under Section 18 of the Digital Personal Data Protection Act, 2023."],
                            ["Data Protection Officer / DPO / Grievance Officer", "an individual appointed by VSB Studio who shall be the point of contact for grievance redressal and statutory compliance."],
                            ["Specified Purpose", "the purpose mentioned in the notice given by VSB Studio to the Data Principal in accordance with the DPDP Act and DPDP Rules."],
                            ["Child", "an individual who has not completed eighteen (18) years of age."],
                        ],
                    },
                ],
            },
        ],
    },
    {
        id: "part-2",
        title: " Terms and Conditions for Sale (Fixed-Price Objects)",
        intro:
            "These terms and conditions are applicable strictly to the sale of fixed-price Objects on the Website and/or Mobile Application of VSB Studio and not to auction works. For terms and conditions related to specific auctions, please check Part V below and the specific conditions for sale for that auction.",
        sections: [
            {
                heading: "2.1 General Commercial Terms & Object Location",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "The Object made available for sale on the Website and/or Mobile Application may not always be in the physical possession of VSB Studio and may be physically located anywhere in the world. The Buyer acknowledges this physical distribution and risk and agrees that it does not affect the validity or enforceability of the sale.",
                            "All Objects will be sold at the price listed and no discounts will be granted to the Buyer. The price listed does not include duties, customs, taxes, GST, statutory levies, shipping and handling, which will be charged as applicable and would depend on the physical location of the Object as well as the shipping address provided by the Buyer. The information provided during registration or amended at the time of finalizing a purchase shall be the final billing address and shipping address for delivery of the Object.",
                            "The Buyer is solely liable for any and all duties, customs, taxes, import/export tariffs, and other governmental levies that might be applicable on the purchase, and such charges shall be payable in addition to the listed price of the Object.",
                            "All invoices will be raised by VSB Studio based on the registration information provided by the Buyer or amended at the time of finalizing a purchase. Payments will be accepted only from the Buyer so registered.",
                        ],
                    },
                ],
            },
            {
                heading: "2.2 Order Acceptance, Cancellation Rights & Error Correction",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Placing an order on www.vsbstudio.com and/or the mobile application constitutes an irrevocable acceptance of the purchase. Unless rescinded/cancelled by VSB Studio within two (2) working days, such acceptance results in an enforceable contract of sale. The contract of sale is strictly between VSB Studio (acting as the agent of the seller) and the Buyer.",
                            "VSB Studio shall have the sole and absolute right to cancel any order at any time prior to the delivery of the Object, without assigning any reason whatsoever or incurring any liability to the Buyer.",
                            "VSB Studio / Varun Bhargava shall assume no responsibility or liability for any errors or omissions that may occur in the Description, pricing, images, or other content related to the Object. In the event of such an error, VSB Studio reserves the right to cancel the order by informing the Buyer in writing.",
                        ],
                    },
                ],
            },
            {
                heading: "2.3 Payment Timelines, Default, Storage, and Execution",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Once an order is placed, the Buyer is required to make full payment within seven (7) working days.",
                            "If VSB Studio does not receive full payment within seven (7) working days, VSB Studio reserves the right to cancel the order without prior notice.",
                            "Alternately, VSB Studio may, at its absolute discretion: (a) hold the Object for the Buyer and charge any and all storage and insurance costs; and/or (b) seek to commence legal proceedings (acting as the agent of the Seller) to ensure execution and specific performance of the contract of sale, and the Buyer shall be liable for all associated legal and storage costs. The Client also reserves its rights to initiate such legal proceedings against the Buyer directly.",
                        ],
                    },
                ],
            },
            {
                heading: "2.4 Delivery, Collection, Risk, and Title Transfer",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "The Object will be delivered/shipped once all necessary documentation requested by VSB Studio is completed and payment has been realized in full, including all additional applicable charges. Transit insurance costs will be included in such additional charges, unless specifically advised otherwise in writing by the Buyer.",
                            "If the Buyer chooses to collect the Object personally from VSB Studio, the Buyer must do so within two (2) weeks of VSB Studio receiving payment in full. If not so collected, storage and insurance costs will apply and will be determined at the complete discretion of VSB Studio.",
                            "Title and risk in the Object shall pass entirely to the Buyer upon delivery to the carrier/courier.",
                        ],
                    },
                ],
            },
            {
                heading: "2.5 Buyer Warranties, Discretion, Authenticity & Condition Reports",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "The Buyer warrants that all information submitted during registration or purchase is true, accurate, and complete, and agrees to pay all costs, charges, plus all applicable taxes, and to abide by all provisions prescribed in these terms and conditions.",
                            "VSB Studio is authorized by sellers to exercise complete discretion in: (a) the illustration and descriptions of Objects for viewing and sale; and (b) acceptance or rejection of orders received.",
                            "All Objects (other than jewellery, watches, and precious stones) displayed on the Platform are supported by an authenticity guarantee from the Seller. VSB Studio makes no independent representations or warranties regarding such authenticity.",
                            "VSB Studio is not obligated to provide any physical preview of the Object either before or after the sale and is in no way liable for its physical condition. Condition reports are provided strictly upon request and are based solely on information provided by the seller. They are statements of opinion and not guarantees.",
                        ],
                    },
                ],
            },
            {
                heading: "2.6 Cancellations, Returns, Refunds, and Exchange Rates",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Exclusive Remedy Clause: The Buyer may cancel a sale strictly within two (2) hours of the sale being completed, and only if the sale has not been processed by VSB Studio, by way of written communication. VSB Studio will accept returns of an Object and issue a refund ONLY IF the Object is delivered damaged AND VSB Studio is informed within twelve (12) hours of delivery with photographic evidence, AND VSB Studio is not able to arrange a replacement with the seller within seven (7) days.",
                            "THIS IS YOUR SOLE AND EXCLUSIVE REMEDY FOR ANY CLAIM RELATED TO A PURCHASED OBJECT.",
                            "All foreign currency exchange rates shall be determined by the Reserve Bank of India (RBI) reference rate applicable on the date of the Order, which may vary from time to time. Prices for individual Objects have been 'rounded off' and do not necessarily reflect the exact exchange rate used for calculating the invoiced price.",
                            "Registration Information: The Buyer warrants that all information furnished at registration is true and correct and any change will be updated and intimated to VSB Studio immediately. VSB Studio is entitled to act on such information and seek verifications. Registration may be suspended or cancelled if information is deemed inaccurate, and will be restored immediately on the Buyer furnishing information to the satisfaction of VSB Studio.",
                        ],
                    },
                ],
            },
        ],
    },
    {
        id: "part-3",
        title: " Disclaimer & Terms of Use (All Platform Users)",
        intro:
            "These terms govern your access to and use of www.vsbstudio.com, the Mobile Applications of VSB Studio, and all associated digital URLs owned and managed by VSB Studio (Saket, New Delhi). They form the entirety of any express or implied contract between VSB Studio and Platform Users.",
        sections: [
            {
                heading: "3.1 Modification of Terms",
                blocks: [{ type: "p", text: "VSB Studio reserves the right to change, modify, or update the terms, conditions, and notices under which the Platform is offered, including but not limited to charges associated with use. You are responsible for regularly reviewing these terms. Continued use of the Platform after changes constitutes binding acceptance of the modified terms." }],
            },
            {
                heading: "3.2 Personal and Non-Commercial Use Limitation",
                blocks: [{ type: "p", text: "You shall use the Platform in good faith and for essential intended purposes. Unless otherwise specified, the Platform is strictly for your personal and non-commercial use. You may not modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, transfer, or sell any information, software, products, or services obtained from the Platform." }],
            },
            {
                heading: "3.3 Links to Third-Party Sites",
                blocks: [{ type: "p", text: "The Platform may contain links to other websites ('Linked Sites'). Linked Sites are not under the control of VSB Studio, and VSB Studio is not responsible for the contents of any Linked Site, including any updates or links therein, or any changes to a Linked Site. Links are provided solely as a convenience, and inclusion does not imply endorsement by VSB Studio." }],
            },
            {
                heading: "3.4 No Unlawful or Prohibited Use",
                blocks: [{ type: "p", text: "As a condition of use, you warrant to VSB Studio that you will not use the Platform for any unlawful or prohibited purpose. You may not use the Platform in any manner that could damage, disable, overburden, or impair the Platform or interfere with any other party's use and enjoyment. Unauthorized access attempts to any part of the Platform or servers are strictly prohibited." }],
            },
            {
                heading: "3.5 Submissions & Compiled User Data",
                blocks: [{ type: "p", text: "VSB Studio does not claim ownership of materials you provide (including registration data, feedback, suggestions, posts) or post, upload, input or submit to the Platform or its associated services ('Submissions'). However, by providing Submissions, you grant VSB Studio and its affiliated companies a worldwide, royalty-free, perpetual, irrevocable, non-exclusive license to use Submissions in connection with operating their business. You agree that VSB Studio has the sole and exclusive right to use, transfer, or deal with compiled aggregated user data in any manner it deems fit." }],
            },
            {
                heading: "3.6 Software Available on the Platform",
                blocks: [{ type: "p", text: "Software downloadable from the Platform ('Software') is the copyrighted work of VSB Studio and/or its suppliers. VSB Studio grants a personal, non-transferable, non-exclusive, revocable license to use the Software for viewing and using the Platform in accordance with these Terms, and for no other purpose. Copying or reproducing Software to another server for further reproduction is expressly prohibited." }],
            },
            {
                heading: "3.7 Platform General Limited Liability Disclaimer",
                blocks: [
                    { type: "p", text: "The information, software, products, and services on the Sites may include inaccuracies or typographical errors. Periodic changes are added. VSB Studio and/or its suppliers may make improvements/changes at any time. Advice received via the Sites should not be relied upon for personal, legal, medical, or financial decisions and you should consult an appropriate professional for specific advice tailored to your situation." },
                    { type: "p", text: "VSB Studio and/or its suppliers make no representations about the suitability, reliability, availability, timeliness, and accuracy of the information, software, products, services, and graphics contained on the Sites for any purpose. All such items are provided 'AS IS' without warranty of any kind. VSB Studio and/or suppliers disclaim all warranties and conditions, including implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement." },
                    { type: "p", text: "In no event shall VSB Studio and/or its suppliers be liable for any direct, indirect, punitive, incidental, special, consequential damages or any damages whatsoever including, without limitation, damages for loss of use, data or profits, arising out of or in any way connected with the use or performance of the Sites, with the delay or inability to use the Sites or related services, the provision of or failure to provide services, or for any information, software, products, services and related graphics obtained through the Sites, whether based on contract, tort, negligence, strict liability or otherwise, even if VSB Studio or any of its suppliers has been advised of the possibility of damages. If you are dissatisfied with any portion of the Sites, or with any of these terms of use, your sole and exclusive remedy is to discontinue using the Sites." },
                ],
            },
            {
                heading: "3.8 Payments, Termination, Access Restriction & General Provisions",
                blocks: [
                    {
                        type: "dl",
                        items: [
                            ["Payments", "You agree to abide by all provisions prescribed in the order forms submitted by you for the purchase of any artworks and antiquities from the Platform. You warrant that all information you submit will be true and accurate (including your credit card number and expiration date), and you agree to pay all charges plus all applicable taxes. You authorize VSB Studio to charge your chosen payment method for such amounts."],
                            ["Termination", "VSB Studio reserves the right, in its sole discretion, to terminate your access to the Platform or any portion thereof at any time, without notice."],
                            ["Governing Law & Jurisdiction", "These terms are governed by the laws of India. You consent to the exclusive jurisdiction and venue of courts in New Delhi, India in all disputes arising out of or relating to Platform use."],
                            ["Severability & Entire Agreement", "If any part is invalid or unenforceable, it will be superseded by a valid provision matching original intent, and the remainder shall continue in effect. This forms the entire agreement between User and VSB Studio."],
                            ["Copyright & Trademarks", "All contents are copyright protected in favour of VSB Studio and/or suppliers. All trademarks and brand names are property of VSB Studio/suppliers. Rights not expressly granted are reserved."],
                        ],
                    },
                ],
            },
        ],
    },
    {
        id: "part-4",
        title: " Privacy Policy & DPDP Act Notice",
        intro:
            "This Privacy Notice is issued by M/s VSB Studio in compliance with the Digital Personal Data Protection Act, 2023 ('DPDP Act') and the Digital Personal Data Protection Rules, 2025 ('DPDP Rules'). We do not knowingly collect or solicit personal information from anyone under the age of 18 or knowingly allow such persons to register for the Websites. By visiting or using the Platform you agree to the practices set out in this Privacy Policy and acknowledge and consent to our collection, use, and sharing of your information as described herein.",
        sections: [
            {
                heading: "4.1 Lawful Basis for Processing Personal Data",
                blocks: [
                    {
                        type: "dl",
                        items: [
                            ["Consent (Section 6 DPDP Act)", "Processing based on free, specific, informed, unconditional, and unambiguous consent given by clear affirmative action."],
                            ["Legitimate Uses (Section 7 DPDP Act)", "Processing without consent for specified legitimate uses including: voluntary submission for specified purposes; compliance with law/judgments/court orders; responding to medical emergencies or public health threats/epidemics; disaster management/safety; employment purposes; or performance of State/statutory functions."],
                        ],
                    },
                ],
            },
            {
                heading: "4.2 Standalone Statutory Consent Notice (Section 5 DPDP Act & Rule 3 DPDP Rules)",
                blocks: [
                    { type: "p", text: "This standalone Consent Notice is provided in clear, simple language in English (and available in Eighth Schedule languages). The categories of Personal Data collected include:" },
                    {
                        type: "dl",
                        items: [
                            ["Identity & Contact Data", "Name, username, date of birth, gender, photographs, email, mobile number, postal/billing/shipping address."],
                            ["Financial & Transactional Data", "Bank account details, payment card details (SSL encrypted), purchase history, bids placed, auction records."],
                            ["Technical & Usage Data", "IP address, browser type, device identifiers, operating system, clickstream, cookies, session behavior."],
                            ["Profile, Verification & Communication Data", "Preferences, interests, KYC/government IDs, chat/email logs, call recordings."],
                        ],
                    },
                    { type: "p", text: "Specified Purposes: Account management, auction participation, transaction processing, billing/shipping fulfillment, legal/tax compliance, identity verification, security/fraud prevention, grievance redressal, and personalized service delivery. Optional marketing is strictly separated and requires distinct affirmative consent." },
                ],
            },
            {
                heading: "4.3 Data Principal Rights (Sections 11–14 DPDP Act)",
                blocks: [
                    {
                        type: "dl",
                        items: [
                            ["Right to Access (Section 11)", "Obtain a summary of personal data being processed and identities of Data Fiduciaries/Processors shared with."],
                            ["Correction, Completion, Updating & Erasure (Section 12)", "Right to correct inaccurate data or request deletion when purpose is served or consent withdrawn (unless retention is required by law)."],
                            ["Grievance Redressal (Section 13)", "Readily available internal grievance mechanism with response within 30 days (must be exhausted before approaching the Board)."],
                            ["Right to Nominate (Section 14)", "Right to nominate an individual to exercise rights in event of death or incapacity."],
                            ["Consent Withdrawal & Consent Manager Framework", "Users may withdraw consent easily via Platform settings or DPO contact. Consent Managers registered under Rule 4 become operational November 13, 2026."],
                        ],
                    },
                ],
            },
            {
                heading: "4.4 Data Principal Duties, Children's Data & Security Safeguards",
                blocks: [
                    {
                        type: "dl",
                        items: [
                            ["Data Principal Duties", "Comply with laws, refrain from impersonation, suppression of material facts, or registering frivolous grievances."],
                            ["Children's Data (Section 9)", "Verifiable parental/guardian consent required for children (<18 years). Zero tracking, behavioral monitoring, or targeted ads directed at children."],
                            ["Security Safeguards (Section 8(5))", "Technical measures including SSL encryption, data masking, access controls, activity logging, firewalls, and minimum 1-year log retention."],
                            ["72-Hour Breach Notification (Section 8(6))", "Immediate intimation to Board and affected Data Principals upon data breach, with comprehensive statutory report to Board within a reasonable time."],
                            ["Data Retention & 48-Hour Notice (Section 8(7))", "Data erased upon purpose completion or consent withdrawal, with prior notice to Data Principal where applicable."],
                            ["Data Processors, Cross-Border Transfers & Asset Sales", "Third-party sharing governed by valid contracts. Cross-border transfers permitted unless restricted by Central Government (Section 16). Asset transfers during corporate restructuring include privacy protections."],
                        ],
                    },
                ],
            },
            {
                heading: "Information We Collect & Use",
                blocks: [
                    {
                        type: "dl",
                        items: [
                            ["Websites", "You can visit our website anonymously, as we only track domain Internet addresses for trends and statistics without identifying individuals. To access features like newsletters or registration, you must provide contact details, identity information, town/city, email, personal preferences, interests, and third-party account info (e.g., Facebook / Instagram login). We collect this to deliver efficient, customized services. For auctions or purchases, we also gather billing/shipping addresses and credit/debit card details. We secure transmissions with SSL encryption, display only the last four card digits for confirmations, and share full details only with payment processors."],
                            ["Tracking & Cookies", "We automatically track site behavior data (e.g., referral/exit URLs, browser info, IP address, visited areas, used features) for internal research. We use cookies for page flow analysis, promotional measurement, trust/safety, browser/device identification, reduced password entry, and interest-based info. Session cookies expire at session end; you can decline them but may lose features. We may use web beacons from ad networks for anonymized auditing/reporting and targeted ads across sites."],
                            ["Email", "We send notices on auctions, events, and products based on your interests and bidding history. Emails may confirm opens/clicks. You may unsubscribe anytime via email footer links. Some emails are required for service use."],
                            ["Tell a Friend", "At the sender's request, VSB Studio will automatically send the recipient an email containing a link to VSB Studio's site with information about the sale or lot. VSB Studio will not initiate further contact with the recipient unless the recipient subscribes for extra services. VSB Studio does not accept responsibility for any third party's use (or misuse) of this service."],
                            ["Other Correspondence", "We may store emails, letters, or third-party correspondence about you in your file. We use information only as needed for products, services, and business administration, and do not sell, lease or give your personal information to any other company."],
                            ["Security", "Personal data is stored securely in internal IT systems, accessible only by authorized employees on a need-to-know basis. Employees sign confidentiality agreements. Servers feature firewalls, virus scanning, patches, vulnerability testing, backups, training, and audits. We verify your identity before granting access or making changes to your personally-identifying information."],
                        ],
                    },
                ],
            },
            {
                heading: "Sharing of Information",
                blocks: [
                    { type: "p", text: "We neither rent nor sell your personal information in personally identifiable form to anyone. We share it with third parties only as described below:" },
                    {
                        type: "dl",
                        items: [
                            ["Affiliated Businesses", "Where affiliated businesses or third-party websites sell items or provide services to you through the Websites, we share your personal information only to the extent we deem related to such transaction or service."],
                            ["Agents", "We employ other companies and people to perform tasks on our behalf (e.g., courier, email delivery, live chat support). Unless we inform you otherwise, they have no right to use the information beyond what is necessary for those tasks."],
                            ["User Profiles and Content", "Certain profile information (such as username and uploaded images) may be displayed to other users. Content you voluntarily disclose in a manner other users can view becomes publicly available and can be collected and used by others. We don't control third-party sites/services."],
                            ["Sale of Assets", "In a sale of assets, acquisition, or insolvency, customer information may be among the assets transferred to a third party."],
                            ["Legal and Protection", "We may release your personal information when we believe in good faith that release is necessary to comply with laws; enforce our conditions of use and other agreements; or protect the rights, property, or safety of VSB Studio, our employees, our users, or others. We may exchange information with other organizations (including governmental authorities) for fraud protection and credit risk reduction."],
                            ["With Your Consent", "Except as set forth in this Privacy Policy, your personal information may be shared with third parties only with your consent."],
                        ],
                    },
                ],
            },
            {
                heading: "Account Deletion, Amendments & Contact",
                blocks: [
                    { type: "p", text: "Account deletion: you may request deletion by email with the subject line “Please delete my account”. Deleted accounts are permanently removed and cannot be reactivated. Accounts with any past or present transactions cannot be deleted due to regulatory requirements, but can be deactivated (subject line “Please deactivate my account”) and reactivated later at your request." },
                    { type: "p", text: "Amendments: we may amend this Privacy Policy from time to time. Use of information we collect now is subject to the Privacy Policy in effect at the time such information is used. You are bound by any changes when you use the Websites." },
                ],
            },
        ],
    },
    {
        id: "part-5",
        title: " Auction Risks & Developer (Corewave Tech) Liability",
        intro:
            "This Part forms an integral mandatory component of Platform governance and the service agreement between VSB Studio ('Client') and Corewave Tech Private Limited ('Developer'), and governs all third parties and end-users that access the application.",
        sections: [
            {
                heading: "5.1 Real-Time Online Auction Assumption of Risk",
                blocks: [
                    { type: "p", text: "The Client and Platform Users expressly acknowledge, understand, and assume all technical risks associated with operating or participating in real-time online auctions:" },
                    {
                        type: "dl",
                        items: [
                            ["Network Latency", "Bids may be delayed, lost, corrupted, or mis-ordered due to internet congestion, mobile signal, wireless network conditions, or user device limits."],
                            ["Bid Sniping & Buffers", "Bids placed in final seconds/milliseconds may fail to process before auction closure due to system processing buffers. Success is not guaranteed."],
                            ["Timer Synchronization", "Discrepancies may occur between server, database, and user device clocks. Countdown timers on devices are approximate; official server time governs."],
                            ["Concurrent Bids & System Load", "Simultaneous bids may result in rejection of lower/equivalent bids. Peak traffic may cause temporary performance degradation."],
                        ],
                    },
                ],
            },
            {
                heading: "5.2 Developer Liability Allocation",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "5.2.1 Exclusion of Client Liability: To the maximum extent permitted by Indian law, the Client (VSB Studio) shall NOT under any circumstances be liable to the Developer, end-users, or third parties for indirect, incidental, consequential, special, exemplary, or punitive damages (including loss of profits, revenue, data, goodwill, or auction value).",
                            "5.2.2 No Liability for Third-Party Claims: The Client has ZERO liability for claims brought by end-users, bidders, or sellers regarding auction failures, missed bids, technical malfunctions, or user disputes. Such claims are the sole responsibility of the Developer.",
                            "5.2.3 One-Month Time Bar on Developer Claims: Any action or proceeding by the Developer against the Client must be brought within ONE (1) MONTH after the cause of action accrues, failing which it is PERMANENTLY BARRED.",
                            "5.2.4 Developer Warranties: Corewave Tech warrants that deliverables meet Statement of Work specifications, are free from material defects for 3 months post-delivery, and are developed professionally.",
                            "5.2.5 Developer Sole Responsibilities: Corewave Tech is solely responsible for technical performance, application security, third-party API integration, production server deployment, and correcting code errors at its own cost.",
                            "5.2.6 Third-Party APIs & Server Infrastructure: Corewave Tech assumes full responsibility for selecting, integrating, and maintaining third-party APIs and server environments. Client has zero liability for third-party downtime, server crashes, security breaches, or API deprecations.",
                        ],
                    },
                ],
            },
            {
                heading: "5.3 Full Indemnification by Developer",
                blocks: [
                    { type: "p", text: "Corewave Tech Private Limited agrees to defend, indemnify, and hold harmless the Client (Varun Bhargava / VSB Studio) from and against any and all claims, liabilities, losses, damages, costs, and expenses (including full legal fees on an indemnity basis) arising out of or connected with:" },
                    {
                        type: "ul",
                        items: [
                            "End-User Claims: technical malfunctions, missed/delayed bids, auction closure errors, data loss, security breaches, or privacy violations.",
                            "Third-Party Service & IP Claims: API failures, component downtime, or intellectual property infringement claims.",
                            "Regulatory Claims & Breach of Warranty: government fines/penalties or Developer warranty breaches.",
                            "Survival & Right to Counsel: indemnity obligations survive agreement termination indefinitely. Client has the right to counsel of choice at Developer's expense.",
                        ],
                    },
                ],
            },
            {
                heading: "5.4 Developer Errors & Omissions and End-User Disclaimers",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Developer assumes sole responsibility for identifying/correcting software bugs and bearing all re-development costs.",
                            "Client maintains no direct contractual or fiduciary relationship with public end-users regarding technical application performance.",
                            "The Platform application is provided strictly on an 'AS IS' and 'AS AVAILABLE' basis.",
                        ],
                    },
                ],
            },
        ],
    },
    {
        id: "part-6",
        title: " Governing Law & Dispute Resolution",
        sections: [
            {
                heading: "6.1 Governing Law, Jurisdiction, and Arbitration",
                blocks: [
                    { type: "p", text: "This Comprehensive Master Agreement shall be interpreted, construed, and governed by and in accordance with the laws of India. The courts of New Delhi, India shall have sole and exclusive jurisdiction over any legal disputes arising hereunder." },
                    { type: "p", text: "Dispute Resolution Procedure: Any dispute shall first be submitted to good-faith mediation. If unresolved, the dispute shall be adjudicated in terms of sections 26 and 28 of the DPDP Act by the Data Protection Board of India or under section 29 by the Appellate Authority, as the case may be. The jurisdiction governing any dispute or controversy shall be New Delhi, and the language shall be English." },
                ],
            },
            {
                heading: "6.2 Acknowledgment, Binding Effect, Severability & Contact Info",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Binding Effect: Accessing or using the Platform constitutes irrevocable acceptance of this Master Agreement, surviving agreement termination indefinitely.",
                            "Severability & Entire Agreement: Invalid provisions shall be superseded by enforceable provisions matching original intent, leaving remaining terms in full effect. This document constitutes the entire agreement between parties.",
                        ],
                    },
                    {
                        type: "dl",
                        items: [
                            ["Data Fiduciary / Client", "Varun Bhargava / VSB Studio"],
                            ["Address", "104-107, 1st Floor, Square One District Centre, Saket, New Delhi – 110017, India"],
                            ["Statutory Officer", "Data Protection Officer / Grievance Officer"],
                            ["Email & Phone", "—"],
                            ["Data Protection Board Portal", "https://dpbi.gov.in (Digital Complaint Portal)"],
                        ],
                    },
                ],
            },
        ],
    },
];

/* ------------------------------------------------------------------ */
/*  RENDERING HELPERS                                                  */
/* ------------------------------------------------------------------ */
const Block = ({ block }) => {
    if (block.type === "p") {
        return <p className="text-sm leading-relaxed text-gray-700">{block.text}</p>;
    }
    if (block.type === "ul") {
        return (
            <ul className="space-y-2.5">
                {block.items.map((t, i) => (
                    <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ffccc5]" />
                        <span>{t}</span>
                    </li>
                ))}
            </ul>
        );
    }
    return (
        <ul className="space-y-2.5">
            {block.items.map(([term, text], i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ffccc5]" />
                    <span>
                        <span className="font-semibold text-gray-900">{term}:</span> {text}
                    </span>
                </li>
            ))}
        </ul>
    );
};

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */
const Acknowledgment = ({ onAccept, onDecline }) => {
    const scrollRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const [reachedEnd, setReachedEnd] = useState(false);
    const [activePart, setActivePart] = useState(PARTS[0].id);
    const [agreed, setAgreed] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        const max = el.scrollHeight - el.clientHeight;
        const pct = max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 100;
        setProgress(pct);
        if (pct >= 98) setReachedEnd(true);

        // highlight the part currently at top of viewport
        let current = PARTS[0].id;
        for (const p of PARTS) {
            const node = el.querySelector(`#${p.id}`);
            if (node && node.offsetTop - el.offsetTop <= el.scrollTop + 80) current = p.id;
        }
        setActivePart(current);
    };

    useEffect(() => {
        handleScroll(); // handles short viewports where no scrolling is needed
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const jumpTo = (id) => {
        const el = scrollRef.current;
        const node = el?.querySelector(`#${id}`);
        if (el && node) el.scrollTo({ top: node.offsetTop - el.offsetTop - 8, behavior: "smooth" });
    };

    const canAccept = reachedEnd && agreed && !submitting;

    const handleAccept = async () => {
        if (!canAccept) return;
        setSubmitting(true);
        try {
            await onAccept?.({ acceptedAt: new Date().toISOString(), version: EFFECTIVE_DATE });
        } finally {
            setSubmitting(false);
        }
    };

    const toc = useMemo(() => PARTS.map((p) => ({ id: p.id, title: p.title })), []);

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-8">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-900">
                        M/s VSB Studio · Effective {EFFECTIVE_DATE}
                    </p>
                    <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                        MASTER COMPREHENSIVE DISCLAIMER, TERMS OF USE, PRIVACY NOTICE, AND LIMITATION OF LIABILITY
                    </h1>
                    <p className="mt-2 text-sm text-gray-600">
                        M/S VSB STUDIO (VANDANA BHARGAVA) | COMPREHENSIVE CONSOLIDATED DRAFT
                        EFFECTIVE DATE: OCTOBER 11, 2026
                    </p>
                </div>

                <div className="flex flex-col gap-6 lg:flex-row">
                    {/* Table of contents */}
                    <aside className="lg:sticky lg:top-6 lg:h-fit lg:w-64 lg:shrink-0">
                        <nav className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                            <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                                Contents
                            </p>
                            <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
                                {toc.map((t) => (
                                    <li key={t.id} className="shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => jumpTo(t.id)}
                                            className={`w-full whitespace-nowrap rounded-lg px-2.5 py-2 text-left text-xs font-medium transition lg:whitespace-normal ${activePart === t.id
                                                    ? "bg-indigo-50 text-gray-900"
                                                    : "text-gray-600 hover:bg-gray-50"
                                                }`}
                                        >
                                            {t.title}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </aside>

                    {/* Document */}
                    <main className="min-w-0 flex-1">
                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                            {/* progress bar */}
                            <div className="h-1 w-full bg-gray-100">
                                <div
                                    className="h-full bg-red-600 transition-all duration-150"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                            <div
                                ref={scrollRef}
                                onScroll={handleScroll}
                                className="relative h-[90vh] space-y-10 overflow-y-auto scrollbar-none px-5 py-6 sm:px-8"
                            >
                                {/* statutory notice */}
                                <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                                    <p className="text-xs font-bold uppercase tracking-wide text-amber-800">
                                        Statutory &amp; Contractual Notice
                                    </p>
                                    <p className="mt-1.5 text-xs leading-relaxed text-amber-900">
                                        THIS LEGAL INSTRUMENT IS A MASTER CONSOLIDATED AGREEMENT COMBINING ALL TERMS OF USE,
                                        SALE CONDITIONS, PRIVACY NOTICES, STATUTORY DIGITAL PERSONAL DATA PROTECTION ACT
                                        (DPDP ACT 2023 / DPDP RULES 2025) COMPLIANCES, AUCTION DISCLAIMERS, AND
                                        DEVELOPER/SERVICE PROVIDER LIABILITY ALLOCATIONS FOR M/S VSB STUDIO (VARUN BHARGAVA)
                                        AND COREWAVE TECH PRIVATE LIMITED. BY ACCESSING, BROWSING, REGISTERING ON, OR USING
                                        THE PLATFORM, ALL USERS, BUYERS, BIDDERS, SELLERS, AND DEVELOPERS ACKNOWLEDGE AND
                                        AGREE TO BE BOUND UNCONDITIONALLY BY ALL PROVISIONS HEREIN.
                                    </p>
                                </div>

                                {PARTS.map((part) => (
                                    <section key={part.id} id={part.id} className="scroll-mt-4 space-y-5">
                                        <h2 className="border-b border-gray-200 pb-2 text-lg font-bold text-gray-900">
                                            {part.title}
                                        </h2>
                                        {part.intro && (
                                            <p className="text-sm italic leading-relaxed text-gray-600">{part.intro}</p>
                                        )}
                                        {part.sections.map((s, i) => (
                                            <div key={i} className="space-y-3">
                                                {s.heading && (
                                                    <h3 className="text-sm font-semibold text-gray-900">{s.heading}</h3>
                                                )}
                                                {s.blocks.map((b, j) => (
                                                    <Block key={j} block={b} />
                                                ))}
                                            </div>
                                        ))}
                                    </section>
                                ))}

                                <p className="pt-2 text-center text-xs text-gray-400">— End of agreement —</p>
                            </div>
                        </div>

                        {/* Acceptance
            <div className="mt-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              {!reachedEnd && (
                <p className="mb-3 text-xs font-medium text-amber-700">
                  Scroll to the end of the agreement to enable acceptance ({progress}% read).
                </p>
              )}

              <label
                className={`flex items-start gap-3 text-sm ${
                  reachedEnd ? "cursor-pointer text-gray-800" : "cursor-not-allowed text-gray-400"
                }`}
              >
                <input
                  type="checkbox"
                  checked={agreed}
                  disabled={!reachedEnd}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span>
                  I have read, understood, and agree to be bound by the Terms of Use, Privacy Notice,
                  Auction Disclaimers, and Limitation of Liability of M/s VSB Studio, and I consent to
                  the processing of my personal data as described in the DPDP Act notice.
                </span>
              </label>

              <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => onDecline?.()}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={handleAccept}
                  disabled={!canAccept}
                  className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  {submitting ? "Saving…" : "I Accept"}
                </button>
              </div>
            </div> */}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Acknowledgment;