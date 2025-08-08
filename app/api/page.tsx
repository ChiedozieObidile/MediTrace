import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, ArrowLeft, Code, Copy, ExternalLink } from 'lucide-react'
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function ApiPage() {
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
                API Reference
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
            MediTrace API Reference
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Integrate MediTrace into your systems with our comprehensive RESTful API.
          </p>
        </div>

        {/* Quick Start */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 mb-8">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white flex items-center">
              <Code className="w-5 h-5 mr-2" />
              Quick Start
            </CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-300">
              Get started with the MediTrace API in minutes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Base URL</h3>
                <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg flex items-center justify-between">
                  <code className="text-sm text-slate-700 dark:text-slate-300">https://api.meditrace.com/v1</code>
                  <Button variant="ghost" size="sm">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Authentication</h3>
                <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg">
                  <code className="text-sm text-slate-700 dark:text-slate-300">
                    Authorization: Bearer YOUR_API_KEY
                  </code>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Endpoints */}
        <div className="grid gap-6 mb-8">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
            <CardHeader>
              <CardTitle className="text-slate-900 dark:text-white">Products API</CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Manage pharmaceutical products on the blockchain
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">POST</Badge>
                    <code className="text-sm text-slate-700 dark:text-slate-300">/products</code>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">Create a new product on the blockchain</p>
                  <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded text-xs">
                    <pre className="text-slate-700 dark:text-slate-300">{`{
  "name": "Aspirin 100mg",
  "batchId": "ASP-2024-001",
  "manufacturer": "PharmaCorp",
  "expiryDate": "2026-01-15"
}`}</pre>
                  </div>
                </div>
                
                <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">GET</Badge>
                    <code className="text-sm text-slate-700 dark:text-slate-300">/products/{"{id}"}</code>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Retrieve product information and blockchain history</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
            <CardHeader>
              <CardTitle className="text-slate-900 dark:text-white">Tracking API</CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Update product location and status in the supply chain
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300">PUT</Badge>
                  <code className="text-sm text-slate-700 dark:text-slate-300">/tracking/{"{id}"}/location</code>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">Update product location in supply chain</p>
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded text-xs">
                  <pre className="text-slate-700 dark:text-slate-300">{`{
  "location": "Distribution Center A",
  "coordinates": {
    "lat": 40.7128,
    "lng": -74.0060
  },
  "timestamp": "2024-01-15T10:30:00Z"
}`}</pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SDKs */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 mb-8">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white">Official SDKs</CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-300">
              Use our official SDKs for faster integration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">JavaScript/Node.js</h3>
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded text-sm mb-3">
                  <code className="text-slate-700 dark:text-slate-300">npm install @meditrace/sdk</code>
                </div>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Docs
                </Button>
              </div>
              
              <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Python</h3>
                <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded text-sm mb-3">
                  <code className="text-slate-700 dark:text-slate-300">pip install meditrace-sdk</code>
                </div>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Docs
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Need Help Getting Started?
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Our technical team is here to help you integrate MediTrace successfully.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/docs">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  Full Documentation
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-blue-300 dark:border-blue-600 text-blue-700 dark:text-blue-300">
                  Contact Support
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
