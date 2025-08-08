import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Plus, Activity, Package, Truck, CheckCircle, AlertTriangle, Clock, ArrowLeft } from 'lucide-react'
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">MediTrace</span>
              </Link>
              <Badge variant="secondary" className="bg-blue-950/50 text-blue-300 border-blue-800">
                Dashboard
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
              <div className="w-8 h-8 bg-slate-700 rounded-full"></div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 text-center lg:text-left">
          <div className="mb-4 lg:mb-0">
            <h1 className="text-3xl font-bold text-white mb-2">Supply Chain Dashboard</h1>
            <p className="text-slate-300">Monitor and track pharmaceutical products across the supply chain</p>
          </div>
          <Link href="/">
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 mx-auto lg:mx-0">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
          <Card className="bg-slate-800/50 border-slate-700 text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-300">Total Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">1,247</div>
              <p className="text-xs text-emerald-400">+12% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-300">In Transit</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">89</div>
              <p className="text-xs text-blue-400">Active shipments</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-300">Verified</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">1,158</div>
              <p className="text-xs text-emerald-400">99.2% success rate</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-300">Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">3</div>
              <p className="text-xs text-orange-400">Requires attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input 
              placeholder="Search products by ID, batch, or name..." 
              className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-400"
            />
          </div>
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 w-full sm:w-auto">
            Filter
          </Button>
        </div>

        {/* Recent Activity */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="text-center lg:text-left">
              <CardTitle className="text-white">Recent Activity</CardTitle>
              <CardDescription className="text-slate-300">Latest updates from your supply chain</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: "MT-2024-001",
                    product: "Aspirin 100mg",
                    status: "verified",
                    location: "Central Pharmacy, NYC",
                    time: "2 minutes ago",
                    icon: CheckCircle,
                    color: "text-emerald-400"
                  },
                  {
                    id: "MT-2024-002", 
                    product: "Insulin Pen",
                    status: "in-transit",
                    location: "Distribution Center B",
                    time: "15 minutes ago",
                    icon: Truck,
                    color: "text-blue-400"
                  },
                  {
                    id: "MT-2024-003",
                    product: "Antibiotics Pack",
                    status: "alert",
                    location: "Temperature variance detected",
                    time: "1 hour ago",
                    icon: AlertTriangle,
                    color: "text-orange-400"
                  },
                  {
                    id: "MT-2024-004",
                    product: "Pain Relief Gel",
                    status: "registered",
                    location: "Manufacturer: PharmaCorp",
                    time: "3 hours ago",
                    icon: Package,
                    color: "text-purple-400"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 rounded-lg bg-slate-900/50 hover:bg-slate-900/70 transition-colors">
                    <div className={`w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center ${item.color} flex-shrink-0`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 mb-1">
                        <span className="font-medium text-white truncate">{item.product}</span>
                        <Badge variant="secondary" className="text-xs bg-slate-700 text-slate-300 w-fit">
                          {item.id}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-400 truncate">{item.location}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs mb-1 ${
                          item.status === 'verified' ? 'bg-emerald-950/50 text-emerald-300 border-emerald-800' :
                          item.status === 'in-transit' ? 'bg-blue-950/50 text-blue-300 border-blue-800' :
                          item.status === 'alert' ? 'bg-orange-950/50 text-orange-300 border-orange-800' :
                          'bg-purple-950/50 text-purple-300 border-purple-800'
                        }`}
                      >
                        {item.status}
                      </Badge>
                      <p className="text-xs text-slate-500">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
