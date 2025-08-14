import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Crown, Search, TrendingUp, TrendingDown, Star, Users, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

const mockTrades = [
  {
    id: 1,
    trader: "CardMaster_99",
    rating: 4.8,
    offering: ["Lightning Dragon", "Fire Phoenix"],
    seeking: ["Water Serpent", "Earth Golem"],
    status: "active",
    timeLeft: "2d 14h",
    value: 450,
  },
  {
    id: 2,
    trader: "DeckBuilder_Pro",
    rating: 4.9,
    offering: ["Shadow Assassin", "Light Paladin", "Mystic Orb"],
    seeking: ["Dark Necromancer"],
    status: "active",
    timeLeft: "1d 8h",
    value: 320,
  },
  {
    id: 3,
    trader: "CollectorElite",
    rating: 4.7,
    offering: ["Ancient Relic"],
    seeking: ["Storm Elemental", "Frost Giant"],
    status: "pending",
    timeLeft: "3d 2h",
    value: 680,
  },
]

const mockMarketData = [
  { name: "Lightning Dragon", price: 180, change: +12, trend: "up" },
  { name: "Fire Phoenix", price: 165, change: -8, trend: "down" },
  { name: "Water Serpent", price: 145, change: +5, trend: "up" },
  { name: "Shadow Assassin", price: 95, change: +18, trend: "up" },
  { name: "Ancient Relic", price: 680, change: -25, trend: "down" },
]

export default function TradeCodex() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-slate-300">
                <ArrowLeft className="h-4 w-4" />
                Back to Manor
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Crown className="h-6 w-6 text-amber-500" />
              <div>
                <h1 className="text-xl font-bold">Trade Codex</h1>
                <p className="text-sm text-slate-400">Trading Card Wing</p>
              </div>
            </div>
            <Button
              variant="outline"
              className="border-amber-500/20 text-amber-500 hover:bg-amber-500/10 bg-transparent"
            >
              Manor Settings
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Master the Art of Trading</h2>
          <p className="text-slate-400">
            Connect with fellow collectors and expand your collection through strategic trades
          </p>
        </div>

        <Tabs defaultValue="active-trades" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="active-trades">Active Trades</TabsTrigger>
            <TabsTrigger value="market-data">Market Data</TabsTrigger>
            <TabsTrigger value="my-trades">My Trades</TabsTrigger>
          </TabsList>

          <TabsContent value="active-trades" className="space-y-6">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input placeholder="Search trades..." className="pl-10 bg-slate-800 border-slate-700" />
              </div>
              <Select>
                <SelectTrigger className="w-48 bg-slate-800 border-slate-700">
                  <SelectValue placeholder="Filter by rarity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Rarities</SelectItem>
                  <SelectItem value="legendary">Legendary</SelectItem>
                  <SelectItem value="epic">Epic</SelectItem>
                  <SelectItem value="rare">Rare</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-4">
              {mockTrades.map((trade) => (
                <Card key={trade.id} className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-slate-400" />
                          <span className="font-semibold">{trade.trader}</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-amber-500 fill-current" />
                            <span className="text-sm text-slate-400">{trade.rating}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={trade.status === "active" ? "default" : "secondary"}>{trade.status}</Badge>
                        <div className="flex items-center gap-1 text-sm text-slate-400">
                          <Clock className="h-3 w-3" />
                          {trade.timeLeft}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <h4 className="font-semibold text-green-400 mb-2">Offering</h4>
                        <div className="space-y-1">
                          {trade.offering.map((card, idx) => (
                            <Badge key={idx} variant="outline" className="border-green-500/20 text-green-400">
                              {card}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-400 mb-2">Seeking</h4>
                        <div className="space-y-1">
                          {trade.seeking.map((card, idx) => (
                            <Badge key={idx} variant="outline" className="border-blue-500/20 text-blue-400">
                              {card}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col justify-between">
                        <div>
                          <p className="text-sm text-slate-400">Trade Value</p>
                          <p className="text-lg font-bold text-amber-500">{trade.value} pts</p>
                        </div>
                        <Button className="bg-amber-600 hover:bg-amber-700 text-slate-900 font-semibold">
                          Propose Trade
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="market-data" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Market Trends</CardTitle>
                <CardDescription>Current card values and price movements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockMarketData.map((card, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">{card.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-bold text-amber-500">{card.price} pts</span>
                        <div
                          className={`flex items-center gap-1 ${card.trend === "up" ? "text-green-400" : "text-red-400"}`}
                        >
                          {card.trend === "up" ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : (
                            <TrendingDown className="h-4 w-4" />
                          )}
                          <span className="text-sm font-semibold">
                            {card.change > 0 ? "+" : ""}
                            {card.change}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="my-trades" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Your Trading History</CardTitle>
                <CardDescription>Track your completed and pending trades</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">No trades yet</p>
                  <Button className="bg-amber-600 hover:bg-amber-700 text-slate-900 font-semibold">
                    Start Trading
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
