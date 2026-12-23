import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact | Automation Projects & Collaboration',
  description: 'Have a business process to automate? Contact Sophia Magadan for workflow automation, AI solutions, freelance projects, and remote opportunities.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <main id="main" className="page-shell">
      <section className="contact-layout">
        <div>
          <p className="eyebrow">Let&rsquo;s talk / Contact</p>
          <h1 className="display-lg mt-5">Tell me what you&rsquo;re trying to <em className="serif-italic">improve.</em></h1>
          <p className="body-copy mt-6 max-w-lg">Whether you have an automation project in mind, need help organizing your workflows, or are looking for someone to join your team, I&rsquo;d love to hear from you. You don&rsquo;t need to have everything figured out.</p>
          <div className="contact-details">
            <div className="contact-detail"><span>Email</span><a href="mailto:itssophiamagadan@gmail.com">itssophiamagadan@gmail.com ↗</a></div>
            <div className="contact-detail"><span>Location</span><span>Cebu, Philippines</span></div>
            <div className="contact-detail"><span>Availability</span><span>Remote · Project-based</span></div>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-3">Project inquiry / 01</p>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
