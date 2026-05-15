import { useState } from "react";
import SectionWrapper from "../components/SectionWrapper";
import SectionHeading from "../components/SectionHeading";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Replace with actual Formspree endpoint or EmailJS logic
    // Example Formspree: https://formspree.io/f/YOUR_ENDPOINT
    try {
      const response = await fetch("https://formspree.io/f/xbjnqzzq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }

    setIsSubmitting(false);
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <SectionWrapper id="contact">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <SectionHeading
            title="Hubungi Saya"
            subtitle="Mari berkolaborasi untuk menciptakan sesuatu yang luar biasa."
          />

          <div className="space-y-6 mt-8">
            <div className="flex items-start gap-4">
              <div className="p-4 bg-muted rounded-2xl text-primary shrink-0">
                <FiMail size={24} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Email
                </h4>
                <a
                  href="mailto:hello@bagasdizwar.com"
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                >
                  bagasdizwarasfas@smkwikrama.sch.id
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-4 bg-muted rounded-2xl text-primary shrink-0">
                <FiPhone size={24} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Telepon
                </h4>
                <a
                  href="tel:+6281234567890"
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                >
                  +62 895-3250-80088
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-4 bg-muted rounded-2xl text-primary shrink-0">
                <FiMapPin size={24} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Alamat
                </h4>
                <p className="text-lg font-medium text-foreground">
                  Jakarta, Indonesia
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border p-8 rounded-3xl shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Nama Lengkap
              </label>
              <input
                type="text"
                id="name"
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                placeholder="Nama Anda"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Alamat Email
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Pesan
              </label>
              <textarea
                id="message"
                required
                rows={5}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow resize-none"
                placeholder="Tulis pesan Anda di sini..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-medium rounded-xl hover:opacity-90 transition-opacity disabled:opacity-70"
            >
              {isSubmitting ? (
                "Mengirim..."
              ) : (
                <>
                  Kirim Pesan <FiSend />
                </>
              )}
            </button>

            {status === "success" && (
              <p className="text-emerald-500 text-sm text-center font-medium">
                Pesan berhasil dikirim! Saya akan segera membalasnya.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-500 text-sm text-center font-medium">
                Terjadi kesalahan. Silakan coba lagi nanti.
              </p>
            )}
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
