import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refunds & order support",
  description: "Refund and support information for Hope Bridge Digital digital downloads and orders.",
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refunds & order support"
      intro="We want you to receive the files you paid for and know what to do if something goes wrong. This policy explains how we handle digital orders, download problems and refund requests."
      sections={[
        ["Before you order", [
          "Our shop sells digital files, so there is no physical item to return. Please check the product description, format, page size and preview images before completing checkout. Contact us before buying if you are unsure what a resource includes or whether it will work with your device.",
        ]],
        ["If a file is missing or does not work", [
          "If a download link is missing, expired, or the file is damaged or will not open, contact us. Include your order number and tell us what happened. We will help restore access or provide a working copy. Download links are normally available for 30 days, the order page for 90 days, and each file for up to 10 downloads; if those limits cause a problem, please get in touch.",
        ]],
        ["When we may issue a refund", [
          "If we cannot provide the purchased file, if it is materially different from its product description, or if you were charged more than once for the same order, contact us within 30 days of purchase. We will review the issue and, where appropriate, provide a replacement or refund to the original payment method. We may ask for reasonable details to locate and understand the problem.",
          "We generally cannot refund an order simply because you changed your mind, selected the wrong item, or no longer need a download after access has been provided. This does not limit any mandatory cancellation, refund or other consumer rights that apply to you under local law. Digital-content cancellation rules differ by location and may depend on the checkout process and consent you gave.",
        ]],
        ["How to request help or a refund", [
          "Email hello@hopebridgedigital.com or use our contact form. Include the order reference, the email used at checkout, the product name and a brief description of the issue. For a file problem, tell us what device or app you used and any error message. Please do not send payment card details.",
          "We aim to respond within two working days. Approved refunds are submitted through the original payment provider; the time for the funds to appear depends on that provider and your bank.",
        ]],
        ["Your consumer rights", [
          "This policy describes our normal support approach and does not replace consumer protections that apply in your country or region. If local law gives you a right to a refund, cancellation or remedy, that right still applies.",
        ]],
      ]}
    />
  );
}
