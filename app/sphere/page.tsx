"use client"

import { useState, useEffect, useMemo } from "react"
import { MeshGradient, DotOrbit } from "@paper-design/shaders-react"
import { SearchBar } from "@/components/ui/search-bar"
import SphereImageGrid, { ImageData } from "@/components/ui/img-sphere"
import { Music, Heart, Disc, Star, User, X, Headphones, Ticket, ShoppingBag } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

interface CustomerData {
  name: string
  fanLevel: "Super Fan" | "Big Fan" | "Fan" | "Casual Listener"
  favoriteSong: string
  favoriteSongImage?: string
  hasBoughtVinyl: boolean
  vinylCount?: number
  totalPurchases?: number
  memberSince?: string
  favoriteAlbum?: string
  favoriteAlbumImage?: string
  lastPurchase?: string
  notes?: string
  minutesListened?: number
  concertsAttended?: number
  merchPurchased?: string[]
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
  },
  {
    name: "Emmanuel Karibiye",
    fanLevel: "Super Fan",
    favoriteSong: "A New Kind of Love",
    favoriteSongImage: "/a new kind of love.jpeg",
    hasBoughtVinyl: true,
    vinylCount: 2,
    totalPurchases: 25,
    memberSince: "2010",
    favoriteAlbum: "Speak for Yourself",
    favoriteAlbumImage: "/speak for yourself.png",
    lastPurchase: "2024-03-01",
    notes: "Ultimate fan, collector of all editions",
    minutesListened: 12450,
    concertsAttended: 3,
    merchPurchased: ["T-Shirt", "Hoodie", "Poster", "Tote Bag"]
  }
]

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

// ==========================================
// EASY CONFIGURATION - Edit these values to customize the component
// ==========================================

// Image data using project assets - duplicated to fill sphere better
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
];

// Generate more images by repeating the base set
const IMAGES: ImageData[] = [];
for (let i = 0; i < 60; i++) {
  const baseIndex = i % BASE_IMAGES.length;
  const baseImage = BASE_IMAGES[baseIndex];
  IMAGES.push({
    id: `img-${i + 1}`,
    ...baseImage,
    alt: `${baseImage.alt} (${Math.floor(i / BASE_IMAGES.length) + 1})`
  });
}

