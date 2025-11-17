"use client"

import { useState, useMemo } from "react"
import { Search, Music, Heart, Disc, Star, User } from "lucide-react"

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

// Mock customer database - in a real app, this would come from an API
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

export default function CustomerSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerData | null>(null)

  const filteredCustomers = useMemo(() => {
    if (!searchQuery.trim()) return []
    const query = searchQuery.toLowerCase()
    return CUSTOMER_DATABASE.filter(customer =>
      customer.name.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const handleSelectCustomer = (customer: CustomerData) => {
    setSelectedCustomer(customer)
    setSearchQuery(customer.name)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    if (!value.trim()) {
      setSelectedCustomer(null)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-6 space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Search customer by name..."
          className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all"
        />
        
        {/* Search Results Dropdown */}
        {searchQuery && filteredCustomers.length > 0 && !selectedCustomer && (
          <div className="absolute z-10 w-full mt-2 bg-black/90 border border-white/20 rounded-lg overflow-hidden shadow-xl">
            {filteredCustomers.map((customer) => (
              <button
                key={customer.name}
                onClick={() => handleSelectCustomer(customer)}
                className="w-full px-4 py-3 text-left hover:bg-white/10 transition-colors border-b border-white/10 last:border-b-0"
              >
                <div className="text-white font-medium">{customer.name}</div>
                <div className="text-white/60 text-sm mt-1">{customer.fanLevel}</div>
              </button>
            ))}
          </div>
        )}

        {searchQuery && filteredCustomers.length === 0 && !selectedCustomer && (
          <div className="absolute z-10 w-full mt-2 bg-black/90 border border-white/20 rounded-lg p-4 text-white/60 text-center">
            No customer found
          </div>
        )}
      </div>

      {/* Customer Details Card */}
      {selectedCustomer && (
        <div className="bg-white/10 border border-white/20 rounded-lg p-6 backdrop-blur-sm animate-in fade-in slide-in-from-top-2 duration-300">
          {/* Header */}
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
              ×
            </button>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Favorite Song */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="flex items-center gap-2 text-white/60 mb-2">
                <Music className="w-4 h-4" />
                <span className="text-sm font-medium">Favorite Song</span>
              </div>
              <p className="text-white text-lg font-semibold">{selectedCustomer.favoriteSong}</p>
            </div>

            {/* Favorite Album */}
            {selectedCustomer.favoriteAlbum && (
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 text-white/60 mb-2">
                  <Disc className="w-4 h-4" />
                  <span className="text-sm font-medium">Favorite Album</span>
                </div>
                <p className="text-white text-lg font-semibold">{selectedCustomer.favoriteAlbum}</p>
              </div>
            )}

            {/* Vinyl Status */}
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

            {/* Total Purchases */}
            {selectedCustomer.totalPurchases && (
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 text-white/60 mb-2">
                  <Star className="w-4 h-4" />
                  <span className="text-sm font-medium">Total Purchases</span>
                </div>
                <p className="text-white text-lg font-semibold">{selectedCustomer.totalPurchases}</p>
              </div>
            )}

            {/* Member Since */}
            {selectedCustomer.memberSince && (
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-center gap-2 text-white/60 mb-2">
                  <User className="w-4 h-4" />
                  <span className="text-sm font-medium">Member Since</span>
                </div>
                <p className="text-white text-lg font-semibold">{selectedCustomer.memberSince}</p>
              </div>
            )}

            {/* Last Purchase */}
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

          {/* Notes */}
          {selectedCustomer.notes && (
            <div className="mt-4 bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="text-white/60 text-sm font-medium mb-2">Notes</div>
              <p className="text-white/80">{selectedCustomer.notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

