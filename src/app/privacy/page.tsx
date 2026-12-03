import type { Metadata } from "next";
import { ContactEmail, LegalPage, LegalSection } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy",
  description: "What Neversent keeps on your device, what our website host can see, and how to delete your draft.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      intro="Your chats and photos stay in your browser. We don't upload them, and we don't use accounts, analytics or ads."
      updated="2026-12-01"
    >
      <LegalSection title="Who we are">
        <p>
          Neversent is made by <a href="https://www.pflabs.in">Probably Fine Labs</a>. This page explains what happens
          to your information when you use this website.
        </p>
      </LegalSection>

      <LegalSection title="What stays on your device">
        <p>
          The editor saves your latest draft in your browser&apos;s storage (IndexedDB), so it&apos;s still there when
          you come back. The draft includes your messages, names, settings and any photos or stickers you add.
        </p>
        <p>
          Screenshots are also made in your browser. We never receive your draft, the pictures you add or the images
          you make.
        </p>
        <p>
          Anyone who uses the same browser profile on your device may be able to see your draft. Take extra care on a
          shared computer.
        </p>
      </LegalSection>

      <LegalSection title="Deleting your draft">
        <p>
          To delete your draft, clear this website&apos;s data in your browser settings. Close any open Neversent tabs
          first.
        </p>
        <p>
          <strong>Reset everything</strong> in the editor replaces your draft with the example chat. You can still undo
          that until you close or reload the page.
        </p>
        <p>
          Neither option removes images you&apos;ve already downloaded, copied or shared. Some devices also keep a
          clipboard history or sync it with your other devices.
        </p>
      </LegalSection>

      <LegalSection title="What our website host can see">
        <p>
          Like any website, Neversent needs to send its pages and files to your browser. The company that hosts the site
          may log technical details of those requests, such as your IP address, browser type, the files requested and
          the time. Hosts commonly use these logs to run the site and keep it secure, and decide how long to keep them.
        </p>
        <p>
          On many devices, the fake screens use Noto emoji pictures, and each picture is a separate file on our site.
          Those logs could show which emoji pictures your browser loaded, but not your messages, names or photos. If
          you use your device&apos;s own emoji instead, we don&apos;t need to send those pictures. The example chats may
          still load a few.
        </p>
      </LegalSection>

      <LegalSection title="What we don't use">
        <ul>
          <li>Accounts or sign-ups</li>
          <li>Cookies</li>
          <li>Analytics, ads or tracking tools</li>
          <li>Access to your WhatsApp account, messages or contacts</li>
        </ul>
        <p>Any fonts and emoji pictures we provide load from this site, not from another company&apos;s servers.</p>
      </LegalSection>

      <LegalSection title="Other people's information">
        <p>
          Your draft may include someone else&apos;s name or photo. We don&apos;t receive it, but you&apos;re
          responsible for how you use and share it. Ask before using someone&apos;s photo or personal details.
        </p>
      </LegalSection>

      <LegalSection title="Links and email">
        <p>Other websites we link to, including the Probably Fine Labs site, have their own privacy practices.</p>
        <p>
          If you email us, we&apos;ll receive your email address and whatever you send. We use them only to reply and
          deal with your message, and we don&apos;t sell them. You can ask us to delete your message. Our email provider
          also handles messages sent to us.
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <p>
          Depending on where you live, you may have legal rights over personal information held about you, such as
          asking to see or delete it. Email us to make a request. We can&apos;t see or delete drafts saved in your
          browser, so you&apos;ll need to delete those yourself.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this page">
        <p>
          If the way Neversent handles information changes, we&apos;ll update this page and the date at the top.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          For privacy questions or requests, email <ContactEmail />.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
