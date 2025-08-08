import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Activity, ArrowLeft, CheckCircle } from 'lucide-react'
import Link from "next/link"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">MediTrace</span>
            </Link>
            <Link href="/">
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left side - Benefits */}
          <div className="space-y-8 text-center lg:text-left">
            <div>
              <div className="flex justify-center lg:justify-start mb-4">
                <Badge variant="secondary" className="bg-blue-950/50 text-blue-300 border-blue-800">
                  Start Your Free Trial
                </Badge>
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">
                Join MediTrace Today
              </h1>
              <p className="text-xl text-slate-300 max-w-lg mx-auto lg:mx-0">
                Start securing your pharmaceutical supply chain with our 30-day free trial. No credit card required.
              </p>
            </div>

            <div className="space-y-4 max-w-md mx-auto lg:mx-0">
              {[
                "Complete blockchain traceability",
                "Real-time supply chain monitoring", 
                "Automated compliance reporting",
                "24/7 customer support",
                "Enterprise-grade security"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3 justify-center lg:justify-start">
                  <div className="w-6 h-6 bg-emerald-950/50 border border-emerald-800 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="text-slate-300">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 max-w-md mx-auto lg:mx-0">
              <h3 className="font-semibold text-white mb-2 text-center lg:text-left">Trusted by Healthcare Leaders</h3>
              <p className="text-slate-300 text-sm text-center lg:text-left">
                Join over 500+ pharmaceutical companies already using MediTrace to secure their supply chains.
              </p>
            </div>
          </div>

          {/* Right side - Signup Form */}
          <div className="flex justify-center">
            <div className="w-full max-w-md">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="text-center">
                  <CardTitle className="text-white">Create Your Account</CardTitle>
                  <CardDescription className="text-slate-300">
                    Get started with your free 30-day trial
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        First Name
                      </label>
                      <Input 
                        placeholder="John" 
                        className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Last Name
                      </label>
                      <Input 
                        placeholder="Doe" 
                        className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-400"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Work Email
                    </label>
                    <Input 
                      type="email" 
                      placeholder="john@company.com" 
                      className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-400"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Company Name
                    </label>
                    <Input 
                      placeholder="Your Company" 
                      className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-400"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Password
                    </label>
                    <Input 
                      type="password" 
                      placeholder="Create a strong password" 
                      className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-400"
                    />
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <input 
                      type="checkbox" 
                      id="terms" 
                      className="mt-1 w-4 h-4 text-blue-600 bg-slate-900 border-slate-600 rounded focus:ring-blue-500 flex-shrink-0"
                    />
                    <label htmlFor="terms" className="text-sm text-slate-300">
                      I agree to the{' '}
                      <Link href="/terms" className="text-blue-400 hover:text-blue-300">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link href="/privacy" className="text-blue-400 hover:text-blue-300">
                        Privacy Policy
                      </Link>
                    </label>
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                    Start Free Trial
                  </Button>
                  
                  <div className="text-center">
                    <p className="text-slate-400 text-sm">
                      Already have an account?{' '}
                      <Link href="/login" className="text-blue-400 hover:text-blue-300">
                        Sign in
                      </Link>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
