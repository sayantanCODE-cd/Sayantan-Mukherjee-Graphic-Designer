import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectCard from "@/components/ProjectCard";
import CustomCursor from "@/components/CustomCursor";
import { useParallax } from "@/hooks/useScrollAnimation";
import heroBg from "@/assets/hero-bg.jpg";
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
    image: projectLimonBandit,
    slug: "limon-bandit",
    driveLink: DRIVE_LINK,
  },
  {
    title: "PLERN EVERYDAY",
    category: "Visual Identity",
    image: projectPlern,
    slug: "plern-everyday",
    driveLink: DRIVE_LINK,
  },
  {
    title: "Cafe Utopia",
    category: "Branding & Identity",
    image: projectCafeUtopia,
    slug: "cafe-utopia",
    driveLink: DRIVE_LINK,
  },
  {
    title: "Freelance Works",
    category: "Posters, Flyers & Banners",
    image: projectFreelance,
    slug: "freelance",
    driveLink: DRIVE_LINK,
  },
];

const Index = () => {
  const parallaxOffset = useParallax(0.3);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-background cursor-none md:cursor-none">
      <CustomCursor />
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0 z-0"
          style={{
            transform: `translateY(${parallaxOffset}px)`,
          }}
        >
          <img
            src={heroBg}
            alt=""
            className="w-full h-[120%] object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
        </div>

        {/* Animated Grid */}
        <div className="absolute inset-0 z-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
                linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
              `,
              backgroundSize: "80px 80px",
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
              transition: "transform 0.3s ease-out",
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div
            className="inline-block mb-6 px-4 py-2 border-2 border-border bg-background font-mono text-sm uppercase tracking-widest"
            style={{
              transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
            }}
          >
            Graphic Designer • Kolkata
          </div>

          <h1
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6 leading-none"
            style={{
              transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px)`,
            }}
          >
            SAYANTAN
            <br />
            <span className="text-muted-foreground">MUKHERJEE</span>
          </h1>

          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
            style={{
              transform: `translate(${mousePosition.x * 0.2}px, ${mousePosition.y * 0.2}px)`,
            }}
          >
            Creating bold visual identities and stunning designs that make brands unforgettable
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/projects">
              <Button
                size="lg"
                className="h-14 px-8 text-base font-bold uppercase tracking-wider border-2 hover:shadow-md transition-all"
              >
                View Projects
              </Button>
            </Link>
            <a href="/SAYANTAN_MUKHERJEE.pdf" download>
              <Button
                variant="outline"
                size="lg"
                className="h-14 px-8 text-base font-bold uppercase tracking-wider border-2 hover:bg-foreground hover:text-background transition-all"
              >
                <Download className="mr-2" size={18} />
                Download Resume
              </Button>
            </a>
          </div>

          {/* Adobe Certification Badge */}
          <div
            className="mt-8 inline-flex items-center gap-3 px-4 py-2 border border-border/50 bg-background/80 backdrop-blur-sm"
            style={{
              transform: `translate(${mousePosition.x * 0.15}px, ${mousePosition.y * 0.15}px)`,
            }}
          >
            <div className="w-8 h-8 bg-[#FF0000] flex items-center justify-center">
              <span className="text-white font-bold text-xs">Ps</span>
            </div>
            <span className="text-sm font-medium">
              Adobe Certified — Essential Skills in Photoshop 2024
            </span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              Scroll
            </span>
            <ArrowDown size={20} className="text-muted-foreground" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 md:py-32 bg-secondary border-y-4 border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="space-y-6">
                <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
                  About Me
                </p>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                  I CRAFT VISUAL STORIES THAT <span className="text-muted-foreground">RESONATE</span>
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Based in Kolkata, I specialize in creating distinctive brand identities, 
                  eye-catching merchandise designs, and impactful visual communications. 
                  From T-shirt brands to cannabis dispensaries, cafes to gaming lounges — 
                  I bring creative visions to life.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My work spans across branding, visual identity, poster design, 
                  and freelance creative projects. Every design tells a story, 
                  and I make sure it's one worth remembering.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
              <div>
                <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-4">
                  Featured Work
                </p>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                  SELECTED PROJECTS
                </h2>
              </div>
              <Link
                to="/projects"
                className="text-lg font-medium underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                View All Projects →
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, index) => (
              <ScrollReveal key={project.slug} delay={index * 100}>
                <ProjectCard {...project} index={index} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="font-mono text-sm uppercase tracking-widest opacity-60 mb-4">
                What I Do
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                SERVICES
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Brand Identity",
                description: "Logo design, color systems, typography, and comprehensive brand guidelines",
              },
              {
                title: "Visual Identity",
                description: "Creating cohesive visual languages that capture the essence of your brand",
              },
              {
                title: "Merchandise Design",
                description: "T-shirts, apparel graphics, and product packaging that stands out",
              },
              {
                title: "Print Design",
                description: "Posters, flyers, banners, and marketing materials that make an impact",
              },
            ].map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 100}>
                <div className="p-8 border-2 border-background/20 hover:border-background/50 transition-colors h-full">
                  <div className="font-mono text-sm opacity-40 mb-4">
                    0{index + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="opacity-70 leading-relaxed">{service.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 border-b-4 border-border">
        <div className="container mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8">
              HAVE A PROJECT
              <br />
              <span className="text-muted-foreground">IN MIND?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
              I'm always excited to work on new and challenging projects. 
              Let's create something amazing together.
            </p>
            <Link to="/process">
              <Button
                size="lg"
                className="h-14 px-10 text-base font-bold uppercase tracking-wider border-2 hover:shadow-md"
              >
                See My Process
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;