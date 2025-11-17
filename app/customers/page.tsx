"use client"

import { useState, useMemo, useEffect } from "react"
import { MeshGradient, DotOrbit } from "@paper-design/shaders-react"
import { SearchBar } from "@/components/ui/search-bar"
import SphereImageGrid, { ImageData } from "@/components/ui/img-sphere"
import { Music, Heart, Disc, Star, User, X } from "lucide-react"

interface CustomerData {
  name: string
  fanLevel: "Super Fan" | "Big Fan" | "Fan" | "Casual Listener"
  favoriteSong: string
  hasBoughtVinyl: boolean
  vinylCount?: number
  totalPurchases?: number
  memberSince?: string
  favoriteAlbum?: string
  lastPurchase?: string
  notes?: string
}

// Mock customer database
const CUSTOMER_DATABASE: CustomerData[] = [
  {
    name: "Sarah Johnson",
    fanLevel: "Super Fan",
    favoriteSong: "Hide and Seek",
    hasBoughtVinyl: true,
    vinylCount: 5,
    totalPurchases: 12,
    memberSince: "2018",
    favoriteAlbum: "Speak for Yourself",
    lastPurchase: "2024-01-15",
    notes: "Attends every concert, has all albums signed"
  },
  {
    name: "Michael Chen",
    fanLevel: "Big Fan",
    favoriteSong: "Let Go",
    hasBoughtVinyl: true,
    vinylCount: 2,
    totalPurchases: 8,
    memberSince: "2020",
    favoriteAlbum: "Ellipse",
    lastPurchase: "2023-11-20"
  },
  {
    name: "Emma Williams",
    fanLevel: "Fan",
    favoriteSong: "First Train Home",
    hasBoughtVinyl: false,
    totalPurchases: 3,
    memberSince: "2022",
    favoriteAlbum: "Sparks",
    lastPurchase: "2023-08-10"
  },
  {
    name: "David Brown",
    fanLevel: "Super Fan",
    favoriteSong: "The Moment I Said It",
    hasBoughtVinyl: true,
    vinylCount: 8,
    totalPurchases: 20,
    memberSince: "2015",
    favoriteAlbum: "I Megaphone",
    lastPurchase: "2024-02-01",
    notes: "Collector, has rare pressings"
  },
  {
    name: "Lisa Anderson",
    fanLevel: "Casual Listener",
    favoriteSong: "Goodnight and Go",
    hasBoughtVinyl: false,
    totalPurchases: 1,
    memberSince: "2023",
    lastPurchase: "2023-06-05"
  },
  {
    name: "James Taylor",
    fanLevel: "Big Fan",
    favoriteSong: "Canvas",
    hasBoughtVinyl: true,
    vinylCount: 3,
    totalPurchases: 6,
    memberSince: "2021",
    favoriteAlbum: "Ellipse",
    lastPurchase: "2023-12-15"
  }
]

// Image data for sphere
const BASE_IMAGES: Omit<ImageData, 'id'>[] = [
  {
    src: "https://images.unsplash.com/photo-1758178309498-036c3d7d73b3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    alt: "Image 1",
    title: "Mountain Landscape",
    description: "A beautiful landscape captured at golden hour with mountains in the background."
  },
  {
    src: "https://images.unsplash.com/photo-1757647016230-d6b42abc6cc9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2072",
    alt: "Image 2",
    title: "Portrait Photography",
    description: "Stunning portrait photography showcasing natural lighting and composition."
  },
  {
    src: "https://images.unsplash.com/photo-1757906447358-f2b2cb23d5d8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    alt: "Image 3",
    title: "Urban Architecture",
    description: "Modern architectural design featuring clean lines and geometric patterns."
  },
  {
    src: "https://images.unsplash.com/photo-1742201877377-03d18a323c18?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1064",
    alt: "Image 4",
    title: "Nature Scene",
    description: "Peaceful nature scene with vibrant colors and natural beauty."
  },
  {
    src: "https://images.unsplash.com/photo-1757081791153-3f48cd8c67ac?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    alt: "Image 5",
    title: "Abstract Art",
    description: "Creative abstract composition with bold colors and unique patterns."
  },
  {
    src: "https://images.unsplash.com/photo-1757626961383-be254afee9a0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    alt: "Image 6",
    title: "Mountain Landscape",
    description: "A beautiful landscape captured at golden hour with mountains in the background."
  },
  {
    src: "https://images.unsplash.com/photo-1756748371390-099e4e6683ae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    alt: "Image 7",
    title: "Portrait Photography",
    description: "Stunning portrait photography showcasing natural lighting and composition."
  },
  {
    src: "https://images.unsplash.com/photo-1755884405235-5c0213aa3374?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    alt: "Image 8",
    title: "Urban Architecture",
    description: "Modern architectural design featuring clean lines and geometric patterns."
  },
  {
    src: "https://images.unsplash.com/photo-1757495404191-e94ed7e70046?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    alt: "Image 9",
    title: "Nature Scene",
    description: "Peaceful nature scene with vibrant colors and natural beauty."
  },
  {
    src: "https://images.unsplash.com/photo-1756197256528-f9e6fcb82b04?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1064",
    alt: "Image 10",
    title: "Abstract Art",
    description: "Creative abstract composition with bold colors and unique patterns."
  },
  {
    src: "https://images.unsplash.com/photo-1534083220759-4c3c00112ea0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    alt: "Image 11",
    title: "Abstract Art",
    description: "Creative abstract composition with bold colors and unique patterns."
  },
  {
    src: "https://images.unsplash.com/photo-1755278338891-e8d8481ff087?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1674",
    alt: "Image 12",
    title: "Abstract Art",
    description: "Creative abstract composition with bold colors and unique patterns."
  }
]

