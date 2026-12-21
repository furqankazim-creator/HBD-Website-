import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Hope Bridge Digital collects on this website, why, and how to ask us to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="Your privacy matters to us. This policy explains what Hope Bridge Digital collects when you browse, contact us, join our email list or place an order, and how we use that information. Our website and shop are designed for adults, including parents, teachers and therapists."
      sections={[
        ["Information you provide", [
          "When you place a paid order, we receive the name and email address you enter, the products in your order, its amount and order status. PayPal processes your payment. We do not receive or store your full card number or PayPal password.",
          "For a free download, we ask for your name and email address, and record the resource you requested so we can deliver it and provide order support. We send a delivery email with an optional request for feedback. A free download does not add you to the newsletter.",
          "If you contact us, we store your name, email address, message and any optional details you share (such as your role or the app you are asking about) so we can respond and manage the enquiry.",
          "If you subscribe to our newsletter, we store your email address and the date you subscribed. You can unsubscribe by replying to one of our emails or contacting us.",
          "Please do not submit sensitive information about a child, including medical records, diagnoses, school records or photographs. Our shop is intended for adult purchasers and we do not knowingly ask children to provide personal information.",
        ]],
        ["How we use information", [
          "We use order details to confirm payment, deliver digital files, prevent misuse of download links and help with order questions. We use contact details to answer messages and email addresses to send the updates you requested. We use visit statistics to understand which pages are useful and improve the website.",
          "We do not sell personal information or use it to build advertising profiles. We only send promotional email to people who have chosen to subscribe. You can unsubscribe at any time.",
        ]],
        ["Payments and service providers", [
          "PayPal processes payments under its own privacy terms. We receive information needed to match a payment with your order and deliver your purchase. Please review PayPal’s privacy notice for details about its own processing.",
          "The site uses service providers for database and file storage, email delivery, website hosting and payment processing. These providers process information to provide their services to us and may handle it in other countries. Their own privacy and security practices apply to the services they provide.",
          "Order and contact information is available to authorised Hope Bridge Digital staff for customer support and shop administration. We do not disclose it to others except service providers, when needed to fulfil a request, or where required by law.",
        ]],
        ["Cookies and information stored in your browser", [
          "The site saves your cart, checkout name and email, and display choices (calm mode and theme) in your browser’s local storage. This helps the site remember your choices; it is stored on your device and can be removed by clearing site data in your browser.",
          "We do not use advertising cookies. A strictly functional sign-in cookie is used for staff administration. Our visit statistics do not require an analytics cookie.",
        ]],
        ["Anonymous visit statistics", [
          "When the database is available, we record public page views to understand how the site is used. A record may include the page, referring site or campaign source, approximate country and city, and browser, operating system and device category.",
          "The site does not save the raw IP address in the visit record. It creates a rotating daily code from connection details and the date to estimate daily visits; the code changes each day. Visit records are automatically deleted after about 13 months. Hosting providers may separately process technical connection data to deliver and protect the site.",
        ]],
        ["How long we keep information", [
          "Visit statistics are deleted after about 13 months. We keep order records for as long as needed to provide downloads and support, maintain business records and meet legal or accounting requirements. We keep contact messages while we handle the request and for a reasonable period afterward. Newsletter details are kept until you unsubscribe; we may retain a minimal record of the request to make sure we respect it.",
          "The exact time depends on the type of record and any legal obligations. We securely delete or remove identifying details when we no longer need them.",
        ]],
        ["Your choices and privacy requests", [
          "You can ask us to provide a copy of, correct or delete personal information you have shared with us. You can also unsubscribe from newsletter emails at any time. Some information may need to be kept where required for legal, accounting, security or transaction records.",
          "To make a request, email admin@hopebridgedigital.com from the address connected with your enquiry or order and tell us what you need. We may ask for limited information to confirm we are responding to the right person. Your rights can depend on where you live; nothing in this policy removes rights that apply under local law.",
        ]],
      ]}
    />
  );
}
