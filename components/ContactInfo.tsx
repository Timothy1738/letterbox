import Icon from "./Icon";
import { SITE } from "@/lib/data";
import styles from "./ContactInfo.module.css";

// Email, WhatsApp and location, each with an icon.
// Used on the Contact page. The home page still has its own copy of this markup:
// replacing it with <ContactInfo /> is one of the Stage 1 exercises.

export default function ContactInfo() {
  // "256700000000" → "256 700 000 000", easier to read
  const phone = SITE.whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4");

  return (
    <div className={styles.info}>
      <div>
        <span className={styles.icon}>
          <Icon name="mail" />
        </span>
        {SITE.email}
      </div>
      <a href={`https://wa.me/${SITE.whatsapp}`}>
        <span className={styles.icon}>
          <Icon name="wa" />
        </span>
        WhatsApp +{phone}
      </a>
      <div>
        <span className={styles.icon}>
          <Icon name="pin" />
        </span>
        Based in Kampala, Uganda. Readers everywhere. Replies within two working days.
      </div>
    </div>
  );
}