// Generate more images by repeating the base set
const IMAGES: ImageData[] = []
for (let i = 0; i < 60; i++) {
  const baseIndex = i % BASE_IMAGES.length
  const baseImage = BASE_IMAGES[baseIndex]
  IMAGES.push({
    id: `img-${i + 1}`,
    ...baseImage,
    alt: `${baseImage.alt} (${Math.floor(i / BASE_IMAGES.length) + 1})`
  })
}

const getFanLevelColor = (level: CustomerData["fanLevel"]) => {
  switch (level) {
    case "Super Fan":
      return "text-yellow-400 bg-yellow-400/20 border-yellow-400/30"
    case "Big Fan":
      return "text-pink-400 bg-pink-400/20 border-pink-400/30"
    case "Fan":
      return "text-blue-400 bg-blue-400/20 border-blue-400/30"
    case "Casual Listener":
      return "text-gray-400 bg-gray-400/20 border-gray-400/30"
  }
}

const getFanLevelIcon = (level: CustomerData["fanLevel"]) => {
  switch (level) {
    case "Super Fan":
      return <Star className="w-5 h-5 fill-current" />
    case "Big Fan":
      return <Heart className="w-5 h-5 fill-current" />
    case "Fan":
      return <Music className="w-5 h-5" />
    case "Casual Listener":
      return <User className="w-5 h-5" />
  }
}