export default function SpherePage() {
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
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full min-h-screen bg-black relative overflow-hidden"
      style={{ overflowY: 'hidden' }}
    >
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
            placeholder="Search fan by name..."
            onSearch={handleSearch}
            suggestions={customerNames}
          />
        </div>

        {/* Transparent Bubbles on Right Side */}
        <AnimatePresence>
          {selectedCustomer && (
            <div className="fixed right-4 top-1/2 -translate-y-1/2 z-20 grid grid-cols-2 gap-4 pointer-events-none pr-2 max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-[560px]">
              {/* Favorite Album Bubble */}
              {selectedCustomer.favoriteAlbum && selectedCustomer.favoriteAlbumImage && (
                <motion.div
                  initial={{ opacity: 0, x: 100, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 100, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
                  className="relative pointer-events-auto"
                >
                  <motion.div
                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl w-full"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Disc className="w-5 h-5 text-purple-400" />
                      <h3 className="text-white/80 text-sm font-medium uppercase tracking-wider">Favorite Album</h3>
                    </div>
                    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 shadow-lg">
                      <Image
                        src={selectedCustomer.favoriteAlbumImage}
                        alt={selectedCustomer.favoriteAlbum}
                        fill
                        className="object-cover"
                        sizes="256px"
                      />
                    </div>
                    <h4 className="text-white text-xl font-bold text-center">{selectedCustomer.favoriteAlbum}</h4>
                  </motion.div>
                  {/* Floating glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-purple-500/20 rounded-3xl blur-2xl -z-10"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              )}

              {/* Favorite Song Bubble */}
              {selectedCustomer.favoriteSong && selectedCustomer.favoriteSongImage && (
                <motion.div
                  initial={{ opacity: 0, x: 100, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 100, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.3 }}
                  className="relative pointer-events-auto"
                >
                  <motion.div
                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl w-full"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Music className="w-5 h-5 text-pink-400" />
                      <h3 className="text-white/80 text-sm font-medium uppercase tracking-wider">Favorite Song</h3>
                    </div>
                    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 shadow-lg">
                      <Image
                        src={selectedCustomer.favoriteSongImage}
                        alt={selectedCustomer.favoriteSong}
                        fill
                        className="object-cover"
                        sizes="256px"
                      />
                    </div>
                    <h4 className="text-white text-xl font-bold text-center">{selectedCustomer.favoriteSong}</h4>
                  </motion.div>
                  {/* Floating glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-pink-500/20 rounded-3xl blur-2xl -z-10"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    }}
                  />
                </motion.div>
              )}

              {/* Minutes Listened Bubble */}
              {selectedCustomer.minutesListened && (
                <motion.div
                  initial={{ opacity: 0, x: 100, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 100, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.5 }}
                  className="relative pointer-events-auto"
                >
                  <motion.div
                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl w-full"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Headphones className="w-5 h-5 text-blue-400" />
                      <h3 className="text-white/80 text-sm font-medium uppercase tracking-wider">Minutes Listened</h3>
                    </div>
                    <div className="text-center">
                      <p className="text-white text-4xl font-bold mb-2">
                        {selectedCustomer.minutesListened.toLocaleString()}
                      </p>
                      <p className="text-white/60 text-sm">
                        {Math.round(selectedCustomer.minutesListened / 60)} hours
                      </p>
                    </div>
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 bg-blue-500/20 rounded-3xl blur-2xl -z-10"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    }}
                  />
                </motion.div>
              )}

              {/* Vinyl Collection Bubble */}
              {selectedCustomer.hasBoughtVinyl && selectedCustomer.vinylCount && (
                <motion.div
                  initial={{ opacity: 0, x: 100, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 100, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.7 }}
                  className="relative pointer-events-auto"
                >
                  <motion.div
                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl w-full"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1.5,
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Disc className="w-5 h-5 text-green-400" />
                      <h3 className="text-white/80 text-sm font-medium uppercase tracking-wider">Vinyl Collection</h3>
                    </div>
                    <div className="text-center">
                      <p className="text-white text-4xl font-bold mb-2">
                        {selectedCustomer.vinylCount}
                      </p>
                      <p className="text-white/60 text-sm">Records Owned</p>
                    </div>
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 bg-green-500/20 rounded-3xl blur-2xl -z-10"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1.5,
                    }}
                  />
                </motion.div>
              )}

              {/* Concerts Attended Bubble */}
              {selectedCustomer.concertsAttended && (
                <motion.div
                  initial={{ opacity: 0, x: 100, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 100, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.9 }}
                  className="relative pointer-events-auto"
                >
                  <motion.div
                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl w-full"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2,
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Ticket className="w-5 h-5 text-yellow-400" />
                      <h3 className="text-white/80 text-sm font-medium uppercase tracking-wider">Concerts Attended</h3>
                    </div>
                    <div className="text-center">
                      <p className="text-white text-4xl font-bold mb-2">
                        {selectedCustomer.concertsAttended}
                      </p>
                      <p className="text-white/60 text-sm">Live Shows</p>
                    </div>
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 bg-yellow-500/20 rounded-3xl blur-2xl -z-10"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2,
                    }}
                  />
                </motion.div>
              )}

              {/* Merch Purchased Bubble */}
              {selectedCustomer.merchPurchased && selectedCustomer.merchPurchased.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 100, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 100, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 1.1 }}
                  className="relative pointer-events-auto"
                >
                  <motion.div
                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl w-full"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.5,
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <ShoppingBag className="w-5 h-5 text-orange-400" />
                      <h3 className="text-white/80 text-sm font-medium uppercase tracking-wider">Merch Purchased</h3>
                    </div>
                    <div className="space-y-2">
                      {selectedCustomer.merchPurchased.map((item, index) => (
                        <div
                          key={index}
                          className="bg-white/5 rounded-lg px-3 py-2 text-white text-sm text-center border border-white/10"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 bg-orange-500/20 rounded-3xl blur-2xl -z-10"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2.5,
                    }}
                  />
                </motion.div>
              )}

              {/* Close Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => {
                  setSelectedCustomer(null)
                  setSearchQuery("")
                }}
                className="pointer-events-auto col-span-2 justify-self-end bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 rounded-full p-3 text-white/80 hover:text-white transition-all shadow-lg"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>
          )}
        </AnimatePresence>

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
    </motion.div>
  )
}

