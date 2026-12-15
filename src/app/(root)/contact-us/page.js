import { contactUsPage } from "@/app/data/pages";
import { ContactUsContent } from "./ContactUsContent";

export const metadata = {
  title: contactUsPage.title,
  description: contactUsPage.metaDescription,
  alternates: { canonical: "/contact-us" },
};

export default function Page() {
  return <ContactUsContent />;
}
