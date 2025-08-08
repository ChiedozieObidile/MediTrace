import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Eye, Zap, Users, CheckCircle, ArrowRight, Activity, Lock, Globe, Truck, Building2, FileText, Sparkles, TrendingUp, Award } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { AnimatedBackground } from "@/components/animated-background"
import { AnimatedCounter } from "@/components/animated-counter"
import { FloatingElements } from "@/components/floating-elements"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-500">
      <AnimatedBackground />
      <FloatingElements />
      
      {/* Navigation */}
      <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-lg">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white">MediTrace</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors duration-200">
                Features
              </Link>
              <Link href="#how-it-works" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors duration-200">
                How it Works
              </Link>
              <Link href="#benefits" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors duration-200">
                Benefits
              </Link>
              <Link href="/docs">
                <Button variant="outline" className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-all duration-200">
                  Documentation
                </Button>
              </Link>
              <ThemeToggle />
              <Link href="/signup">
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5 dark:from-blue-600/10 dark:to-indigo-600/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div className="space-y-6">
                <div className="flex justify-center lg:justify-start">
                  <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800 animate-pulse">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Blockchain-Powered Healthcare
                  </Badge>
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
                  Transparent Medical Supply Chain
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 animate-gradient">
                    {' '}Tracing
                  </span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Ensure authenticity, prevent counterfeiting, and maintain complete transparency 
                  in pharmaceutical supply chains using cutting-edge blockchain technology.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white w-full sm:w-auto shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                    Start Tracing
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button size="lg" variant="outline" className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white w-full sm:w-auto transition-all duration-300 hover:scale-105">
                    View Demo
                  </Button>
                </Link>
              </div>
              <div className="flex items-center space-x-8 pt-4 justify-center lg:justify-start">
                <div className="text-center group">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white group-hover:scale-110 transition-transform duration-200">
                    <AnimatedCounter end={99.9} suffix="%" />
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Accuracy</div>
                </div>
                <div className="text-center group">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white group-hover:scale-110 transition-transform duration-200">24/7</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Monitoring</div>
                </div>
                <div className="text-center group">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white group-hover:scale-110 transition-transform duration-200">
                    <AnimatedCounter end={100} suffix="%" />
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Transparent</div>
                </div>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative z-10 max-w-lg w-full group">
                <Image
                  src="/medical-blockchain-network.png"
                  alt="MediTrace Platform"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full h-auto group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-2xl blur-3xl transform translate-x-4 translate-y-4 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-slate-600 dark:text-slate-400 mb-8">Trusted by leading healthcare organizations worldwide</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center mb-16">
              {[
                { name: 'PharmaCorp', color: 'from-blue-500 to-blue-600' },
                { name: 'MediGlobal', color: 'from-emerald-500 to-emerald-600' },
                { name: 'HealthTech', color: 'from-purple-500 to-purple-600' },
                { name: 'BioSecure', color: 'from-orange-500 to-orange-600' }
              ].map((company, index) => (
                <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                  <div className={`w-20 h-20 bg-gradient-to-br ${company.color} rounded-xl mx-auto mb-3 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                    <span className="text-sm font-bold text-white">{company.name.slice(0, 2)}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{company.name}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-emerald-500/25">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Industry Leader</h3>
              <p className="text-slate-600 dark:text-slate-400">Recognized as the top blockchain solution for healthcare supply chains</p>
            </div>
            
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/25">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Proven Results</h3>
              <p className="text-slate-600 dark:text-slate-400">
                <AnimatedCounter end={500} suffix="+" /> companies have reduced counterfeit incidents by 95%
              </p>
            </div>
            
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/25">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Enterprise Security</h3>
              <p className="text-slate-600 dark:text-slate-400">Bank-level security with 99.99% uptime guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800">
              Core Features
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
              Built for Healthcare Excellence
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Advanced blockchain technology meets healthcare needs with enterprise-grade security and transparency.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Immutable Records",
                description: "Every transaction is permanently recorded on the blockchain, ensuring data integrity and preventing tampering.",
                color: "from-blue-500 to-blue-600",
                hoverColor: "hover:shadow-blue-500/10"
              },
              {
                icon: Eye,
                title: "Real-time Tracking",
                description: "Monitor pharmaceutical products throughout the entire supply chain with real-time visibility.",
                color: "from-indigo-500 to-indigo-600",
                hoverColor: "hover:shadow-indigo-500/10"
              },
              {
                icon: Zap,
                title: "Smart Contracts",
                description: "Automated verification and compliance checks ensure products meet regulatory standards.",
                color: "from-emerald-500 to-emerald-600",
                hoverColor: "hover:shadow-emerald-500/10"
              },
              {
                icon: Lock,
                title: "Secure Authentication",
                description: "Multi-layer security protocols protect sensitive medical data and prevent unauthorized access.",
                color: "from-purple-500 to-purple-600",
                hoverColor: "hover:shadow-purple-500/10"
              },
              {
                icon: Globe,
                title: "Global Compliance",
                description: "Built-in compliance with international healthcare regulations and standards.",
                color: "from-orange-500 to-orange-600",
                hoverColor: "hover:shadow-orange-500/10"
              },
              {
                icon: Users,
                title: "Multi-stakeholder",
                description: "Connect manufacturers, distributors, pharmacies, and healthcare providers seamlessly.",
                color: "from-teal-500 to-teal-600",
                hoverColor: "hover:shadow-teal-500/10"
              }
            ].map((feature, index) => (
              <Card key={index} className={`bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-all duration-300 hover:shadow-xl ${feature.hoverColor} group hover:scale-105`}>
                <CardHeader>
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-slate-900 dark:text-white">{feature.title}</CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white dark:bg-slate-950/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800">
              Process Flow
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
              How MediTrace Works
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              A simple, secure process that ensures complete transparency from manufacturer to patient.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                icon: FileText,
                title: "Registration",
                description: "Manufacturers register products with unique blockchain identifiers and batch information.",
                color: "from-blue-500 to-blue-600"
              },
              {
                step: 2,
                icon: Truck,
                title: "Distribution",
                description: "Track products through the supply chain with automated updates at each checkpoint.",
                color: "from-indigo-500 to-indigo-600"
              },
              {
                step: 3,
                icon: CheckCircle,
                title: "Verification",
                description: "Pharmacies and healthcare providers verify authenticity before dispensing to patients.",
                color: "from-emerald-500 to-emerald-600"
              },
              {
                step: 4,
                icon: Building2,
                title: "Patient Care",
                description: "Patients receive verified, authentic medications with complete traceability history.",
                color: "from-purple-500 to-purple-600"
              }
            ].map((step, index) => (
              <div key={index} className="text-center space-y-4 group">
                <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <div className="relative">
                  <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 rounded-full flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                </div>
                <p className="text-slate-600 dark:text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-slate-50 dark:bg-slate-900/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
                  Key Benefits
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
                  Transforming Healthcare Supply Chains
                </h2>
                <p className="text-xl text-slate-600 dark:text-slate-300">
                  MediTrace delivers measurable improvements in safety, efficiency, and trust across the entire healthcare ecosystem.
                </p>
              </div>
              
              <div className="space-y-6">
                {[
                  {
                    title: "Counterfeit Prevention",
                    description: "Eliminate fake medications with immutable blockchain verification.",
                    color: "emerald"
                  },
                  {
                    title: "Regulatory Compliance",
                    description: "Automated compliance reporting and audit trails for regulatory bodies.",
                    color: "blue"
                  },
                  {
                    title: "Rapid Recall Management",
                    description: "Instantly identify and recall specific batches when safety issues arise.",
                    color: "indigo"
                  },
                  {
                    title: "Cost Reduction",
                    description: "Reduce operational costs through automated processes and reduced fraud.",
                    color: "purple"
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className={`w-8 h-8 bg-${benefit.color}-100 dark:bg-${benefit.color}-950/50 border border-${benefit.color}-200 dark:border-${benefit.color}-800 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <CheckCircle className={`w-5 h-5 text-${benefit.color}-600 dark:text-${benefit.color}-400`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{benefit.title}</h3>
                      <p className="text-slate-600 dark:text-slate-300">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative flex justify-center">
              <div className="relative z-10 max-w-lg w-full group">
                <Image
                  src="/healthcare-benefits-dashboard.png"
                  alt="Healthcare Benefits Dashboard"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full h-auto group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-2xl animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/20 dark:bg-slate-950/40"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-16 h-16 bg-white/10 rounded-lg rotate-45 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Ready to Secure Your Supply Chain?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join leading healthcare organizations using MediTrace to ensure patient safety and regulatory compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/demo">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  Schedule Demo
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 transition-all duration-300 hover:scale-105">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 py-16 border-t border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">MediTrace</span>
              </div>
              <p className="text-slate-400">
                Securing healthcare supply chains with blockchain technology for a safer tomorrow.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4">Product</h3>
              <div className="space-y-2">
                <Link href="/features" className="block text-slate-400 hover:text-white transition-colors duration-200">Features</Link>
                <Link href="/pricing" className="block text-slate-400 hover:text-white transition-colors duration-200">Pricing</Link>
                <Link href="/docs" className="block text-slate-400 hover:text-white transition-colors duration-200">Documentation</Link>
                <Link href="/api" className="block text-slate-400 hover:text-white transition-colors duration-200">API</Link>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <div className="space-y-2">
                <Link href="/about" className="block text-slate-400 hover:text-white transition-colors duration-200">About</Link>
                <Link href="/blog" className="block text-slate-400 hover:text-white transition-colors duration-200">Blog</Link>
                <Link href="/careers" className="block text-slate-400 hover:text-white transition-colors duration-200">Careers</Link>
                <Link href="/contact" className="block text-slate-400 hover:text-white transition-colors duration-200">Contact</Link>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <div className="space-y-2">
                <Link href="/help" className="block text-slate-400 hover:text-white transition-colors duration-200">Help Center</Link>
                <Link href="/community" className="block text-slate-400 hover:text-white transition-colors duration-200">Community</Link>
                <Link href="/status" className="block text-slate-400 hover:text-white transition-colors duration-200">Status</Link>
                <Link href="/security" className="block text-slate-400 hover:text-white transition-colors duration-200">Security</Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400">
              © {new Date().getFullYear()} MediTrace. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors duration-200">Privacy</Link>
              <Link href="/terms" className="text-slate-400 hover:text-white transition-colors duration-200">Terms</Link>
              <Link href="/cookies" className="text-slate-400 hover:text-white transition-colors duration-200">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
