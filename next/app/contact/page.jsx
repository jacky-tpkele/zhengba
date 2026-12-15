import ContactClient from '../../components/contact/ContactClient';
import { buildMetadata } from '../../lib/seo';

export const metadata = buildMetadata({
  title: 'Contact ZHENGBA — Wenzhou, China',
  description:
    'Send an inquiry: quotations, samples, showroom visits, project BoQ and OEM/ODM programs. Reply within 2 business days.',
  path: '/contact',
});

export default function ContactPage() {
  return <ContactClient />;
}
