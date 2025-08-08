import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Activity, ArrowLeft, Book, Code, Zap, Shield, Users, Globe, ChevronRight, Copy, ExternalLink, CheckCircle } from 'lucide-react'
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function DocsPage() {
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
                Documentation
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
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            MediTrace Documentation
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Everything you need to integrate and use MediTrace for your pharmaceutical supply chain
          </p>
        </div>

        {/* Quick Start Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300 group">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-slate-900 dark:text-white">Quick Start</CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Get up and running with MediTrace in under 10 minutes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/20">
                Start Tutorial
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300 group">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Code className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-slate-900 dark:text-white">API Reference</CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Complete API documentation with examples and SDKs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full group-hover:bg-blue-50 dark:group-hover:bg-blue-950/20">
                View API Docs
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300 group">
            <CardHeader>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-slate-900 dark:text-white">Community</CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Join our developer community for support and discussions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full group-hover:bg-purple-50 dark:group-hover:bg-purple-950/20">
                Join Community
                <Users className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Documentation */}
        <Tabs defaultValue="getting-started" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 bg-slate-100 dark:bg-slate-800">
            <TabsTrigger value="getting-started">Getting Started</TabsTrigger>
            <TabsTrigger value="integration">Integration</TabsTrigger>
            <TabsTrigger value="api">API Guide</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
          </TabsList>

          <TabsContent value="getting-started" className="space-y-8">
            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-slate-900 dark:text-white">Getting Started with MediTrace</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Follow these steps to integrate MediTrace into your pharmaceutical supply chain
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">1. Account Setup</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Create your MediTrace account and configure your organization settings. You'll receive API credentials and access to the dashboard.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                    <code className="text-sm text-slate-700 dark:text-slate-300">
                      curl -X POST https://api.meditrace.com/v1/auth/register \<br/>
                      &nbsp;&nbsp;-H "Content-Type: application/json" \<br/>
                      &nbsp;&nbsp;-d '{"{"}"organization": "Your Company", "email": "admin@company.com"{"}"}'
                    </code>
                    <Button variant="ghost" size="sm" className="ml-2">
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">2. Product Registration</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Register your pharmaceutical products on the blockchain with unique identifiers and batch information.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                    <code className="text-sm text-slate-700 dark:text-slate-300">
                      const product = await meditrace.products.create({"{"}<br/>
                      &nbsp;&nbsp;name: "Aspirin 100mg",<br/>
                      &nbsp;&nbsp;batchId: "ASP-2024-001",<br/>
                      &nbsp;&nbsp;manufacturer: "PharmaCorp",<br/>
                      &nbsp;&nbsp;expiryDate: "2026-01-15"<br/>
                      {"}"});
                    </code>
                    <Button variant="ghost" size="sm" className="ml-2">
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">3. Supply Chain Tracking</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Track your products through each stage of the supply chain with automated checkpoint updates.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                    <code className="text-sm text-slate-700 dark:text-slate-300">
                      await meditrace.tracking.updateLocation(productId, {"{"}<br/>
                      &nbsp;&nbsp;location: "Distribution Center A",<br/>
                      &nbsp;&nbsp;coordinates: {"{"} lat: 40.7128, lng: -74.0060 {"}"},<br/>
                      &nbsp;&nbsp;timestamp: new Date().toISOString()<br/>
                      {"}"});
                    </code>
                    <Button variant="ghost" size="sm" className="ml-2">
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="integration" className="space-y-8">
            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-slate-900 dark:text-white">Integration Guide</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Learn how to integrate MediTrace with your existing systems
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Supported Platforms</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <Badge variant="secondary" className="bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300">
                          ERP Systems
                        </Badge>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300">
                          WMS Solutions
                        </Badge>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Badge variant="secondary" className="bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300">
                          IoT Devices
                        </Badge>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Badge variant="secondary" className="bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300">
                          Mobile Apps
                        </Badge>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">SDKs Available</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <Code className="w-4 h-4 text-slate-500" />
                        <span className="text-slate-600 dark:text-slate-300">JavaScript/Node.js</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Code className="w-4 h-4 text-slate-500" />
                        <span className="text-slate-600 dark:text-slate-300">Python</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Code className="w-4 h-4 text-slate-500" />
                        <span className="text-slate-600 dark:text-slate-300">Java</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Code className="w-4 h-4 text-slate-500" />
                        <span className="text-slate-600 dark:text-slate-300">C# .NET</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Webhook Configuration</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Set up webhooks to receive real-time notifications about supply chain events.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                    <code className="text-sm text-slate-700 dark:text-slate-300">
                      POST /webhooks/configure<br/>
                      {"{"}<br/>
                      &nbsp;&nbsp;"url": "https://your-api.com/meditrace-webhook",<br/>
                      &nbsp;&nbsp;"events": ["product.created", "location.updated", "verification.completed"],<br/>
                      &nbsp;&nbsp;"secret": "your-webhook-secret"<br/>
                      {"}"}
                    </code>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api" className="space-y-8">
            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-slate-900 dark:text-white">API Reference</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Complete API documentation with endpoints and examples
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Authentication</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    All API requests require authentication using API keys. Include your API key in the Authorization header.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                    <code className="text-sm text-slate-700 dark:text-slate-300">
                      Authorization: Bearer your-api-key-here
                    </code>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Core Endpoints</h3>
                  <div className="space-y-3">
                    <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="secondary" className="bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300">
                          POST
                        </Badge>
                        <code className="text-sm text-slate-700 dark:text-slate-300">/v1/products</code>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Create a new product on the blockchain</p>
                    </div>
                    
                    <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300">
                          GET
                        </Badge>
                        <code className="text-sm text-slate-700 dark:text-slate-300">/v1/products/{"{id}"}</code>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Retrieve product information and history</p>
                    </div>
                    
                    <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="secondary" className="bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300">
                          PUT
                        </Badge>
                        <code className="text-sm text-slate-700 dark:text-slate-300">/v1/tracking/{"{id}"}/location</code>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Update product location in supply chain</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-8">
            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-slate-900 dark:text-white flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Security & Compliance
                </CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Learn about MediTrace's security measures and compliance standards
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Security Features</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span className="text-slate-600 dark:text-slate-300">End-to-end encryption</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span className="text-slate-600 dark:text-slate-300">Multi-signature authentication</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span className="text-slate-600 dark:text-slate-300">Immutable audit trails</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span className="text-slate-600 dark:text-slate-300">Role-based access control</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Compliance Standards</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-blue-500" />
                        <span className="text-slate-600 dark:text-slate-300">FDA 21 CFR Part 11</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-blue-500" />
                        <span className="text-slate-600 dark:text-slate-300">EU GDP Guidelines</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-blue-500" />
                        <span className="text-slate-600 dark:text-slate-300">HIPAA Compliance</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-blue-500" />
                        <span className="text-slate-600 dark:text-slate-300">SOC 2 Type II</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Data Protection</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    MediTrace employs advanced cryptographic techniques to ensure data integrity and privacy:
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="text-slate-600 dark:text-slate-300">• AES-256 encryption for data at rest</li>
                    <li className="text-slate-600 dark:text-slate-300">• TLS 1.3 for data in transit</li>
                    <li className="text-slate-600 dark:text-slate-300">• Zero-knowledge architecture for sensitive data</li>
                    <li className="text-slate-600 dark:text-slate-300">• Regular security audits and penetration testing</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="faq" className="space-y-8">
            <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle className="text-slate-900 dark:text-white">Frequently Asked Questions</CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  Common questions about MediTrace implementation and usage
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">How does blockchain ensure data integrity?</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Each transaction is cryptographically hashed and linked to the previous block, creating an immutable chain. 
                    Any attempt to alter historical data would require changing all subsequent blocks, which is computationally infeasible.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">What happens if a product needs to be recalled?</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    MediTrace enables instant recall management by tracking all products from a specific batch. 
                    You can immediately identify the current location of all affected products and notify relevant stakeholders.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">How long does integration typically take?</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Most organizations complete basic integration within 2-4 weeks. Complex ERP integrations may take 6-8 weeks. 
                    Our implementation team provides dedicated support throughout the process.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Can MediTrace work with existing systems?</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Yes, MediTrace is designed to integrate seamlessly with existing ERP, WMS, and other supply chain systems 
                    through our comprehensive API and pre-built connectors.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">What are the costs involved?</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Pricing is based on transaction volume and features required. We offer flexible plans starting from $500/month 
                    for small operations, with enterprise solutions available for larger organizations.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Is technical support available?</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Yes, we provide 24/7 technical support for all customers, with dedicated account managers for enterprise clients. 
                    Our support team includes blockchain experts and healthcare industry specialists.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Contact Support */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Need Additional Help?
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-2xl mx-auto">
              Our technical team is here to help you implement MediTrace successfully. 
              Get personalized support for your specific use case.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  Contact Support
                </Button>
              </Link>
              <Link href="/demo">
                <Button size="lg" variant="outline" className="border-blue-300 dark:border-blue-600 text-blue-700 dark:text-blue-300">
                  Schedule Demo
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
