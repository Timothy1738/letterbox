import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";
import PageHeader from "@/components/PageHeader";
import { SocialLinks } from "@/components/Footer";
import styles from "./page.module.css";

// The page at /contact

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about your account or payments, a story that helped, or an invitation to speak. A real person reads every message.",
};

const FAQ = [
  {
    q: "How do I pay?",
    a: "By debit or credit card, anywhere in the world. In Uganda you can also pay with MTN or Airtel Mobile Money. Your subscription renews monthly until you cancel.",
  },
  {
    q: "What can I read for free?",
    a: "Every article and reflection, and the first chapter of every story, with a free account.",
  },
  {
    q: "How do I cancel?",
    a: "Go to Settings, then Subscription, then Cancel. You keep access until the end of the month you paid for.",
  },
  {
    q: "Which Bible version do you quote?",
    a: "The Good News Translation (GNT), also known as the Good News Bible.",
  },
  {
    q: "Is Letterbox a counselling service?",
    a: "No. It’s a place for stories and reflection. If you are struggling, please also talk to someone you trust or a helpline. You’ll find one at the bottom of every page.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        lead="Questions about your account or payment, a story that helped, or an invitation to speak. A real person reads every message."
      />

      <section className="band">
        <div className={`wrap ${styles.grid}`}>
          <ContactForm />
          <div>
            <ContactInfo />
            <SocialLinks />

            <h2 className={styles.faqTitle}>Common questions</h2>
            {/* <details> is plain HTML: it opens and closes without any JavaScript */}
            <div className={styles.faq}>
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p className="mut">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
