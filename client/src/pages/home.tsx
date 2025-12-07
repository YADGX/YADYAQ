import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Activity, ShieldCheck, Clock, Users, ArrowRight, HeartPulse } from "lucide-react";
import heroVideo from "@assets/generated_videos/radiology_scan_visualization_with_blue_tint_and_subtle_motion.mp4";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-black">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30 z-10" />
        
        <div className="container relative z-20 px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            Accepting new patients & specialists
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 max-w-4xl mx-auto leading-tight animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Precision Radiology Reviews <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">With Confidence</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            YaqeenMed connects you with verified top-tier radiologists for second opinions and rapid analysis. Secure, fast, and trusted by thousands.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <Link href="/auth">
              <Button size="lg" className="h-12 px-8 text-base bg-teal-600 hover:bg-teal-700 border-none">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="#about">
              <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 bg-background">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">About YaqeenMed</h2>
            <p className="text-lg text-muted-foreground">
              We are bridging the gap between advanced medical imaging and expert human analysis. Our mission is to provide certainty in every diagnosis.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border rounded-2xl p-8 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Verified Specialists</h3>
              <p className="text-muted-foreground">
                Every doctor on our platform undergoes a rigorous vetting process. Only board-certified radiologists with proven track records are accepted.
              </p>
            </div>

            <div className="bg-card border rounded-2xl p-8 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Rapid Turnaround</h3>
              <p className="text-muted-foreground">
                Health concerns can't wait. Our streamlined workflow ensures your images are reviewed and reported on typically within 24-48 hours.
              </p>
            </div>

            <div className="bg-card border rounded-2xl p-8 shadow-sm hover:shadow-md transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Patient-Centric Care</h3>
              <p className="text-muted-foreground">
                We believe in empowering patients with knowledge. Our reports are detailed yet accessible, giving you the clarity you need for your health journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/50 border-y">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <h4 className="text-4xl font-bold text-primary">500+</h4>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Specialists</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold text-primary">12k+</h4>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Reports Delivered</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold text-primary">98%</h4>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Satisfaction Rate</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-4xl font-bold text-primary">24/7</h4>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Platform Availability</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background">
        <div className="container px-4 mx-auto">
          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 md:p-16 text-center overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Ready to get your results reviewed?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of patients who trust YaqeenMed for their radiology second opinions.
              </p>
              <Link href="/auth">
                <Button size="lg" className="h-12 px-8 text-base">
                  Get Started Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
