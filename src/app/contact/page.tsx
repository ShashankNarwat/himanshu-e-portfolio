import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact — Himanshu Narwat",
  description:
    "Connect with Himanshu Narwat on LinkedIn or send a message.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F7F2E9] text-[#40352F]">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Reach Out"
          title="Contact"
          description="Based in Faridabad, India. Connect with me directly via LinkedIn or use the form below."
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
