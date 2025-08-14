import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Crown, Trophy, Sword, ArrowLeft, Medal, Target } from "lucide-react"
import Link from "next/link"

const mockTournaments = [
  {
    id: 1,
    name: "Grand Championship Series",
    status: "active",
    participants: 128,
    prize: "5000 pts + Exclusive Cards",
    timeLeft: "3d 12h",
    progress: 75,
    round: "Quarter Finals",
  },
  {
    id: 2,
    name: "Weekly Blitz Tournament",
    status: "registration",
    participants: 45,
    maxParticipants: 64,
    prize: "1500 pts",
    startsIn: "2d 6h",
    entryFee: "50 pts",
  },
  {
    id: 3,
    name: "Rookie League Championship",
    status: "completed",
    participants: 32,
    prize: "800 pts",
    winner: "CardNinja_2024",
    completedDate: "2 days ago",
  },
]

const mockMatches = [
  {
    id: 1,
    opponent: "DragonMaster_X",
    result: "victory",
    score: "2-1",
    tournament: "Grand Championship",
    date: "Today",
    pointsGained: 150,
  },
  {
    id: 2,
    opponent: "ShadowWeaver",
    result: "defeat",
    score: "1-2",
    tournament: "Weekly Blitz",
    date: "Yesterday",
    pointsLost: 75,
  },
  {
    id: 3,
    opponent: "ElementalForce",
    result: "victory",
    score: "2-0",
    tournament: "Grand Championship",
    date: "2 days ago",
    pointsGained: 200,
  },
]

const playerStats = {
  totalMatches: 47,
  wins: 32,
  losses: 15,
  winRate: 68,
  currentRank: "Diamond III",
  tournamentWins: 3,
  totalPoints: 12450,
}

export default function TournamentChronicles() {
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
                <h1 className="text-xl font-bold">Tournament Chronicles</h1>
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
          <h2 className="text-3xl font-bold mb-2">Chronicle Your Victories</h2>
          <p className="text-slate-400">Compete in tournaments and track your competitive journey</p>
        </div>

        {/* Player Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span className="text-sm text-slate-400">Current Rank</span>
              </div>
              <p className="text-xl font-bold text-amber-500">{playerStats.currentRank}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-green-500" />
                <span className="text-sm text-slate-400">Win Rate</span>
              </div>
              <p className="text-xl font-bold text-green-500">{playerStats.winRate}%</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Medal className="h-4 w-4 text-purple-500" />
                <span className="text-sm text-slate-400">Tournament Wins</span>
              </div>
              <p className="text-xl font-bold text-purple-500">{playerStats.tournamentWins}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sword className="h-4 w-4 text-blue-500" />
                <span className="text-sm text-slate-400">Total Points</span>
              </div>
              <p className="text-xl font-bold text-blue-500">{playerStats.totalPoints.toLocaleString()}</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="tournaments" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="tournaments">Active Tournaments</TabsTrigger>
            <TabsTrigger value="matches">Match History</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          </TabsList>

          <TabsContent value="tournaments" className="space-y-6">
            <div className="grid gap-4">
              {mockTournaments.map((tournament) => (
                <Card key={tournament.id} className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Trophy className="h-5 w-5 text-amber-500" />
                          {tournament.name}
                        </CardTitle>
                        <CardDescription>
                          {tournament.participants} participants • Prize: {tournament.prize}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={
                          tournament.status === "active"
                            ? "default"
                            : tournament.status === "registration"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {tournament.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {tournament.status === "active" && (
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Progress: {tournament.round}</span>
                            <span>{tournament.timeLeft} remaining</span>
                          </div>
                          <Progress value={tournament.progress} className="h-2" />
                        </div>
                      )}
                      {tournament.status === "registration" && (
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>
                              Registration: {tournament.participants}/{tournament.maxParticipants}
                            </span>
                            <span>Starts in {tournament.startsIn}</span>
                          </div>
                          <Progress
                            value={(tournament.participants / tournament.maxParticipants) * 100}
                            className="h-2"
                          />
                        </div>
                      )}
                      {tournament.status === "completed" && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-400">Winner: {tournament.winner}</span>
                          <span className="text-sm text-slate-400">{tournament.completedDate}</span>
                        </div>
                      )}
                      <div className="flex gap-2">
                        {tournament.status === "registration" && (
                          <Button className="bg-amber-600 hover:bg-amber-700 text-slate-900 font-semibold">
                            Register ({tournament.entryFee})
                          </Button>
                        )}
                        {tournament.status === "active" && (
                          <Button className="bg-green-600 hover:bg-green-700 text-slate-900 font-semibold">
                            View Bracket
                          </Button>
                        )}
                        <Button variant="outline" className="border-slate-600 bg-transparent">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="matches" className="space-y-6">
            <div className="grid gap-4">
              {mockMatches.map((match) => (
                <Card key={match.id} className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-3 h-3 rounded-full ${match.result === "victory" ? "bg-green-500" : "bg-red-500"}`}
                        />
                        <div>
                          <p className="font-semibold">vs {match.opponent}</p>
                          <p className="text-sm text-slate-400">
                            {match.tournament} • {match.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{match.score}</p>
                        <p className={`text-sm ${match.result === "victory" ? "text-green-400" : "text-red-400"}`}>
                          {match.result === "victory" ? `+${match.pointsGained}` : `-${match.pointsLost}`} pts
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Global Rankings</CardTitle>
                <CardDescription>Top players in the current season</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Trophy className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">Leaderboard coming soon</p>
                  <p className="text-sm text-slate-500">Rankings will be available after the first tournament cycle</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
