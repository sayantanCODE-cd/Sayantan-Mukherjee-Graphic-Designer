import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, MapPin, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast.success("Message sent! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <footer className="bg-foreground text-background py-20 border-t-4 border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">
              LET'S WORK
            </h2>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight opacity-60">
              TOGETHER
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-transparent border-2 border-background/30 text-background placeholder:text-background/50 focus:border-background h-12"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-transparent border-2 border-background/30 text-background placeholder:text-background/50 focus:border-background h-12"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-transparent border-2 border-background/30 text-background placeholder:text-background/50 focus:border-background resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 text-lg font-bold uppercase tracking-wider bg-background text-foreground hover:bg-background/90 border-2 border-background"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-6 uppercase tracking-wider">
                Contact Info
              </h3>
              <div className="space-y-4">
              <a
                  href="mailto:sayantanmukherjee2505@gmail.com"
                  className="flex items-center gap-4 opacity-80 hover:opacity-100 transition-opacity"
                >
                  <Mail size={20} />
                  <span>sayantanmukherjee2505@gmail.com</span>
                </a>
                <div className="flex items-center gap-4 opacity-80">
                  <MapPin size={20} />
                  <span>Kolkata, West Bengal, India</span>
                </div>
              </div>

              <div className="mt-10">
                <h3 className="text-xl font-bold mb-6 uppercase tracking-wider">
                  Follow Me
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/sayantan._here?igsh=MXU0NTVsY20yY2p2aQ=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border-2 border-background/30 flex items-center justify-center hover:bg-background hover:text-foreground transition-all"
                    aria-label="Instagram"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sayantan-mukherjee-415064374"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border-2 border-background/30 flex items-center justify-center hover:bg-background hover:text-foreground transition-all"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="mailto:sayantanmukherjee2505@gmail.com"
                    className="w-12 h-12 border-2 border-background/30 flex items-center justify-center hover:bg-background hover:text-foreground transition-all"
                    aria-label="Email"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-background/20">
              <p className="text-sm opacity-60">
                © {new Date().getFullYear()} Sayantan Mukherjee. All rights reserved.
              </p>
              <p className="text-sm opacity-40 mt-2">
                Designed & Built with passion in Kolkata
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
