"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Save, Download, Plus } from "lucide-react"
import Link from "next/link"

// Mock card data
const mockCards = [
  {
    id: 1,
    name: "Lightning Dragon",
    type: "Creature",
    cost: 4,
    power: 5,
    toughness: 3,
    rarity: "Rare",
    description: "Flying, Haste. When Lightning Dragon enters play, deal 2 damage to any target.",
  },
  {
    id: 2,
    name: "Mystic Shield",
    type: "Spell",
    cost: 2,
    rarity: "Common",
    description: "Target creature gains +0/+3 and hexproof until end of turn.",
  },
  {
    id: 3,
    name: "Forest Guardian",
    type: "Creature",
    cost: 3,
    power: 2,
    toughness: 4,
    rarity: "Uncommon",
    description: "Defender, Reach. Other creatures you control get +1/+1.",
  },
  {
    id: 4,
    name: "Flame Burst",
    type: "Spell",
    cost: 1,
    rarity: "Common",
    description: "Deal 3 damage to target creature or player.",
  },
  {
    id: 5,
    name: "Ancient Artifact",
    type: "Artifact",
    cost: 5,
    rarity: "Mythic",
    description: "At the beginning of your turn, draw an additional card.",
  },
]

export default function DeckBuilder() {
  const [deckName, setDeckName] = useState("")
  const [format, setFormat] = useState("")
  const [cardLimit, setCardLimit] = useState("60")
  const [selectedCards, setSelectedCards] = useState<Array<{ card: (typeof mockCards)[0]; quantity: number }>>([])
  const [filter, setFilter] = useState("All Types")

  const addCardToDeck = (card: (typeof mockCards)[0]) => {
    const existingCard = selectedCards.find((sc) => sc.card.id === card.id)
    if (existingCard) {
      setSelectedCards(selectedCards.map((sc) => (sc.card.id === card.id ? { ...sc, quantity: sc.quantity + 1 } : sc)))
    } else {
      setSelectedCards([...selectedCards, { card, quantity: 1 }])
    }
  }

  const totalCards = selectedCards.reduce((sum, sc) => sum + sc.quantity, 0)
  const remainingCards = Number.parseInt(cardLimit) - totalCards

  const filteredCards = filter === "All Types" ? mockCards : mockCards.filter((card) => card.type === filter)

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
                  <span className="text-slate-900 font-bold">⚔️</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Deck Builder</h1>
                  <p className="text-sm text-slate-400">Forge Elite Decks</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Deck
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Deck Configuration */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Deck Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-slate-300 mb-2 block">Deck Name</label>
                <Input
                  placeholder="Enter deck name"
                  value={deckName}
                  onChange={(e) => setDeckName(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-2 block">Format</label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="modern">Modern</SelectItem>
                    <SelectItem value="legacy">Legacy</SelectItem>
                    <SelectItem value="commander">Commander</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-2 block">Card Limit</label>
                <Input
                  type="number"
                  value={cardLimit}
                  onChange={(e) => setCardLimit(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </CardContent>
          </Card>

          {/* Available Cards */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Available Cards</CardTitle>
              <p className="text-sm text-slate-400">Select cards to add to your deck</p>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="All Types">All Types</SelectItem>
                    <SelectItem value="Creature">Creatures</SelectItem>
                    <SelectItem value="Spell">Spells</SelectItem>
                    <SelectItem value="Artifact">Artifacts</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                {filteredCards.map((card) => (
                  <div
                    key={card.id}
                    className="border border-slate-600 rounded-lg p-3 hover:border-amber-500 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-white">{card.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs border-slate-500 text-slate-300">
                            {card.type}
                          </Badge>
                          <Badge className={`text-xs text-white ${getRarityColor(card.rarity)}`}>{card.rarity}</Badge>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => addCardToDeck(card)}
                        className="bg-amber-500 hover:bg-amber-600 text-slate-900"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-slate-400 mb-2">{card.description}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-300">
                      <span>Cost: {card.cost}</span>
                      {card.power !== undefined && (
                        <span>
                          {card.power}/{card.toughness}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Current Deck */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Current Deck List</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedCards.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-700 flex items-center justify-center">
                    <span className="text-2xl">🃏</span>
                  </div>
                  <p className="text-slate-400">No cards selected</p>
                  <p className="text-sm text-slate-500 mt-1">Add cards from the selection panel</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {selectedCards.map((sc) => (
                    <div
                      key={sc.card.id}
                      className="flex items-center justify-between p-2 rounded border border-slate-600"
                    >
                      <div>
                        <p className="text-white font-medium">{sc.card.name}</p>
                        <p className="text-xs text-slate-400">
                          {sc.card.type} • Cost {sc.card.cost}
                        </p>
                      </div>
                      <Badge variant="outline" className="border-slate-500 text-slate-300">
                        {sc.quantity}x
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Cards Summary */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Cards Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Total Cards:</span>
                <span className="text-white font-bold">{totalCards}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Card Limit:</span>
                <span className="text-white font-bold">{cardLimit}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Remaining:</span>
                <span className="text-amber-400 font-bold">{remainingCards}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
