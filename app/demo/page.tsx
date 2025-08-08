import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, ArrowLeft, Play, Package, Truck, CheckCircle, MapPin } from 'lucide-react'
import Link from "next/link"

export default function DemoPage() {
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
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="bg-blue-950/50 text-blue-300 border-blue-800 mb-4">
            Interactive Demo
          </Badge>
          <h1 className="text-4xl font-bold text-white mb-4">
            See MediTrace in Action
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Follow a pharmaceutical product through its complete journey from manufacturer to patient
          </p>
        </div>

        {/* Demo Video Placeholder */}
        <div className="flex justify-center mb-12">
          <Card className="bg-slate-800/50 border-slate-700 w-full max-w-4xl">
            <CardContent className="p-8">
              <div className="aspect-video bg-slate-900/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20"></div>
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-105 transition-transform">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Interactive Product Journey</h3>
                  <p className="text-slate-300">Click to start the demo</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Demo Steps */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Demo Scenario</h2>
            <div className="space-y-4">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <Package className="w-4 h-4 text-white" />
                    </div>
                    <CardTitle className="text-white text-lg">Product: Insulin Pen</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Batch ID:</span>
                      <span className="text-white">INS-2024-0847</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Manufacturer:</span>
                      <span className="text-white">MediCorp Industries</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Production Date:</span>
                      <span className="text-white">Jan 15, 2024</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Expiry Date:</span>
                      <span className="text-white">Jan 15, 2026</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Journey Timeline</h2>
            <div className="space-y-4">
              {[
                {
                  step: 1,
                  title: "Manufacturing",
                  description: "Product created and registered on blockchain",
                  location: "MediCorp Facility, Germany",
                  status: "completed",
                  icon: Package
                },
                {
                  step: 2,
                  title: "Quality Control",
                  description: "Batch tested and verified for safety",
                  location: "QC Lab, Germany",
                  status: "completed",
                  icon: CheckCircle
                },
                {
                  step: 3,
                  title: "Distribution",
                  description: "Shipped to regional distribution center",
                  location: "In Transit to NYC",
                  status: "active",
                  icon: Truck
                },
                {
                  step: 4,
                  title: "Pharmacy",
                  description: "Received at local pharmacy",
                  location: "Central Pharmacy, NYC",
                  status: "pending",
                  icon: MapPin
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    item.status === 'completed' ? 'bg-emerald-600' :
                    item.status === 'active' ? 'bg-blue-600' :
                    'bg-slate-600'
                  }`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${
                          item.status === 'completed' ? 'bg-emerald-950/50 text-emerald-300 border-emerald-800' :
                          item.status === 'active' ? 'bg-blue-950/50 text-blue-300 border-blue-800' :
                          'bg-slate-700 text-slate-300'
                        }`}
                      >
                        {item.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-300 mb-1">{item.description}</p>
                    <p className="text-xs text-slate-400">{item.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 border-blue-800/50">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to implement MediTrace?
              </h3>
              <p className="text-slate-300 mb-6">
                Start securing your pharmaceutical supply chain today
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/signup">
                  <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                    Start Free Trial
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
