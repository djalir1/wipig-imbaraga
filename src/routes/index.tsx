import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-women.jpg";
import agricultureImg from "@/assets/agriculture.jpg";
import culinaryImg from "@/assets/culinary.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WIPIG IMBARAGA — Women In Power Investment Group" },
      {
        name: "description",
        content:
          "A women-led cooperative and saving scheme from the immigrant communities of Indianapolis, Indiana. Building resilience, integration, and the American Dream together.",
      },
      { property: "og:title", content: "WIPIG IMBARAGA — Women In Power Investment Group" },
      {
        property: "og:description",
        content:
          "Empowering immigrant women in Indianapolis through savings, culinary services, agriculture, and community integration.",
      },
      { property: "og:image", content: heroImg },
      { property: "twitter:image", content: heroImg },
    ],
  }),
  component: Home,
});

const roadmap = [
  {
    n: "01",
    title: "First General Assembly",
    desc: "Signing the memorandum of establishment of WIPIG IMBARAGA — formalizing our women-led cooperative.",
    owner: "WIPIG Core Team",
    when: "April 11, 2026",
    status: "In Progress",
    active: true,
  },
  {
    n: "02",
    title: "Website & Digital Presence",
    desc: "Launching our online home to grow visibility, mobilize funds, and reach our community.",
    owner: "Secretariat & Partners",
    when: "April 15, 2026",
    status: "In Plans",
  },
  {
    n: "03",
    title: "Governance & Leadership Training",
    desc: "Strengthening the core team's structure, focus, and organizational know-how.",
    owner: "WIPIG Leadership & Partners",
    when: "May 2026",
    status: "In Plans",
  },
  {
    n: "04",
    title: "Culinary Training & Certification",
    desc: "Equipping our women with professional skills for food security and event catering.",
    owner: "WIPIG & Partners",
    when: "May 2026",
    status: "In Plans",
  },
  {
    n: "05",
    title: "Community BBQ Outreach",
    desc: "A neighborhood BBQ in the park to introduce WIPIG to the community we intend to serve.",
    owner: "WIPIG & Partners",
    when: "June 2026",
    status: "In Plans",
  },
  {
    n: "06",
    title: "Culinary Services for Events & Galas",
    desc: "Offering catering for ceremonies, gala dinners, and cultural events to generate funds for the cooperative.",
    owner: "WIPIG & Partners",
    when: "July – October 2026",
    status: "In Plans",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-brand-muted font-sans text-brand-dark">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-brand-muted/90 backdrop-blur-md border-b border-brand-primary/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 py-5">
          <a href="#top" className="flex items-center gap-3">
            <div className="size-10 bg-brand-primary rounded-full flex items-center justify-center text-white font-serif text-xl">
              I
            </div>
            <div className="leading-tight">
              <div className="font-serif text-lg font-bold tracking-tight text-brand-primary">
                WIPIG IMBARAGA
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-brand-dark/50">
                Women In Power · Indianapolis
              </div>
            </div>
          </a>
          <div className="hidden md:flex gap-8 text-xs font-semibold uppercase tracking-widest">
            <a href="#about" className="hover:text-brand-accent transition-colors">About</a>
            <a href="#vision" className="hover:text-brand-accent transition-colors">Vision</a>
            <a href="#roadmap" className="hover:text-brand-accent transition-colors">Roadmap</a>
            <a href="#programs" className="hover:text-brand-accent transition-colors">Programs</a>
            <a href="#contact" className="text-brand-accent">Join Us</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header
        id="top"
        className="relative px-6 lg:px-8 py-16 lg:py-28 grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto"
      >
        <div className="z-10">
          <span className="inline-block px-3 py-1 bg-brand-accent/10 text-brand-accent text-[11px] font-bold uppercase tracking-[0.2em] mb-6 rounded">
            Indianapolis · Indiana
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-8xl leading-[0.9] mb-8">
            Strength in <span className="italic text-brand-primary">Community</span>
          </h1>
          <p className="text-lg lg:text-xl text-brand-dark/70 max-w-xl leading-relaxed mb-10">
            Empowering women from immigrant communities to transform their life trajectories
            through economic integration, mutual development, and the American Dream.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-brand-primary text-white font-semibold rounded-sm hover:bg-brand-primary-dark transition-all duration-300"
            >
              Support Our Mission
            </a>
            <a
              href="#roadmap"
              className="px-8 py-4 border border-brand-primary/20 font-semibold rounded-sm hover:bg-brand-primary/5 transition-all"
            >
              Our 2026 Roadmap
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src={heroImg}
            alt="Immigrant women of WIPIG IMBARAGA standing together in a community garden in Indianapolis"
            width={1200}
            height={1500}
            className="w-full aspect-[4/5] object-cover rounded-2xl shadow-2xl shadow-brand-primary/20"
          />
          <div className="absolute -bottom-8 left-4 sm:-left-8 bg-brand-accent p-7 text-white max-w-xs rounded-lg shadow-xl">
            <p className="font-serif text-2xl italic">"Imbaraga"</p>
            <p className="text-sm opacity-90 mt-2 leading-relaxed">
              A Kinyarwanda word for power and resilience — the heart of our collective journey.
            </p>
          </div>
        </div>
      </header>

      {/* Who we are / Vision / Mission */}
      <section id="about" className="bg-white py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-brand-accent font-bold uppercase tracking-[0.25em] text-xs">
              Who we are
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl mt-4 leading-tight">
              A women's network and cooperative from the immigrant communities of Indiana.
            </h2>
            <p className="text-brand-dark/70 leading-relaxed mt-6 text-lg">
              We gathered together for self-development, community integration, employment
              opportunities, and learning new skills — for the social and economic welfare of our
              families, and to contribute meaningfully to food security and agriculture in the
              state of Indiana.
            </p>
          </div>

          <div
            id="vision"
            className="grid md:grid-cols-3 gap-12 border-t border-brand-primary/10 pt-16"
          >
            <div>
              <span className="text-brand-accent font-bold uppercase tracking-widest text-[11px]">
                01 — Vision
              </span>
              <h3 className="font-serif text-3xl mt-3 mb-4">Resilient women, vital voices.</h3>
              <p className="text-brand-dark/65 leading-relaxed">
                To see immigrant women becoming financially independent, creating their own
                employment, and playing a vital role in American community development.
              </p>
            </div>
            <div>
              <span className="text-brand-accent font-bold uppercase tracking-widest text-[11px]">
                02 — Mission
              </span>
              <h3 className="font-serif text-3xl mt-3 mb-4">Uplifting life standards.</h3>
              <p className="text-brand-dark/65 leading-relaxed">
                Improving the social and economic welfare of immigrant women in Indiana and
                achieving a desirable level of integration into American society.
              </p>
            </div>
            <div>
              <span className="text-brand-accent font-bold uppercase tracking-widest text-[11px]">
                03 — Values
              </span>
              <h3 className="font-serif text-3xl mt-3 mb-4">Mutual development.</h3>
              <p className="text-brand-dark/65 leading-relaxed">
                Sharpening know-how for the American reality, building a saving scheme, and
                strengthening neighborhoods through cooperation and shared opportunity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-16 max-w-2xl">
          <p className="text-brand-accent font-bold uppercase tracking-[0.25em] text-xs mb-4">
            April — October 2026 Initiatives
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl leading-[0.95]">Roadmap 2026</h2>
          <p className="text-brand-dark/65 mt-6 leading-relaxed">
            Six coordinated actions across seven months — from formalizing the cooperative to
            launching commercial culinary services. WIPIG IMBARAGA will rely on partners and
            friends to bring this plan to life.
          </p>
        </div>

        <div className="space-y-4">
          {roadmap.map((item) => (
            <div
              key={item.n}
              className="group bg-white p-6 lg:p-8 border border-brand-primary/5 rounded-xl hover:border-brand-accent transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-6 flex-1">
                  <span className="text-4xl font-serif text-brand-accent/30 group-hover:text-brand-accent transition-colors shrink-0">
                    {item.n}
                  </span>
                  <div>
                    <h4 className="font-serif text-2xl mb-2">{item.title}</h4>
                    <p className="text-brand-dark/60 text-sm leading-relaxed mb-2">{item.desc}</p>
                    <p className="text-[11px] uppercase tracking-widest text-brand-dark/40 font-semibold">
                      {item.owner}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0 md:ml-6">
                  <span className="px-4 py-1.5 bg-brand-primary/5 text-brand-primary text-xs font-bold rounded-full whitespace-nowrap">
                    {item.when}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={
                        item.active
                          ? "size-2 rounded-full bg-emerald-500 animate-pulse"
                          : "size-2 rounded-full bg-stone-300"
                      }
                    />
                    <span
                      className={
                        item.active
                          ? "text-xs font-bold uppercase tracking-tighter"
                          : "text-xs font-bold uppercase tracking-tighter opacity-50"
                      }
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Where We Grow */}
      <section id="programs" className="bg-brand-primary text-white py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-brand-accent-soft font-bold uppercase tracking-[0.25em] text-xs mb-4">
              Our Programs
            </p>
            <h2 className="font-serif text-5xl mb-10">Where We Grow</h2>
            <ul className="space-y-10">
              <li className="flex gap-6">
                <span className="size-12 border border-white/20 rounded-full flex items-center justify-center shrink-0 font-serif">
                  01
                </span>
                <div>
                  <h5 className="text-xl font-serif mb-2">Agriculture & Food Security</h5>
                  <p className="text-white/70 leading-relaxed">
                    Contributing to Indiana's local food systems while building technical
                    agricultural skills among our members.
                  </p>
                </div>
              </li>
              <li className="flex gap-6">
                <span className="size-12 border border-white/20 rounded-full flex items-center justify-center shrink-0 font-serif">
                  02
                </span>
                <div>
                  <h5 className="text-xl font-serif mb-2">The Saving Scheme</h5>
                  <p className="text-white/70 leading-relaxed">
                    A women-led savings cooperative fostering collective investment, mutual
                    development, and personal financial independence.
                  </p>
                </div>
              </li>
              <li className="flex gap-6">
                <span className="size-12 border border-white/20 rounded-full flex items-center justify-center shrink-0 font-serif">
                  03
                </span>
                <div>
                  <h5 className="text-xl font-serif mb-2">Culinary Services</h5>
                  <p className="text-white/70 leading-relaxed">
                    Catering ceremonies, galas, and cultural dinners — generating funds for the
                    cooperative and creating employment for our women.
                  </p>
                </div>
              </li>
              <li className="flex gap-6">
                <span className="size-12 border border-white/20 rounded-full flex items-center justify-center shrink-0 font-serif">
                  04
                </span>
                <div>
                  <h5 className="text-xl font-serif mb-2">Learning & Integration</h5>
                  <p className="text-white/70 leading-relaxed">
                    Adapting know-how to the American reality so our families can flourish, not
                    just adapt.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={agricultureImg}
              loading="lazy"
              width={600}
              height={800}
              alt="Hands harvesting fresh organic vegetables in a community garden"
              className="w-full aspect-[3/4] object-cover rounded-lg"
            />
            <img
              src={culinaryImg}
              loading="lazy"
              width={600}
              height={800}
              alt="Women cooking traditional dishes together in a professional kitchen"
              className="w-full aspect-[3/4] object-cover rounded-lg mt-12"
            />
          </div>
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="contact" className="bg-brand-cream py-24 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand-accent font-bold uppercase tracking-[0.25em] text-xs mb-6">
            Partner With Us
          </p>
          <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05] mb-8">
            Walk with us toward the <span className="italic text-brand-primary">American Dream</span>.
          </h2>
          <p className="text-brand-dark/70 max-w-2xl mx-auto leading-relaxed mb-10 text-lg">
            WIPIG IMBARAGA relies on the generosity of partners and friends to deliver this plan.
            If you would like to support, collaborate, or book our culinary services for an event,
            we would love to hear from you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:info@wipig-imbaraga.org"
              className="px-8 py-4 bg-brand-primary text-white font-semibold rounded-sm hover:bg-brand-primary-dark transition-colors"
            >
              info@wipig-imbaraga.org
            </a>
            <a
              href="mailto:info@wipig-imbaraga.org?subject=Partnership%20Inquiry"
              className="px-8 py-4 border border-brand-primary/20 font-semibold rounded-sm hover:bg-brand-primary/5 transition-all"
            >
              Become a Partner
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-muted py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto border-t border-brand-primary/10 pt-16 flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-6">
              <div className="size-8 bg-brand-primary rounded-full flex items-center justify-center text-white font-serif text-sm">
                I
              </div>
              <span className="font-serif text-lg font-bold">WIPIG IMBARAGA</span>
            </div>
            <p className="text-sm text-brand-dark/60 leading-relaxed">
              Women In Power Investment Group LLC. Empowering the immigrant community of
              Indianapolis since 2026.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h6 className="font-bold uppercase tracking-widest text-xs mb-4">Contact</h6>
              <p className="text-sm text-brand-dark/60">Indianapolis, IN</p>
              <p className="text-sm text-brand-dark/60">info@wipig-imbaraga.org</p>
            </div>
            <div>
              <h6 className="font-bold uppercase tracking-widest text-xs mb-4">Explore</h6>
              <a href="#about" className="block text-sm text-brand-dark/60 hover:text-brand-accent">About</a>
              <a href="#roadmap" className="block text-sm text-brand-dark/60 hover:text-brand-accent">Roadmap</a>
              <a href="#programs" className="block text-sm text-brand-dark/60 hover:text-brand-accent">Programs</a>
            </div>
            <div>
              <h6 className="font-bold uppercase tracking-widest text-xs mb-4">Legal</h6>
              <p className="text-sm text-brand-dark/60 italic">
                Memorandum of Establishment in progress.
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 text-[10px] font-bold uppercase tracking-widest text-brand-dark/30">
          © 2026 Women In Power Investment Group LLC · All Rights Reserved
        </div>
      </footer>
    </div>
  );
}
