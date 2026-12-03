import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail, LegalPage, LegalSection } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of use",
  description: "The rules for using Neversent, including what you can't make with it.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      intro="Neversent is for harmless jokes. Don't use it to deceive people for gain, hurt anyone or create false evidence."
      updated="2026-12-01"
    >
      <LegalSection title="Agreeing to these terms">
        <p>
          Neversent is made by <a href="https://www.pflabs.in">Probably Fine Labs</a>. By using this website, you agree
          to these terms. If you don&apos;t agree, please don&apos;t use it.
        </p>
        <p>
          If you&apos;re under 18, ask a parent or guardian to read these terms and agree to them before you use
          Neversent.
        </p>
      </LegalSection>

      <LegalSection title="What Neversent is for">
        <p>
          Neversent makes pictures of fictional chats for jokes, stories and other creative work. It doesn&apos;t
          connect to WhatsApp, and it can&apos;t read, send or change real messages.
        </p>
        <p>
          Keep pranks harmless, and tell the person it was a joke soon afterwards. If you post an image publicly, make
          it clear that the chat is fake. You can add a label in the editor&apos;s Style tab.
        </p>
      </LegalSection>

      <LegalSection title="What you can't do">
        <p>Don&apos;t use Neversent or the images you make with it to:</p>
        <ul>
          <li>commit fraud, run a scam, or trick someone into giving you money, access or personal information</li>
          <li>impersonate a real person or organisation in a way that could mislead or harm someone</li>
          <li>
            create false evidence or proof, including for a court, police report, workplace, school, insurance claim,
            payment or personal dispute
          </li>
          <li>spread false news or mislead people about elections, emergencies, health or public safety</li>
          <li>harass, threaten, blackmail, defame, bully or sexually exploit anyone</li>
          <li>make sexual content involving anyone under 18, or sexual content about a real person without their consent</li>
          <li>promote hatred or violence</li>
          <li>use someone&apos;s private information, photos or work without the right to do so</li>
          <li>break the law, or disrupt or attack this website</li>
        </ul>
        <p>Calling something a prank doesn&apos;t make any of these acceptable.</p>
      </LegalSection>

      <LegalSection title="Your content">
        <p>
          We don&apos;t claim ownership of the text and pictures you add. You&apos;re responsible for them, for the
          images you make and for how you share them. Make sure you have any permission you need.
        </p>
        <p>
          Your content stays in your browser, so we can&apos;t check it before you share it or recover it if it&apos;s
          lost. Download anything you want to keep. Our <Link href="/privacy">privacy page</Link> explains more.
        </p>
      </LegalSection>

      <LegalSection title="Other companies' work">
        <p>
          Neversent isn&apos;t affiliated with or endorsed by WhatsApp, Meta, Apple or Google. Their names, trademarks,
          designs and artwork belong to their owners. That includes any emoji built into your device. These terms don&apos;t give you any
          rights to them, so check whether you need permission before using an image commercially.
        </p>
        <p>
          The emoji pictures we provide are from Google&apos;s Noto Emoji. Read the{" "}
          <a href="/licenses/noto-emoji.txt">Noto Emoji licences</a>. Software and other material from third parties is
          covered by its own licence. Any licence published with
          Neversent&apos;s source code applies to that code.
        </p>
      </LegalSection>

      <LegalSection title="No guarantees">
        <p>
          Neversent is free and provided as it is. As far as the law allows, we make no promises that it will always be
          available, accurate or free of errors, that images will match a particular app or device, or that your draft
          will always be saved. We may change or stop offering it at any time.
        </p>
      </LegalSection>

      <LegalSection title="Responsibility">
        <p>
          As far as the law allows, Probably Fine Labs isn&apos;t responsible for losses caused by using Neversent or by
          images people make or share with it, including lost drafts.
        </p>
        <p>
          Nothing in these terms limits any rights or responsibilities that can&apos;t legally be limited, including
          your rights as a consumer.
        </p>
      </LegalSection>

      <LegalSection title="Changes to these terms">
        <p>
          We may update these terms. When we do, we&apos;ll post the new version here and change the date at the top.
          The new terms apply when you use Neversent after that date.
        </p>
      </LegalSection>

      <LegalSection title="Questions and reports">
        <p>
          To ask a question or report misuse, email <ContactEmail />. Please don&apos;t send sensitive images unless we
          ask for them. We can&apos;t remove images from other websites or apps, so report them there too. If
          someone is in danger, contact your local emergency services.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
