import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Crown, Sword, BookOpen, Package, ScrollText, Settings, Zap, Target, Trophy, Star } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 border-b border-slate-700">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">TradeTool</h1>
              <p className="text-sm text-slate-400">Trading Card Wing</p>
            </div>
          </div>
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent">
            <Settings className="w-4 h-4 mr-2" />
            Manor Settings
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="bg-slate-800/30 border border-slate-700 rounded-2xl p-12 mb-12">
            <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
              Collect with Precision,
              <br />
              Trade with Elegance
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Welcome to the strategic wing of your gaming manor. Where card mastery meets aristocratic refinement, and
              every collection decision is crafted with the utmost sophistication.
            </p>
          </div>
        </div>

        {/* Main Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-amber-500" />
                </div>
                <CardTitle className="text-2xl text-white">Collection Vault</CardTitle>
              </div>
              <CardDescription className="text-slate-300 text-base">
                Curate your card collection with aristocratic precision
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/card-collection">
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3">
                  Enter Wing
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center">
                  <Sword className="w-6 h-6 text-amber-500" />
                </div>
                <CardTitle className="text-2xl text-white">Deck Architect</CardTitle>
              </div>
              <CardDescription className="text-slate-300 text-base">
                Craft elite decks with strategic excellence
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/deck-builder">
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3">
                  Enter Wing
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-amber-500" />
                </div>
                <CardTitle className="text-2xl text-white">Trade Codex</CardTitle>
              </div>
              <CardDescription className="text-slate-300 text-base">
                Master the art of trading with comprehensive market intelligence
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/trade-codex">
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3">
                  Enter Wing
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center">
                  <ScrollText className="w-6 h-6 text-amber-500" />
                </div>
                <CardTitle className="text-2xl text-white">Tournament Chronicles</CardTitle>
              </div>
              <CardDescription className="text-slate-300 text-base">
                Document your victories and strategic achievements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/tournament-chronicles">
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3">
                  Enter Wing
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Manor Integrations */}
        <div className="mb-16">
          <Card className="bg-slate-800/30 border-slate-700">
            <CardHeader className="text-center pb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center">
                  <Crown className="w-6 h-6 text-amber-500" />
                </div>
                <CardTitle className="text-3xl text-white">Manor Integrations</CardTitle>
              </div>
              <CardDescription className="text-slate-300 text-lg max-w-4xl mx-auto leading-relaxed">
                Connect your gaming estate's applications to create a unified strategic ecosystem. Share collections
                across your manor, synchronize deck builds, and integrate tournament data throughout your entire
                tabletop domain.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button
                variant="outline"
                className="border-amber-600/50 text-amber-500 hover:bg-amber-600/10 bg-transparent"
              >
                <Settings className="w-4 h-4 mr-2" />
                Manage Estate Connections
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Feature Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-10 h-10 bg-amber-600/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Zap className="w-5 h-5 text-amber-500" />
              </div>
              <h3 className="text-white font-semibold mb-1">Elite Collections</h3>
              <p className="text-slate-400 text-sm">Premium card management</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-10 h-10 bg-amber-600/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Target className="w-5 h-5 text-amber-500" />
              </div>
              <h3 className="text-white font-semibold mb-1">Strategic Builds</h3>
              <p className="text-slate-400 text-sm">Advanced deck construction</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-10 h-10 bg-amber-600/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Trophy className="w-5 h-5 text-amber-500" />
              </div>
              <h3 className="text-white font-semibold mb-1">Victory Records</h3>
              <p className="text-slate-400 text-sm">Tournament achievements</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardContent className="p-6 text-center">
              <div className="w-10 h-10 bg-amber-600/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Star className="w-5 h-5 text-amber-500" />
              </div>
              <h3 className="text-white font-semibold mb-1">Prestige Trades</h3>
              <p className="text-slate-400 text-sm">Exclusive marketplace access</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
