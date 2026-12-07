export interface PolicySubsection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PolicySection {
  id: string;
  number: string;
  title: string;
  summary?: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: PolicySubsection[];
  /**
   * Internal verification notes marking legal or technical details that
   * must be confirmed with the AL ABAYA engineering and legal team prior
   * to final Google Play Store submission. Never rendered to public users.
   */
  requiresConfirmation?: string[];
}

export const POLICY_META = {
  brandName: 'AL ABAYA',
  title: 'Privacy Policy',
  lastUpdated: 'December 7, 2026', // Requires Confirmation: Verify exact effective/publication date before Play Store submission
  supportEmail: 'supportalabaya@gmail.com',
  scopeLabel: 'AL ABAYA Customer App & AL ABAYA Seller App',
  intro:
    'AL ABAYA respects your privacy and is committed to handling personal information with clarity and care. This Privacy Policy explains how information is collected, used, stored, and managed across our fashion and abaya e-commerce platform, including both the AL ABAYA Customer App and the AL ABAYA Seller App.',
};

export const POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    number: '01',
    title: 'Introduction',
    paragraphs: [
      'This Privacy Policy applies to the AL ABAYA mobile applications and related online services operated under the AL ABAYA brand, specifically the AL ABAYA Customer App (for shoppers browsing and purchasing abayas and modest fashion items) and the AL ABAYA Seller App (for boutique owners and merchants managing storefronts, listings, orders, and payouts).',
      'By creating an account, browsing products, placing orders, listing merchandise, or otherwise using either AL ABAYA application, you acknowledge the practices described in this Privacy Policy. If you do not agree with these practices, please discontinue use of the applications or contact us with your questions.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm the registered legal entity name, business registration number (if applicable), and physical business address of AL ABAYA.',
      'Requires Confirmation: Confirm the exact effective / last-updated date for Google Play Store listing alignment.',
    ],
  },
  {
    id: 'information-we-collect',
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'We collect information that you provide directly when registering, updating your profile, placing or fulfilling orders, or contacting customer support, as well as technical and operational records generated as you interact with our applications.',
      'The specific categories of information collected depend on whether you use the AL ABAYA Customer App, the AL ABAYA Seller App, or both.',
    ],
    bullets: [
      'Identity and account authentication details processed through Firebase Authentication.',
      'Profile and contact information stored in our Cloud Firestore database.',
      'Customer shopping, wishlist, cart, and order history records.',
      'Seller storefront, catalog, commission, and payout records.',
      'Delivery address details and order fulfillment communications.',
      'Support inquiries sent to our official support email or through in-app support channels.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm whether phone numbers, OTP verification, or social sign-in providers (such as Google or Apple Sign-In) are enabled in Firebase Authentication.',
      'Requires Confirmation: Confirm whether users can upload profile avatars, product photos, or review images to Firebase Storage or another media service.',
    ],
  },
  {
    id: 'account-and-profile-information',
    number: '03',
    title: 'Account and Profile Information',
    paragraphs: [
      'Both the AL ABAYA Customer App and the AL ABAYA Seller App rely on Firebase Authentication to authenticate users and manage account sign-in sessions, alongside Cloud Firestore to store structured account and profile records.',
      'When you register or sign in, we process the credentials and identifiers required to authenticate your account and associate your activity with the correct user role (Customer or Seller).',
    ],
    bullets: [
      'Account credentials and authentication identifiers (such as email address and Firebase User ID).',
      'Display name, contact details, and profile preferences you choose to save.',
      'Account role, verification status, and timestamps indicating when an account was created or updated.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm exact required vs. optional registration fields for Customer and Seller profiles (e.g., full name, phone number, gender/size preferences).',
    ],
  },
  {
    id: 'customer-app-information',
    number: '04',
    title: 'Customer App Information',
    paragraphs: [
      'When you use the AL ABAYA Customer App to browse modest fashion collections and purchase items, we collect and store information necessary to support your shopping experience and order delivery.',
    ],
    bullets: [
      'Saved shipping addresses, recipient contact details, and delivery instructions.',
      'Shopping bag contents, saved items or wishlists, and product sizing or variant selections.',
      'Order placement records, order status updates, and return or cancellation requests.',
      'Customer support correspondence and order-related inquiries.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm whether product reviews, ratings, saved measurements, or push notification preferences are collected in the Customer App.',
    ],
  },
  {
    id: 'seller-app-information',
    number: '05',
    title: 'Seller App Information',
    paragraphs: [
      'When you use the AL ABAYA Seller App as a merchant, boutique, or independent designer, we collect additional business and operational information required to operate your storefront, fulfill customer orders, and administer platform commissions and payouts.',
    ],
    bullets: [
      'Storefront profile details, business or boutique name, and seller contact information.',
      'Product catalog listings, pricing, inventory counts, descriptions, and item imagery.',
      'Incoming order fulfillment records, dispatch status, and seller-buyer order updates.',
      'Commission calculations, platform fee records, and seller payout history managed by the platform.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm what KYC, tax ID, trade license, bank account, or payout destination details are collected from Sellers during onboarding.',
    ],
  },
  {
    id: 'orders-and-transaction-information',
    number: '06',
    title: 'Orders and Transaction Information',
    paragraphs: [
      'AL ABAYA maintains records of orders, payment statuses, platform commissions, and seller payouts to operate the marketplace reliably and resolve order inquiries.',
      'Transaction records are linked to the corresponding Customer and Seller accounts in Cloud Firestore so both parties can view order progress, receipts, and settlement summaries.',
    ],
    bullets: [
      'Order identifiers, purchased items, quantities, pricing, discounts, and order timestamps.',
      'Payment status and transaction reference records associated with each order.',
      'Platform commission records and seller payout ledger entries.',
      'Refund, cancellation, or dispute records where applicable.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm which payment methods are supported (e.g., Cash on Delivery, card/UPI via a third-party gateway) and identify the exact payment service provider(s) if online payments are active.',
      'Requires Confirmation: Clarify whether AL ABAYA never directly stores raw card numbers or banking credentials on its own servers.',
    ],
  },
  {
    id: 'delivery-address-and-location-information',
    number: '07',
    title: 'Delivery Address and Location Information',
    paragraphs: [
      'To deliver physical abayas and fashion merchandise, customers provide shipping addresses and recipient contact information. Sellers and delivery fulfillment workflows receive only the destination details necessary to prepare and complete shipment.',
    ],
    bullets: [
      'Street address, city, postal/ZIP code, region, and delivery notes provided by the customer.',
      'Seller dispatch or pickup location information where applicable to order logistics.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm whether either the Customer App or Seller App requests device GPS / precise or approximate location permissions (e.g., for address auto-fill or courier tracking), or if addresses are solely typed manually.',
    ],
  },
  {
    id: 'how-we-use-your-information',
    number: '08',
    title: 'How We Use Your Information',
    paragraphs: [
      'We use the information we collect strictly to operate, maintain, and improve the AL ABAYA Customer App and AL ABAYA Seller App, fulfill marketplace transactions, and support our users.',
    ],
    bullets: [
      'Authenticating user accounts and maintaining secure access via Firebase Authentication.',
      'Creating and managing Customer and Seller profiles and product catalogs in Cloud Firestore.',
      'Processing orders, coordinating fulfillment, tracking payment statuses, and calculating platform commissions and seller payouts.',
      'Communicating transactional updates, order confirmations, account notices, and support responses.',
      'Investigating suspicious activity, enforcing marketplace policies, and preventing fraud or misuse.',
      'Processing account deletion requests submitted through our applications and backend.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm whether promotional emails, marketing newsletters, or push notifications are sent, and how users can opt out.',
    ],
  },
  {
    id: 'cookies-analytics-and-diagnostics',
    number: '09',
    title: 'Cookies, Analytics and Diagnostics',
    paragraphs: [
      'Mobile applications and supporting web interfaces may rely on local device storage or authentication tokens to keep you signed in and preserve app state such as shopping cart items.',
      'This Privacy Policy website itself is an informational static page and does not require you to log in.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm whether Firebase Analytics, Firebase Crashlytics, Performance Monitoring, or any other analytics/diagnostics SDKs are enabled in the Customer App or Seller App.',
      'Requires Confirmation: Confirm whether any cookies or web storage trackers are used on AL ABAYA web domains.',
    ],
  },
  {
    id: 'third-party-services',
    number: '10',
    title: 'Third-Party Services',
    paragraphs: [
      'AL ABAYA uses Google Firebase services—specifically Firebase Authentication and Cloud Firestore—as core infrastructure for user authentication and database storage.',
      'Depending on your region and order workflow, third-party service providers may also be involved in infrastructure hosting, payment processing, or shipping logistics. Each third-party provider processes data under its own privacy terms and applicable contractual obligations.',
    ],
    bullets: [
      'Firebase Authentication & Cloud Firestore (Google LLC) for user authentication and application data storage.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: List all active third-party SDKs and external vendors (e.g., payment gateways, SMS/OTP providers, email delivery providers, push notification services like FCM, shipping/courier APIs, or cloud storage providers).',
    ],
  },
  {
    id: 'information-sharing',
    number: '11',
    title: 'Information Sharing',
    paragraphs: [
      'We do not sell your personal information. We share information only as needed to operate the AL ABAYA marketplace, fulfill orders between Customers and Sellers, work with essential service providers, or comply with legal obligations.',
    ],
    bullets: [
      'Between Customers and Sellers: Necessary order details, item selections, and delivery destination details are shared with the relevant Seller so they can prepare and fulfill your order.',
      'Infrastructure and Service Providers: Trusted technical providers, including Google Firebase, that host and process data on our behalf.',
      'Legal and Safety Disclosures: Information disclosed when required by applicable law, valid legal process, or to protect the rights, safety, and security of AL ABAYA, our users, or the public.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm whether third-party courier/logistics companies receive customer names, phone numbers, and addresses directly via API or manually from Sellers.',
    ],
  },
  {
    id: 'data-security',
    number: '12',
    title: 'Data Security',
    paragraphs: [
      'We take reasonable administrative and technical measures to protect personal information stored in our systems, including relying on authenticated access controls and security rules within Firebase Authentication and Cloud Firestore.',
      'However, no method of electronic transmission or digital storage is completely immune to risk. You are responsible for safeguarding your account login credentials and notifying us promptly if you suspect unauthorized access to your account.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm specific security controls in place (e.g., Firestore security rules auditing, role-based access enforcement, HTTPS/TLS transport, or payment tokenization) before adding technical security specifics.',
    ],
  },
  {
    id: 'data-retention',
    number: '13',
    title: 'Data Retention',
    paragraphs: [
      'We retain personal information for as long as your account remains active or as reasonably necessary to provide the AL ABAYA Customer App and Seller App services, process orders and seller payouts, resolve disputes, and meet accounting or legal obligations.',
      'Because different categories of records (such as active user profiles versus completed financial, commission, and payout ledger records) serve different operational and legal purposes, retention durations may vary by record type.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Define exact retention timelines for inactive accounts, deleted account data, order histories, and financial/commission/payout records.',
    ],
  },
  {
    id: 'account-deletion',
    number: '14',
    title: 'Account Deletion',
    paragraphs: [
      'AL ABAYA provides account deletion functionality handled through our mobile applications and supporting backend systems. Users may initiate an account deletion request from within the applicable AL ABAYA app or by contacting our support team.',
      'Once an account deletion request is submitted, our backend processes the request according to our account lifecycle and verification procedures. Please note that deletion of an active account profile does not automatically imply immediate removal of all historical records where our backend or applicable law requires retaining completed order, payment, commission, payout, or fraud-prevention records.',
    ],
    bullets: [
      'In-App Requests: Account deletion requests can be initiated through the AL ABAYA Customer App or Seller App and are routed to our backend for handling.',
      'Support Assistance: If you are unable to access the app or need confirmation regarding your deletion request, email supportalabaya@gmail.com from your registered email address.',
      'Pending Obligations: Active orders, unresolved disputes, or pending seller payouts may need to be settled before full account closure is finalized.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Verify with the backend/account-deletion implementation exactly which Firestore collections and Auth records are permanently deleted vs. anonymized vs. retained, and the exact processing timeframe (e.g., immediate vs. X days).',
    ],
  },
  {
    id: 'your-privacy-rights',
    number: '15',
    title: 'Your Privacy Rights',
    paragraphs: [
      'Depending on your location and applicable privacy laws, you may have rights regarding the personal information we hold about you. Subject to identity verification and legal limitations, you may request to:',
    ],
    bullets: [
      'Access or obtain a copy of the personal information associated with your account.',
      'Correct or update inaccurate profile or address information directly in the app or via support.',
      'Request deletion of your account and eligible personal data.',
      'Withdraw consent or object to certain optional processing activities where applicable.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm which geographic regions/countries AL ABAYA operates in (e.g., UAE, KSA, India, UK, EU, US) to ensure region-specific statutory disclosures are accurate without making unsupported claims.',
    ],
  },
  {
    id: 'childrens-privacy',
    number: '16',
    title: "Children's Privacy",
    paragraphs: [
      'The AL ABAYA Customer App and AL ABAYA Seller App are intended for general commerce and are not directed to children under the age required by applicable law to consent to online services and e-commerce transactions.',
      'We do not knowingly collect personal information from children. If you believe a child has provided personal information to AL ABAYA without appropriate parental or guardian consent, please contact us at supportalabaya@gmail.com so we can review and take appropriate action.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm the minimum age requirement for creating a Customer or Seller account (e.g., 13, 16, or 18 years old).',
    ],
  },
  {
    id: 'international-data-transfers',
    number: '17',
    title: 'International Data Transfers',
    paragraphs: [
      'Because AL ABAYA relies on cloud infrastructure provided by Google Firebase (Firebase Authentication and Cloud Firestore), your information may be processed and stored in cloud regions or data centers located outside your country of residence.',
      'Where information is transferred across borders to operate our cloud infrastructure, we rely on the security and data processing architecture of our cloud service providers.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm the primary Firestore database region and whether specific cross-border transfer mechanisms (e.g., Standard Contractual Clauses) are required for target markets.',
    ],
  },
  {
    id: 'changes-to-this-privacy-policy',
    number: '18',
    title: 'Changes to This Privacy Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect changes in our applications, backend architecture, marketplace workflows, or applicable legal requirements.',
      'When we make updates, we will revise the "Last Updated" date displayed at the top of this page. We encourage you to review this Privacy Policy periodically to stay informed about how AL ABAYA protects your information.',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm how users will be notified of material policy updates (e.g., in-app banner, email notification, or website update only).',
    ],
  },
  {
    id: 'contact-us',
    number: '19',
    title: 'Contact Us',
    paragraphs: [
      'If you have questions, concerns, or requests regarding this Privacy Policy, your personal information, or account deletion across the AL ABAYA Customer App or AL ABAYA Seller App, please contact our support team:',
    ],
    bullets: [
      'Brand: AL ABAYA',
      'Email: supportalabaya@gmail.com',
      'Covered Applications: AL ABAYA Customer App & AL ABAYA Seller App',
    ],
    requiresConfirmation: [
      'Requires Confirmation: Confirm whether a physical mailing address, Data Protection Officer (DPO) contact, or secondary phone number should be listed alongside supportalabaya@gmail.com.',
    ],
  },
];
