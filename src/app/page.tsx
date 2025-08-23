import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Users,
  Video,
  MessageCircle,
  FileText,
  CheckSquare,
  ArrowRight,
  Star,
  Zap,
  Shield,
  Globe,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">
                  W
                </span>
              </div>
              <span className="font-heading font-black text-2xl text-foreground">
                Workly
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#products"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Products
              </a>
              <a
                href="#features"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#testimonials"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Reviews
              </a>
              <Button variant="outline" size="sm">
                Sign In
              </Button>
              <Button size="sm" className="bg-accent hover:bg-accent/90">
                Get Started Free
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Badge
              variant="secondary"
              className="mb-6 bg-accent/10 text-accent border-accent/20"
            >
              <Zap className="w-3 h-3 mr-1" />
              100% Free Forever
            </Badge>

            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
              Power Up Your <span className="text-accent">Productivity</span>
              <br />
              Without Limits
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Get everything you need to collaborate and stay organized.
              Contacts, meetings, chat, notes, and tasks - all in one free
              workspace. No credits, no plans, no limits.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-lg px-8 py-6"
              >
                Start Working for Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 bg-transparent"
              >
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Secure & Private
              </div>
              <div className="flex items-center">
                <Globe className="w-4 h-4 mr-1" />
                Works Everywhere
              </div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1" />
                No Setup Required
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-foreground mb-4">
              Five Essential Tools, One Platform
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to stay productive and connected with your
              team, completely free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Users,
                title: "Contacts",
                description:
                  "Organize and manage all your professional contacts in one secure place.",
                color: "text-blue-600",
              },
              {
                icon: Video,
                title: "Meet",
                description:
                  "High-quality video calls and screen sharing for seamless collaboration.",
                color: "text-green-600",
              },
              {
                icon: MessageCircle,
                title: "Chat",
                description:
                  "Real-time messaging with teams, channels, and direct conversations.",
                color: "text-purple-600",
              },
              {
                icon: FileText,
                title: "Notes",
                description:
                  "Create, edit, and share documents with powerful formatting tools.",
                color: "text-orange-600",
              },
              {
                icon: CheckSquare,
                title: "Tasks",
                description:
                  "Track projects, assign tasks, and meet deadlines with ease.",
                color: "text-red-600",
              },
            ].map((product, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-accent/50"
              >
                <CardHeader className="pb-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors`}
                  >
                    <product.icon
                      className={`w-6 h-6 ${product.color} group-hover:text-accent transition-colors`}
                    />
                  </div>
                  <CardTitle className="font-heading font-bold text-xl">
                    {product.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {product.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-foreground mb-4">
              Why Choose Workly?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built for modern teams who need powerful tools without the premium
              price tag.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "100% Free Forever",
                description:
                  "No hidden costs, no premium plans, no credit limits. Everything is free, always.",
                icon: "💰",
              },
              {
                title: "Enterprise Security",
                description:
                  "Bank-level encryption and security measures to keep your data safe.",
                icon: "🔒",
              },
              {
                title: "Works Everywhere",
                description:
                  "Access your workspace from any device, anywhere in the world.",
                icon: "🌍",
              },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-heading font-bold text-xl mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-foreground mb-4">
              Loved by Teams Worldwide
            </h2>
            <p className="text-lg text-muted-foreground">
              See what people are saying about Workly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                quote:
                  "Workly replaced our entire productivity stack. The fact that it's completely free is incredible.",
                author: "Sarah Chen",
                role: "Product Manager",
              },
              {
                quote:
                  "Finally, a workspace tool that doesn't nickel and dime you for basic features. Workly just works.",
                author: "Marcus Rodriguez",
                role: "Startup Founder",
              },
              {
                quote:
                  "Our team productivity increased 40% after switching to Workly. The integrated tools are game-changing.",
                author: "Emily Johnson",
                role: "Team Lead",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-border/50">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-foreground mb-4 leading-relaxed">
                    &ldquo;{testimonial.quote};
                  </p>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent rounded-2xl p-8 lg:p-12 text-center">
            <h2 className="font-heading font-black text-3xl lg:text-4xl text-accent-foreground mb-4">
              Transform Your Workspace Today
            </h2>
            <p className="text-lg text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
              Join thousands of teams who&rsquo;ve made the switch to Workly.
              Get started in seconds, no credit card required.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto mb-6">
              <Input
                placeholder="Enter your email"
                className="bg-background/10 border-accent-foreground/20 text-accent-foreground placeholder:text-accent-foreground/60"
              />
              <Button
                variant="secondary"
                size="lg"
                className="bg-background text-accent hover:bg-background/90 whitespace-nowrap"
              >
                Get Started Free
              </Button>
            </div>

            <p className="text-sm text-accent-foreground/60">
              No spam, no commitments. Start working in under 30 seconds.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-lg">
                    W
                  </span>
                </div>
                <span className="font-heading font-black text-xl text-foreground">
                  Workly
                </span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                The free workspace platform that powers productivity without
                limits.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Contacts
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Meet
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Chat
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Notes
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Tasks
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Status
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Community
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Workly. All rights reserved. Built with ❤️ for productive
              teams.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
