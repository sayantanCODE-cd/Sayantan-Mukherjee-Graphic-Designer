import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import CustomCursor from "@/components/CustomCursor";
import { MessageSquare, Search, Lightbulb, PenTool, Layers, CheckCircle } from "lucide-react";

const processSteps = [
  {
    icon: MessageSquare,
    title: "Discovery Call",
    description:
      "We start with a conversation. I want to understand your brand, your vision, your goals, and the story you want to tell. This is where the magic begins.",
    duration: "1-2 days",
  },
  {
    icon: Search,
    title: "Research & Strategy",
    description:
      "Deep dive into your industry, competitors, and target audience. I analyze trends, identify opportunities, and develop a strategic foundation for your design.",
    duration: "3-5 days",
  },
  {
    icon: Lightbulb,
    title: "Concept Development",
    description:
      "Armed with insights, I explore multiple creative directions. Sketches, mood boards, and initial concepts take shape as I translate strategy into visual ideas.",
    duration: "5-7 days",
  },
  {
    icon: PenTool,
    title: "Design & Refinement",
    description:
      "The chosen concept evolves into polished designs. Through collaborative feedback sessions, we refine every detail until it perfectly captures your brand essence.",
    duration: "7-14 days",
  },
  {
    icon: Layers,
    title: "Production & Assets",
    description:
      "Final designs are prepared for all applications. You receive comprehensive brand assets, guidelines, and files ready for print and digital use.",
    duration: "3-5 days",
  },
  {
    icon: CheckCircle,
    title: "Launch & Support",
    description:
      "Your new identity goes live! I provide support during the launch phase and remain available for any questions or additional needs that arise.",
    duration: "Ongoing",
  },
];

const values = [
  {
    title: "Collaboration",
    description:
      "Great design emerges from partnership. I work closely with you at every stage, ensuring your vision is realized authentically.",
  },
  {
    title: "Intentionality",
    description:
      "Every design choice has purpose. From colors to typography, each element is deliberately selected to communicate your brand's story.",
  },
  {
    title: "Craftsmanship",
    description:
      "I obsess over details. The difference between good and great often lies in the subtle refinements that elevate the final result.",
  },
  {
    title: "Innovation",
    description:
      "While respecting design fundamentals, I push boundaries to create work that feels fresh, relevant, and distinctively yours.",
  },
];

const Process = () => {
  return (
    <div className="min-h-screen bg-background cursor-none md:cursor-none">
      <CustomCursor />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 border-b-4 border-border">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-4">
              How I Work
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6">
              MY PROCESS
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Every project is a journey. Here's how I transform ideas into 
              impactful designs that resonate with your audience.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {processSteps.map((step, index) => (
              <ScrollReveal key={step.title} delay={index * 50}>
                <div
                  className={`relative flex gap-8 pb-16 ${
                    index !== processSteps.length - 1 ? "border-l-4 border-border ml-8" : "ml-8"
                  }`}
                >
                  {/* Step Number */}
                  <div className="absolute -left-8 w-16 h-16 bg-foreground text-background flex items-center justify-center font-bold text-xl border-4 border-border">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Content */}
                  <div className="pl-16 pt-2">
                    <div className="flex items-center gap-4 mb-4">
                      <step.icon size={24} className="text-muted-foreground" />
                      <span className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                      {step.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-secondary border-y-4 border-border">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-4">
                What Drives Me
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                DESIGN VALUES
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 100}>
                <div className="p-8 bg-background border-4 border-border h-full hover:shadow-md transition-shadow">
                  <div className="font-mono text-sm text-muted-foreground mb-4">
                    0{index + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-4">
                  Tools & Skills
                </p>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                  MY TOOLKIT
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I work with industry-standard tools to bring ideas to life, 
                  combining technical expertise with creative intuition.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  "Adobe Illustrator",
                  "Adobe Photoshop",
                  "Figma",
                  "Canva Pro",
                ].map((tool, index) => (
                  <ScrollReveal key={tool} delay={index * 50}>
                    <div className="p-4 border-2 border-border text-center font-medium hover:bg-foreground hover:text-background transition-colors">
                      {tool}
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="font-mono text-sm uppercase tracking-widest opacity-60 mb-4">
                Common Questions
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">FAQ</h2>
            </div>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "How long does a typical project take?",
                a: "Depending on the scope, most branding projects take 4-8 weeks. Smaller projects like posters or flyers can be completed in 1-2 weeks.",
              },
              {
                q: "What's your pricing structure?",
                a: "I provide custom quotes based on project scope. After our discovery call, I'll send a detailed proposal with transparent pricing.",
              },
              {
                q: "Do you work with clients outside Kolkata?",
                a: "Absolutely! I work with clients globally. Most of my communication happens via video calls, email, and collaborative tools.",
              },
              {
                q: "What if I need revisions?",
                a: "Every project includes revision rounds. I believe in collaborative refinement until you're completely satisfied with the result.",
              },
            ].map((faq, index) => (
              <ScrollReveal key={faq.q} delay={index * 100}>
                <div className="p-6 border-2 border-background/20">
                  <h3 className="text-lg font-bold mb-3">{faq.q}</h3>
                  <p className="opacity-70 leading-relaxed">{faq.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Process;