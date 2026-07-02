import { motion } from "motion/react";
import { MessageSquare, Quote, Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Marcus Sterling",
      role: "CTO, Horizon Fintech",
      text: "Israel transformed our legacy Python API into a highly optimized, standard-compliant REST backend. Our endpoint latency was reduced by 60%, and the clean code structure made it extremely easy for our internal engineering team to extend.",
      highlight: "60% Latency Reduction",
      rating: 5,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5iUi0OmOc0Q7YrvcqeFhf3mUV6TtRYZzw7V76IEPA3O7IKXXjB-NUbpPHkLTPaQ5nL30bTPcxMOiDAmoNal1aGMhNJIAvt9s2cAX5r3zsrPhGLAcH2HLu3BR_5gV6KC9YnpHt4RZ0PgVQ5hHXPgpedmhX9D6AMUOT3AP_fxYWWZKRTl5HCq2NbpdA3AmbFkUVhJHy4rB2P_KZxYZXNzHBX0S5ttjMm94Qo0nsPgDkCRsv2IMh3zlFOQ", // placeholder avatar
    },
    {
      name: "Sarah Chen",
      role: "Founder, Bloom E-Commerce",
      text: "Working with Israel was absolute friction-free development. He built our custom web application from scratch, designed a robust SQL database structure, and delivered a responsive layout that looks pristine on mobile and desktop alike. Our online conversions have increased by 35% since launch!",
      highlight: "35% Increase in Conversion",
      rating: 5,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAo4nPOYtupj_TmtzCiFi_tKJaZ9tgO72rvV6zGygYrEjl4J18z4glwupBXqd4WUSFAXGtvDZKsd2nge3D0FWouCNhzaF1BNAkS88aI00SKHLkI96mXiKW692wxtWCQQG68rHycLgEPoDT7E49zeWmatfvY5xcs8AqZEKTnZ0vsUMflU-G4i37K3FVEbsydmTEqU4Al95TkQrPOOgRvTRpfp6ldM--3bwBwAfxpiJB63zWB1IdgQVoV0g",
    },
    {
      name: "David Vance",
      role: "Product Manager, Apex Logistics",
      text: "Israel's attention to detail, proactive maintenance, and transparent communication are outstanding. He resolved a complex database indexing bug that had baffled our team for weeks, and delivered the fix on schedule. Truly an expert software developer and a valuable asset.",
      highlight: "Resolved Bottlenecks on Schedule",
      rating: 5,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKkCf7IrMHx-Ai55EFajv9n8_GJQeiWfQDm9nXN-_7R7IIcgCI6qmVY5lllAhPBPi51wOv8QW47wVW7KdWWgXk-UnhA3oPyy9UIKjGOkLL65Bhe7TggZl6lQjkx35G72DKT52qCXfq6W1zXkM9V6USdq_rsh43aFUqOXYSWTSlrvhqqhXDRki6nsBH1cJfArGZpwEW7EMaLYh9IIRIFv2jGyAKuFLrWsUjpHph3eyetrsPILhSttgQgQ",
    }
  ];

  return (
    <section id="testimonials-section" className="py-16 border-t border-outline-variant/10">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/5 border border-secondary/20 w-fit mx-auto">
            <MessageSquare size={12} className="text-secondary animate-pulse" />
            <span className="font-mono text-[10px] font-bold text-secondary uppercase tracking-wider">
              Client Testimonials
            </span>
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-black text-on-surface tracking-tight">
            Trusted by Builders & Founders
          </h2>
          <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
            Real feedback from clients and technology partners. These testimonials represent my unwavering commitment 
            to clean code, scheduled delivery, and high business impact.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="glass-card bg-surface-container-low/35 border border-outline-variant/20 hover:border-secondary/35 p-6 rounded-2xl flex flex-col justify-between shadow-sm relative overflow-hidden text-left"
            >
              {/* Giant decorative quotation mark */}
              <Quote className="absolute right-4 top-4 text-on-surface-variant/10 w-16 h-16 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-secondary text-secondary" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-sans text-[13.5px] text-on-surface-variant leading-relaxed italic">
                  &quot;{rev.text}&quot;
                </p>
              </div>

              {/* Client Info Footer */}
              <div className="mt-8 pt-4 border-t border-outline-variant/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/30 bg-[#07090e]">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-left">
                  <h4 className="font-sans text-xs font-black text-on-surface">
                    {rev.name}
                  </h4>
                  <p className="font-mono text-[10px] text-on-surface-variant">
                    {rev.role}
                  </p>
                  <span className="inline-block mt-1 font-mono text-[9px] text-primary font-bold uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded border border-primary/10">
                    {rev.highlight}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
