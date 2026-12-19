import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The rules for using the Hope Bridge Digital website and our e-books, printables and token economy kits.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      intro="These terms explain the rules for browsing Hope Bridge Digital and buying or downloading our digital resources. Please read them before placing an order. By using the site, you agree to the terms that apply to your use."
      sections={[
        ["Our products and website", [
          "Our shop offers digital e-books, printables, token economy kits and bundles. Products are supplied as downloadable files; we do not ship physical items. Product descriptions and previews explain what is included. The website also includes free downloads and browser-based demonstrations.",
          "Prices are shown in US dollars unless a product page says otherwise. Applicable taxes, currency conversion, or charges imposed by your payment provider may be handled separately and can vary by location.",
        ]],
        ["Placing and paying for an order", [
          "You are responsible for entering a working email address and checking that your selected products are correct before paying. PayPal processes checkout. An order is accepted when payment is confirmed and we make the files available to you.",
          "After a successful payment, we provide download links on the order page and send them to the email address supplied. If an email does not arrive, check your spam folder and contact us with your order reference.",
        ]],
        ["Personal and classroom use", [
          "Unless the product page states a different licence, you may download, use and print a purchased resource for your own household, or for the children you directly teach or support in your own classroom or therapy practice.",
          "You may not resell, redistribute, share the original files with other households or professionals, upload them to a public or shared drive, post them online, or use them to create a product for sale. Please ask us for written permission if you need a broader licence.",
        ]],
        ["Downloads and access", [
          "Download links are time-limited and are currently available for 30 days. The order page is available for 90 days, and each file can be downloaded up to 10 times. These limits help protect the files; contact us if a link expires or a download fails and we will help where reasonably possible.",
          "Please save your files to a device or backup you control. You are responsible for having compatible software and a working internet connection to download and open them.",
        ]],
        ["Educational information and appropriate use", [
          "Our apps and learning materials are educational resources. They are not medical or professional advice, and do not diagnose, treat or cure a condition. They do not replace advice from a qualified healthcare, education or therapy professional who understands a child’s individual needs.",
          "Adults should choose resources appropriate to the child and supervise their use. You are responsible for how you use the materials and for checking that they suit your setting.",
        ]],
        ["Ownership and intellectual property", [
          "The website and its content, including text, artwork, designs, downloadable files, branding and software, are owned by Hope Bridge Digital or used with permission and are protected by intellectual property laws. Buying a file gives you the limited use permission described above; it does not transfer ownership or copyright.",
        ]],
        ["Availability and changes", [
          "We work to keep the website, product information and downloads available and accurate, but online services can sometimes be interrupted or contain errors. We may correct descriptions, update files, change the range of products or temporarily take the site offline. If a change affects an existing order, contact us and we will work with you to resolve it.",
          "We may revise these terms as the site changes. The effective date at the top shows when this version was published. Updated terms apply from that date, subject to rights and obligations that already apply to an order.",
        ]],
        ["Liability and your legal rights", [
          "To the extent permitted by law, Hope Bridge Digital is not responsible for indirect loss arising from use of the website or resources. Nothing in these terms excludes or limits liability where the law does not allow that, or affects consumer rights that apply where you live.",
          "If a term cannot be enforced under applicable law, the rest of these terms continue to apply. These terms do not take away any non-waivable rights you have under local law.",
        ]],
      ]}
    />
  );
}
