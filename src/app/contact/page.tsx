import type { Metadata } from 'next';
import { jetbrainsMono as mono, caveat as hand } from '@/fonts';
import ContactScene from './ContactScene';
import EmailCopyEnhancer from '@/components/contact/EmailCopyEnhancer';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact Us | OTU CS Club',
  description:
    'Get in touch with the Ontario Tech CS Club. Find our socials, email, or leave a suggestion in the drop box.',
};

export default function ContactPage() {
  return (
    <div className={`${styles.contactPage} ${styles.vars} ${mono.variable} ${hand.variable}`}>
      <ContactScene fontClasses={`${styles.vars} ${mono.variable} ${hand.variable}`} />
      <EmailCopyEnhancer />
    </div>
  );
}
