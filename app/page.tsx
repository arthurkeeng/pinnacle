import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Globe, Zap, Users, TrendingUp, Leaf, Shield, Heart, Lightbulb } from "lucide-react"

export default function PinnacleLanding() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/5 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-serif font-bold text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-tight">
            Bridging Global Enterprise and Emerging Markets
          </h1>
          <p className="font-sans text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto mb-8 leading-relaxed">
            Pinnacle is a global investment firm powering energy businesses and managing diverse investments across
            Africa and the Middle East. We connect ambitious companies to high-growth markets, shaping strategies that
            drive long-term growth and meaningful impact.
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-medium px-8 py-3"
          >
            Explore Our Story
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-6">
                Redefining Investment Beyond Borders
              </h2>
              <p className="font-sans text-muted-foreground leading-relaxed mb-6">
                We are more than an investment firm, we are a trusted growth partner. From our roots in Nigeria to our
                global expansion, Pinnacle has always focused on building enduring legacies.
              </p>
              <p className="font-sans text-muted-foreground leading-relaxed">
                Profit is measured not just in numbers but in the lives we transform, the jobs we create, and the
                communities we empower.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center border-border">
                <CardContent className="p-0">
                  <div className="text-3xl font-serif font-bold text-primary mb-2">10+</div>
                  <div className="font-sans text-sm text-muted-foreground">Countries</div>
                </CardContent>
              </Card>
              <Card className="p-6 text-center border-border">
                <CardContent className="p-0">
                  <div className="text-3xl font-serif font-bold text-primary mb-2">$1B+</div>
                  <div className="font-sans text-sm text-muted-foreground">Investments</div>
                </CardContent>
              </Card>
              <Card className="p-6 text-center border-border">
                <CardContent className="p-0">
                  <div className="text-3xl font-serif font-bold text-primary mb-2">10K+</div>
                  <div className="font-sans text-sm text-muted-foreground">Jobs Created</div>
                </CardContent>
              </Card>
              <Card className="p-6 text-center border-border">
                <CardContent className="p-0">
                  <div className="text-3xl font-serif font-bold text-primary mb-2">200K+</div>
                  <div className="font-sans text-sm text-muted-foreground">Homes Powered</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-6">What We Do</h2>
            <p className="font-sans text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              At Pinnacle, we put our partners and communities at the center of everything we do. Our role is simple: to
              help you unlock growth, expand into new territories, and create impact that lasts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-semibold text-xl text-foreground mb-3">Capital Deployment</h3>
                <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                  We provide strategic investments in energy and high-growth sectors, giving companies the resources
                  they need to scale efficiently and sustainably.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif font-semibold text-xl text-foreground mb-3">Market Access</h3>
                <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                  Pinnacle simplifies the process of expanding into Africa and the Middle East by connecting you with
                  trusted partners and navigating regulatory bottlenecks.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-semibold text-xl text-foreground mb-3">Advisory Services</h3>
                <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                  Our expertise goes beyond funding. From strategy to execution, we provide market intelligence and
                  operational guidance.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Leaf className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif font-semibold text-xl text-foreground mb-3">ESG & Impact</h3>
                <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                  We believe sustainable growth matters. Every investment considers environmental, social, and
                  governance factors for lasting positive impact.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-sans font-medium px-8 py-3"
            >
              Partner With Pinnacle
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-6">Our Core Values</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-xl text-foreground mb-3">Legacy Building</h3>
              <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                We create enduring value, building sustainable businesses and communities that thrive for generations.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-serif font-semibold text-xl text-foreground mb-3">Partnership & Collaboration</h3>
              <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                We succeed together — growth is shared with our partners, stakeholders, and communities.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-xl text-foreground mb-3">Sustainability</h3>
              <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                We drive responsible growth, ensuring lasting financial, environmental, and social returns.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-serif font-semibold text-xl text-foreground mb-3">Innovation</h3>
              <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                We embrace bold ideas and deliver forward-looking solutions across energy and investment sectors.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-xl text-foreground mb-3">Integrity</h3>
              <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                We uphold the highest standards of transparency and accountability, fostering credibility and lasting
                trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-6">Our Impact at a Glance</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
            <Card className="p-4 text-center border-border">
              <CardContent className="p-0">
                <div className="text-2xl font-serif font-bold text-primary mb-1">400+</div>
                <div className="font-sans text-xs text-muted-foreground">MW Energy Projects</div>
              </CardContent>
            </Card>

            <Card className="p-4 text-center border-border">
              <CardContent className="p-0">
                <div className="text-2xl font-serif font-bold text-primary mb-1">200K+</div>
                <div className="font-sans text-xs text-muted-foreground">Homes Powered</div>
              </CardContent>
            </Card>

            <Card className="p-4 text-center border-border">
              <CardContent className="p-0">
                <div className="text-2xl font-serif font-bold text-primary mb-1">10K+</div>
                <div className="font-sans text-xs text-muted-foreground">Jobs Created</div>
              </CardContent>
            </Card>

            <Card className="p-4 text-center border-border">
              <CardContent className="p-0">
                <div className="text-2xl font-serif font-bold text-primary mb-1">$1B+</div>
                <div className="font-sans text-xs text-muted-foreground">Cross-Border Investments</div>
              </CardContent>
            </Card>

            <Card className="p-4 text-center border-border">
              <CardContent className="p-0">
                <div className="text-2xl font-serif font-bold text-primary mb-1">50+</div>
                <div className="font-sans text-xs text-muted-foreground">Strategic Partnerships</div>
              </CardContent>
            </Card>

            <Card className="p-4 text-center border-border">
              <CardContent className="p-0">
                <div className="text-2xl font-serif font-bold text-primary mb-1">10+</div>
                <div className="font-sans text-xs text-muted-foreground">Countries Operated</div>
              </CardContent>
            </Card>

            <Card className="p-4 text-center border-border">
              <CardContent className="p-0">
                <div className="text-2xl font-serif font-bold text-primary mb-1">250</div>
                <div className="font-sans text-xs text-muted-foreground">MW Renewable Capacity</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-6">
            Let's Build the Future Together
          </h2>
          <p className="font-sans text-lg text-muted-foreground mb-8 leading-relaxed">
            Ready to unlock growth opportunities in emerging markets? Partner with Pinnacle to create lasting impact.
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-medium px-8 py-3"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 bg-card border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <h3 className="font-serif font-bold text-2xl text-foreground mb-4">Pinnacle</h3>
              <p className="font-sans text-muted-foreground leading-relaxed mb-6">
                Bridging global enterprise and emerging markets through strategic investments and sustainable growth.
              </p>
              <div className="space-y-2">
                <p className="font-sans text-sm text-muted-foreground">
                  <strong>Address:</strong> Oniru Street, Victoria Island, Lagos
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-serif font-semibold text-lg text-foreground mb-4">Connect</h4>
              <div className="space-y-2">
                <a
                  href="#"
                  className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors block"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors block"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors block"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-serif font-semibold text-lg text-foreground mb-4">Company</h4>
              <div className="space-y-2">
                <a
                  href="#"
                  className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors block"
                >
                  About Us
                </a>
                <a
                  href="#"
                  className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors block"
                >
                  Our Story
                </a>
                <a
                  href="#"
                  className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors block"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 text-center">
            <p className="font-sans text-sm text-muted-foreground">© 2025 Pinnacle. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
