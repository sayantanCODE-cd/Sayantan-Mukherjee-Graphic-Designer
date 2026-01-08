import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import CustomCursor from "@/components/CustomCursor";
import { Button } from "@/components/ui/button";
import { FolderOpen } from "lucide-react";
import projectLimonBandit from "@/assets/zenitsu.jpeg";
import projectPlern from "@/assets/project-plern.jpg";
import projectCafeUtopia from "@/assets/introducing front.png";
// Updated import for Freelance Works
import projectFreelance from "@/assets/SB 1 a.png";

const DRIVE_LINK = "https://drive.google.com/drive/folders/1_CZ1EMRCUTh2Uq7E3W7WQ7CVV28hFRxr?usp=drive_link";

const projects = [
  {
    title: "Limon Bandit",
    category: "Merchandise & Branding",
    description:
      "A bold streetwear T-shirt merchandise brand. Created the complete visual identity including logo design, typography system, and apparel graphics with an urban edge.",
    image: projectLimonBandit,
    slug: "limon-bandit",
    year: "2024",
    services: ["Logo Design", "Apparel Graphics", "Brand Identity"],
    driveLink: DRIVE_LINK,
  },
  {
    title: "PLERN EVERYDAY",
    category: "Visual Identity",
    description:
      "A premium cannabis dispensary in Thailand. Developed a calming, modern visual identity that combines tropical elements with contemporary design aesthetics.",
    image: projectPlern,
    slug: "plern-everyday",
    year: "2024",
    services: ["Visual Identity", "Packaging", "Environmental Design"],
    driveLink: DRIVE_LINK,
  },
  {
    title: "Cafe Utopia",
    category: "Branding & Identity",
    description:
      "Complete visual identity and branding for an artisanal cafe in Kolkata. Created a warm, inviting brand experience through thoughtful design choices.",
    image: projectCafeUtopia,
    slug: "cafe-utopia",
    year: "2023",
    services: ["Brand Identity", "Menu Design", "Signage"],
    driveLink: DRIVE_LINK,
  },
  {
    title: "Freelance Works",
    category: "Posters, Flyers & Banners",
    description:
      "A collection of freelance design projects including event posters, promotional flyers, digital banners, and various print materials for diverse clients.",
    image: projectFreelance,
    slug: "freelance",
    year: "Ongoing",
    services: ["Poster Design", "Flyer Design", "Digital Marketing"],
    driveLink: DRIVE_LINK,
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen bg-background cursor-none md:cursor-none">
      <CustomCursor />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 border-b-4 border-border">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-4">
              Portfolio
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6">
              MY WORK
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              A curated collection of branding, visual identity, and design projects 
              that showcase my approach to creative problem-solving.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="space-y-24 md:space-y-32">
            {projects.map((project, index) => (
              <ScrollReveal key={project.slug}>
                <article
                  id={project.slug}
                  className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center ${
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                  style={{
                    direction: index % 2 === 1 ? "rtl" : "ltr",
                  }}
                >
                  <div
                    className="relative overflow-hidden border-4 border-border shadow-lg aspect-[4/5]"
                    style={{ direction: "ltr" }}
                  >
                    <div className="w-full h-full">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute top-6 left-6 bg-background px-4 py-2 border-2 border-border font-mono text-sm">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>

                  <div className="space-y-6" style={{ direction: "ltr" }}>
                    <div>
                      <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-2">
                        {project.category} • {project.year}
                      </p>
                      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                        {project.title}
                      </h2>
                    </div>

                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    <div>
                      <p className="font-mono text-sm uppercase tracking-widest mb-3">
                        Services
                      </p>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.services.map((service) => (
                          <span
                            key={service}
                            className="px-4 py-2 border-2 border-border text-sm font-medium"
                          >
                            {service}
                          </span>
                        ))}
                      </div>

                      <a href={project.driveLink} target="_blank" rel="noopener noreferrer">
                        <Button 
                          variant="outline" 
                          className="h-12 px-6 text-base font-bold uppercase tracking-wider border-2 hover:bg-foreground hover:text-background transition-all gap-2"
                        >
                          <FolderOpen size={18} />
                          View Project Visuals
                        </Button>
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary border-y-4 border-border">
        <div className="container mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Like what you see?
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Scroll down to the contact form and let's discuss your next project.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;