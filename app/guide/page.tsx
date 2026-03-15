"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Play, BookOpen, Hand } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const signCategories = [
  {
    id: "alphabet",
    title: "Alphabet Signs",
    description: "Learn the basic A-Z finger spelling",
    icon: <BookOpen className="w-6 h-6" />,
    signs: [
      { letter: "A", image: "/sign-asset/A.jpg?height=500&width=500" },
      { letter: "B", image: "/sign-asset/B.jpg?height=200&width=200" },
      { letter: "C", image: "/sign-asset/C.jpg?height=200&width=200" },
      { letter: "D", image: "/sign-asset/D.jpg?height=200&width=200" },
      { letter: "E", image: "/sign-asset/E.jpg?height=200&width=200"},
      { letter: "F", image: "/sign-asset/F.jpg?height=200&width=200"},
      { letter: "G", image: "/sign-asset/G.jpg?height=200&width=200" },
      { letter: "H", image: "/sign-asset/H.jpg?height=200&width=200" },
      { letter: "I", image: "/sign-asset/I.jpg?height=200&width=200" },
      { letter: "J", image: "/sign-asset/J.jpg?height=200&width=200" },
      { letter: "K", image: "/sign-asset/K.jpg?height=200&width=200" },
      { letter: "L", image: "/sign-asset/L.jpg?height=200&width=200" },
      { letter: "M", image: "/sign-asset/M.jpg?height=200&width=200" },
      { letter: "N", image: "/sign-asset/N.jpg?height=200&width=200" },
      { letter: "O", image: "/sign-asset/O.jpg?height=200&width=200" },
      { letter: "P", image: "/sign-asset/P.jpg?height=200&width=200" },
      { letter: "Q", image: "/sign-asset/Q.jpg?height=200&width=200" },
      { letter: "R", image: "/sign-asset/R.jpg?height=200&width=200" },
      { letter: "S", image: "/sign-asset/S.jpg?height=200&width=200"},
      { letter: "T", image: "/sign-asset/T.jpg?height=200&width=200"},
      { letter: "U", image: "/sign-asset/U.jpg?height=200&width=200"},
      { letter: "V", image: "/sign-asset/V.jpg?height=200&width=200"},
      { letter: "W", image: "/sign-asset/W.jpg?height=200&width=200"},
      { letter: "X", image: "/sign-asset/X.jpg?height=200&width=200"},
      { letter: "Y", image: "/sign-asset/Y.jpg?height=200&width=200"},
      { letter: "Z", image: "/sign-asset/Z.jpg?height=200&width=200"},
    ],
  },
  {
    id: "numbers",
    title: "Number Signs",
    description: "Master counting from 1-9 (excluding 6) in ISL",
    icon: <Hand className="w-6 h-6" />,
    signs: [
      { letter: "1", image: "/sign-asset/1.jpg?height=200&width=200" },
      { letter: "2", image: "/sign-asset/2.jpg?height=200&width=200"},
      { letter: "3", image: "/sign-asset/3.jpg?height=200&width=200"},
      { letter: "4", image: "/sign-asset/4.jpg?height=200&width=200"},
      { letter: "5", image: "/sign-asset/5.jpg?height=200&width=200"},
      { letter: "7", image: "/sign-asset/7.jpg?height=200&width=200"},
      { letter: "8", image: "/sign-asset/8.jpg?height=200&width=200"},
      { letter: "9", image: "/sign-asset/9.jpg?height=200&width=200"},
    ],
  },
]

const difficultyColors = {
  Easy: "bg-green-100 text-green-800 border-green-200",
  Medium: "bg-orange-100 text-orange-800 border-orange-200",
  Hard: "bg-red-100 text-red-800 border-red-200",
}

export default function GuidePage() {
  const [activeCategory, setActiveCategory] = useState("alphabet")
  const [selectedSign, setSelectedSign] = useState<any>(null)

  const currentCategory = signCategories.find((cat) => cat.id === activeCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                <ArrowLeft className="w-5 h-5" />   
                <span>Back to Home</span>
              </Link>
            </div>
            {/* <div className="flex items-center gap-4">
              <Link href="/detector">
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white">
                  Try Detector
                </Button>
              </Link>
            </div> */}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tricolor-text mb-4">ISL Learning Guide</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master Indian Sign Language with our comprehensive visual guide. Practice each gesture and improve your
            communication skills.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {signCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category.id
                  ? "tricolor-shadow-lg bg-white text-gray-900 scale-105"
                  : "bg-white/60 text-gray-600 hover:bg-white hover:tricolor-shadow"
              }`}
            >
              {category.icon}
              <span className="font-medium">{category.title}</span>
            </button>
          ))}
        </div>

        {/* Category Description */}
        {currentCategory && (
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">{currentCategory.title}</h2>
            <p className="text-gray-600">{currentCategory.description}</p>
          </div>
        )}

        {/* Signs Grid */}
        {currentCategory && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
            {currentCategory.signs.map((sign, index) => (
              <Card
                key={index}
                className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:tricolor-shadow-lg bg-white/80 backdrop-blur-sm border-0"
                onClick={() => setSelectedSign(sign)}
              >
                <CardContent className="p-4">
                  <div className="aspect-square mb-4 rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={sign.image || "/placeholder.svg"}
                      alt={`ISL sign for ${sign.letter}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">{sign.letter}</h3>
                    {/* <Badge className={`${difficultyColors[sign.difficulty as keyof typeof difficultyColors]} border`}>
                      {sign.difficulty}
                    </Badge> */}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Practice Tips */}
        <Card className="tricolor-shadow-lg bg-white/80 backdrop-blur-sm border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Play className="w-6 h-6 text-orange-500" />
              Practice Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Getting Started</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• Start with easy signs and gradually progress</li>
                  <li>• Practice in front of a mirror for better accuracy</li>
                  <li>• Focus on hand shape, position, and movement</li>
                  <li>• Use our detector to verify your gestures</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Best Practices</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• Maintain consistent hand positioning</li>
                  <li>• Practice regularly for muscle memory</li>
                  <li>• Learn finger spelling before complex words</li>
                  <li>• Join ISL communities for practice partners</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sign Detail Modal */}
      {selectedSign && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="max-w-md w-full tricolor-shadow-xl bg-white">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{selectedSign.letter}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={selectedSign.image || "/placeholder.svg"}
                  alt={`ISL sign for ${selectedSign.letter}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <Badge
                  className={`${difficultyColors[selectedSign.difficulty as keyof typeof difficultyColors]} border mb-4`}
                >
                  {selectedSign.difficulty}
                </Badge>
                <p className="text-gray-600 mb-4">
                  Practice this gesture slowly and focus on the hand position and finger placement.
                </p>
                <div className="flex gap-2">
                  <Button onClick={() => setSelectedSign(null)} variant="outline" className="flex-1">
                    Close
                  </Button>
                  {/* <Link href="/detector" className="flex-1">
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white">
                      Practice Now
                    </Button>
                  </Link> */}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
