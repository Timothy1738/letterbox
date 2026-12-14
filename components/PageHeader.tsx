import styles from "./PageHeader.module.css";

// The cream band at the top of inner pages (About, Contact, and later the Library).
// "children" is whatever you put between <PageHeader> and </PageHeader>:
// here it is an optional picture shown on the right.

type Props = {
  title: string;
  lead?: string; // the ? means optional: pages can leave it out
  children?: React.ReactNode;
};

export default function PageHeader({ title, lead, children }: Props) {
  return (
    <section className={`band tone ${styles.header}`}>
      <div className={`wrap ${children ? styles.withPicture : ""}`}>
        <div>
          <h1>{title}</h1>
          {lead && <p className={styles.lead}>{lead}</p>}
        </div>
        {children && <div className={styles.picture}>{children}</div>}
      </div>
    </section>
  );
}
