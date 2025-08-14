"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search } from "lucide-react"
import Link from "next/link"

// Mock collection data
const mockCollection = [
  { id: 1, name: "Lightning Dragon", type: "Creature", rarity: "Rare", owned: 3, value: 25.5 },
  { id: 2, name: "Mystic Shield", type: "Spell", rarity: "Common", owned: 8, value: 2.25 },
  { id: 3, name: "Forest Guardian", type: "Creature", rarity: "Uncommon", owned: 5, value: 8.75 },
  { id: 4, name: "Flame Burst", type: "Spell", rarity: "Common", owned: 12, value: 1.5 },
  { id: 5, name: "Ancient Artifact", type: "Artifact", rarity: "Mythic", owned: 1, value: 150.0 },
  { id: 6, name: "Crystal Golem", type: "Creature", rarity: "Rare", owned: 2, value: 32.0 },
  { id: 7, name: "Healing Potion", type: "Spell", rarity: "Common", owned: 15, value: 0.75 },
  { id: 8, name: "Shadow Assassin", type: "Creature", rarity: "Uncommon", owned: 4, value: 12.25 },
]

export default function CardCollection() {
  const [searchTerm, setSearchTerm] = useState("")
  const [rarityFilter, setRarityFilter] = useState("All")
  const [typeFilter, setTypeFilter] = useState("All")

  const filteredCollection = mockCollection.filter((card) => {
    const matchesSearch = card.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRarity = rarityFilter === "All" || card.rarity === rarityFilter
    const matchesType = typeFilter === "All" || card.type === typeFilter
    return matchesSearch && matchesRarity && matchesType
  })

  const totalCards = mockCollection.reduce((sum, card) => sum + card.owned, 0)
  const totalValue = mockCollection.reduce((sum, card) => sum + card.owned * card.value, 0)
  const uniqueCards = mockCollection.length

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common":
        return "bg-gray-500"
      case "Uncommon":
        return "bg-green-500"
      case "Rare":
        return "bg-blue-500"
      case "Mythic":
        return "bg-purple-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Manor
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center">
                  <span className="text-slate-900 font-bold">📦</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Card Collection</h1>
                  <p className="text-sm text-slate-400">Curate Elite Cards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Collection Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{totalCards}</p>
                <p className="text-sm text-slate-400">Total Cards</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{uniqueCards}</p>
                <p className="text-sm text-slate-400">Unique Cards</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-amber-400">${totalValue.toFixed(2)}</p>
                <p className="text-sm text-slate-400">Collection Value</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-slate-800/50 border-slate-700 mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Search cards..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  />
                </div>
              </div>
              <Select value={rarityFilter} onValueChange={setRarityFilter}>
                <SelectTrigger className="w-full md:w-48 bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="All">All Rarities</SelectItem>
                  <SelectItem value="Common">Common</SelectItem>
                  <SelectItem value="Uncommon">Uncommon</SelectItem>
                  <SelectItem value="Rare">Rare</SelectItem>
                  <SelectItem value="Mythic">Mythic</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full md:w-48 bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="All">All Types</SelectItem>
                  <SelectItem value="Creature">Creatures</SelectItem>
                  <SelectItem value="Spell">Spells</SelectItem>
                  <SelectItem value="Artifact">Artifacts</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredCollection.map((card) => (
            <Card key={card.id} className="bg-slate-800/50 border-slate-700 hover:border-amber-500 transition-colors">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-white text-sm">{card.name}</h3>
                  <Badge className={`text-xs text-white ${getRarityColor(card.rarity)}`}>{card.rarity}</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Type:</span>
                    <span className="text-slate-300">{card.type}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Owned:</span>
                    <span className="text-white font-medium">{card.owned}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Value:</span>
                    <span className="text-amber-400 font-medium">${card.value.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium pt-2 border-t border-slate-600">
                    <span className="text-slate-400">Total Value:</span>
                    <span className="text-amber-400">${(card.owned * card.value).toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