export default function CustomersPage() {
  const [intensity] = useState(1.5)
  const [speed] = useState(1.0)
  const [activeEffect] = useState("mesh")
  const [containerSize, setContainerSize] = useState(800)
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerData | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  // Get customer names for search suggestions
  const customerNames = useMemo(() => CUSTOMER_DATABASE.map(c => c.name), [])

  useEffect(() => {
    const updateSize = () => {
      setContainerSize(Math.min(800, Math.max(600, window.innerWidth - 64)))
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    const customer = CUSTOMER_DATABASE.find(
      c => c.name.toLowerCase() === query.toLowerCase()
    )
    if (customer) {
      setSelectedCustomer(customer)
    }
  }

  return (
    <div className="w-full min-h-screen bg-black relative overflow-hidden">
      {activeEffect === "mesh" && (
        <MeshGradient
          className="w-full h-full fixed inset-0"
          colors={["#000000", "#1a1a1a", "#333333", "#ffffff"]}
          speed={speed}
        />
      )}

      {activeEffect === "dots" && (
        <div className="w-full h-full fixed inset-0 bg-black">
          <DotOrbit
            className="w-full h-full"
            colors={["#333333", "#1a1a1a"]}
            colorBack="#000000"
            speed={speed}
            size={intensity * 0.3}
          />
        </div>
      )}

      {activeEffect === "combined" && (
        <>
          <MeshGradient
            className="w-full h-full fixed inset-0"
            colors={["#000000", "#1a1a1a", "#333333", "#ffffff"]}
            speed={speed * 0.5}
          />
          <div className="w-full h-full fixed inset-0 opacity-60">
            <DotOrbit
              className="w-full h-full"
              colors={["#333333", "#1a1a1a"]}
              colorBack="#000000"
              speed={speed * 1.5}
              size={intensity * 0.24}
            />
          </div>
        </>
      )}

      {/* Lighting overlay effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/3 w-32 h-32 bg-gray-800/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: `${3 / speed}s` }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-white/2 rounded-full blur-2xl animate-pulse"
          style={{ animationDuration: `${2 / speed}s`, animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-20 h-20 bg-gray-900/3 rounded-full blur-xl animate-pulse"
          style={{ animationDuration: `${4 / speed}s`, animationDelay: "0.5s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen py-10 px-4">
        {/* Search Bar */}
        <div className="w-full max-w-md mb-8">
          <SearchBar
            placeholder="Search customer by name..."
            onSearch={handleSearch}
            suggestions={customerNames}
          />
        </div>

        {/* Customer Details Card */}
        {selectedCustomer && (
          <div className="w-full max-w-2xl mb-8 bg-white/10 border border-white/20 rounded-lg p-6 backdrop-blur-sm">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{selectedCustomer.name}</h2>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${getFanLevelColor(selectedCustomer.fanLevel)}`}>
                  {getFanLevelIcon(selectedCustomer.fanLevel)}
                  <span className="text-sm font-medium">{selectedCustomer.fanLevel}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedCustomer(null)
                  setSearchQuery("")
                }}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 text-white/60 mb-2">
                  <Music className="w-4 h-4" />
                  <span className="text-sm font-medium">Favorite Song</span>
                </div>
                <p className="text-white text-lg font-semibold">{selectedCustomer.favoriteSong}</p>
              </div>

              {selectedCustomer.favoriteAlbum && (
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-center gap-2 text-white/60 mb-2">
                    <Disc className="w-4 h-4" />
                    <span className="text-sm font-medium">Favorite Album</span>
                  </div>
                  <p className="text-white text-lg font-semibold">{selectedCustomer.favoriteAlbum}</p>
                </div>
              )}

              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 text-white/60 mb-2">
                  <Disc className="w-4 h-4" />
                  <span className="text-sm font-medium">Vinyl Collection</span>
                </div>
                {selectedCustomer.hasBoughtVinyl ? (
                  <div>
                    <p className="text-green-400 font-semibold">✓ Has Vinyl</p>
                    {selectedCustomer.vinylCount && (
                      <p className="text-white/80 text-sm mt-1">{selectedCustomer.vinylCount} records</p>
                    )}
                  </div>
                ) : (
                  <p className="text-white/60">No vinyl purchases</p>
                )}
              </div>

              {selectedCustomer.totalPurchases && (
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-center gap-2 text-white/60 mb-2">
                    <Star className="w-4 h-4" />
                    <span className="text-sm font-medium">Total Purchases</span>
                  </div>
                  <p className="text-white text-lg font-semibold">{selectedCustomer.totalPurchases}</p>
                </div>
              )}

              {selectedCustomer.memberSince && (
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-center gap-2 text-white/60 mb-2">
                    <User className="w-4 h-4" />
                    <span className="text-sm font-medium">Member Since</span>
                  </div>
                  <p className="text-white text-lg font-semibold">{selectedCustomer.memberSince}</p>
                </div>
              )}

              {selectedCustomer.lastPurchase && (
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-center gap-2 text-white/60 mb-2">
                    <Star className="w-4 h-4" />
                    <span className="text-sm font-medium">Last Purchase</span>
                  </div>
                  <p className="text-white text-lg font-semibold">
                    {new Date(selectedCustomer.lastPurchase).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              )}
            </div>

            {selectedCustomer.notes && (
              <div className="mt-4 bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-white/60 text-sm font-medium mb-2">Notes</div>
                <p className="text-white/80">{selectedCustomer.notes}</p>
              </div>
            )}
          </div>
        )}

        {/* Sphere Animation - Bigger */}
        <div className="pointer-events-auto">
          <SphereImageGrid
            images={IMAGES}
            containerSize={containerSize}
            sphereRadius={250}
            dragSensitivity={0.8}
            momentumDecay={0.96}
            maxRotationSpeed={6}
            baseImageScale={0.15}
            hoverScale={1.3}
            perspective={1000}
            autoRotate={true}
            autoRotateSpeed={0.2}
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  )
}
