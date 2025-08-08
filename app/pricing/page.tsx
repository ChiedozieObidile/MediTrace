import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, ArrowLeft, Check, Star, Zap, Shield, Users } from 'lucide-react'
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Navigation */}
      <nav className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-900 dark:text-white">MediTrace</span>
              </Link>
              <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800">
                Pricing
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Link href="/">
                <Button variant="outline" className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Choose the perfect plan for your organization. All plans include our core blockchain traceability features.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Starter Plan */}
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 relative">
            <CardHeader>
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="w-5 h-5 text-blue-500" />
                <CardTitle className="text-slate-900 dark:text-white">Starter</CardTitle>
              </div>
              <div className="mb-4">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">$500</span>
                <span className="text-slate-600 dark:text-slate-400">/month</span>
              </div>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Perfect for small pharmaceutical companies getting started with blockchain traceability.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Up to 1,000 products/month</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Basic blockchain tracking</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Email support</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Standard API access</span>
                </li>
              </ul>
              <Link href="/signup">
                <Button className="w-full" variant="outline">
                  Get Started
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Professional Plan */}
          <Card className="bg-white dark:bg-slate-900 border-blue-200 dark:border-blue-800 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-blue-600 text-white">
                <Star className="w-3 h-3 mr-1" />
                Most Popular
              </Badge>
            </div>
            <CardHeader>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="w-5 h-5 text-blue-500" />
                <CardTitle className="text-slate-900 dark:text-white">Professional</CardTitle>
              </div>
              <div className="mb-4">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">$2,500</span>
                <span className="text-slate-600 dark:text-slate-400">/month</span>
              </div>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Ideal for growing companies with advanced compliance and integration needs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Up to 10,000 products/month</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Advanced analytics & reporting</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Priority support (24/7)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Custom integrations</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Compliance automation</span>
                </li>
              </ul>
              <Link href="/signup">
                <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  Get Started
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Enterprise Plan */}
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 relative">
            <CardHeader>
              <div className="flex items-center space-x-2 mb-4">
                <Users className="w-5 h-5 text-blue-500" />
                <CardTitle className="text-slate-900 dark:text-white">Enterprise</CardTitle>
              </div>
              <div className="mb-4">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">Custom</span>
              </div>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Tailored solutions for large enterprises with complex supply chain requirements.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Unlimited products</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Dedicated account manager</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">Custom blockchain network</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">On-premise deployment</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-slate-600 dark:text-slate-300">SLA guarantees</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="w-full" variant="outline">
                  Contact Sales
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                  Can I change plans at any time?
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                  Is there a free trial available?
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Yes, we offer a 30-day free trial for all plans. No credit card required to get started.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                  What happens if I exceed my product limit?
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  We'll notify you when you approach your limit. You can either upgrade your plan or pay for additional products at $0.50 per product.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
