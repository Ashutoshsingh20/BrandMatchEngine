import { useState } from 'react'
import './App.css'

interface Influencer {
  id: number
  name: string
  niche: string
  followers: number
  engagementRate: number
  avgViews: number
  platforms: string[]
}

interface Brand {
  name: string
  industry: string
  budget: number
  targetAudience: string
}

interface MatchScore {
  influencer: Influencer
  score: number
  reasons: string[]
}

const SAMPLE_INFLUENCERS: Influencer[] = [
  { id: 1, name: "Sarah Tech", niche: "Technology", followers: 250000, engagementRate: 4.2, avgViews: 15000, platforms: ["YouTube", "Twitter"] },
  { id: 2, name: "Fitness Mike", niche: "Health & Fitness", followers: 180000, engagementRate: 5.8, avgViews: 12000, platforms: ["Instagram", "TikTok"] },
  { id: 3, name: "Beauty Bella", niche: "Beauty & Fashion", followers: 420000, engagementRate: 6.1, avgViews: 28000, platforms: ["Instagram", "YouTube"] },
  { id: 4, name: "Gaming Pro", niche: "Gaming", followers: 560000, engagementRate: 7.2, avgViews: 45000, platforms: ["Twitch", "YouTube"] },
  { id: 5, name: "Food Explorer", niche: "Food & Travel", followers: 310000, engagementRate: 5.4, avgViews: 22000, platforms: ["Instagram", "YouTube"] },
  { id: 6, name: "Tech Reviewer", niche: "Technology", followers: 890000, engagementRate: 3.9, avgViews: 62000, platforms: ["YouTube", "Twitter"] },
  { id: 7, name: "Lifestyle Lucy", niche: "Lifestyle", followers: 275000, engagementRate: 6.5, avgViews: 18000, platforms: ["Instagram", "TikTok"] },
  { id: 8, name: "Eco Warrior", niche: "Sustainability", followers: 145000, engagementRate: 8.1, avgViews: 11000, platforms: ["Instagram", "YouTube"] },
]

function App() {
  const [brand, setBrand] = useState<Brand>({
    name: '',
    industry: '',
    budget: 0,
    targetAudience: ''
  })
  const [matches, setMatches] = useState<MatchScore[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const calculateMatch = (influencer: Influencer, brand: Brand): MatchScore => {
    let score = 0
    const reasons: string[] = []

    // Niche matching (40 points)
    if (influencer.niche.toLowerCase().includes(brand.industry.toLowerCase()) || 
        brand.industry.toLowerCase().includes(influencer.niche.toLowerCase())) {
      score += 40
      reasons.push("Perfect niche alignment")
    } else if (influencer.niche === "Lifestyle") {
      score += 20
      reasons.push("Lifestyle influencer (versatile)")
    }

    // Budget matching (25 points)
    const estimatedCost = (influencer.followers / 1000) * 10 // Simple pricing model
    if (estimatedCost <= brand.budget) {
      score += 25
      reasons.push("Within budget")
    } else if (estimatedCost <= brand.budget * 1.2) {
      score += 15
      reasons.push("Slightly above budget but manageable")
    }

    // Engagement rate (20 points)
    if (influencer.engagementRate > 6) {
      score += 20
      reasons.push("Exceptional engagement rate")
    } else if (influencer.engagementRate > 4) {
      score += 12
      reasons.push("Good engagement rate")
    } else {
      score += 5
      reasons.push("Average engagement")
    }

    // Reach (15 points)
    if (influencer.followers > 500000) {
      score += 15
      reasons.push("Large audience reach")
    } else if (influencer.followers > 200000) {
      score += 10
      reasons.push("Medium audience reach")
    } else {
      score += 5
      reasons.push("Targeted micro-influencer")
    }

    return { influencer, score, reasons }
  }

  const handleSearch = () => {
    if (!brand.name || !brand.industry || brand.budget <= 0) {
      alert('Please fill in all brand details')
      return
    }

    setIsSearching(true)
    
    // Simulate AI processing
    setTimeout(() => {
      const matchScores = SAMPLE_INFLUENCERS
        .map(inf => calculateMatch(inf, brand))
        .filter(match => match.score >= 30)
        .sort((a, b) => b.score - a.score)
      
      setMatches(matchScores)
      setIsSearching(false)
    }, 1500)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🎯 BrandMatch Engine</h1>
        <p>AI-Powered Influencer Discovery & Brand Matching</p>
      </header>

      <div className="container">
        <div className="brand-form">
          <h2>Brand Details</h2>
          <div className="form-group">
            <label>Brand Name</label>
            <input
              type="text"
              placeholder="Enter your brand name"
              value={brand.name}
              onChange={(e) => setBrand({...brand, name: e.target.value})}
            />
          </div>
          
          <div className="form-group">
            <label>Industry/Niche</label>
            <input
              type="text"
              placeholder="e.g., Technology, Fashion, Food"
              value={brand.industry}
              onChange={(e) => setBrand({...brand, industry: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Campaign Budget ($)</label>
            <input
              type="number"
              placeholder="Enter your budget"
              value={brand.budget || ''}
              onChange={(e) => setBrand({...brand, budget: parseFloat(e.target.value) || 0})}
            />
          </div>

          <div className="form-group">
            <label>Target Audience</label>
            <input
              type="text"
              placeholder="e.g., Millennials, Tech enthusiasts"
              value={brand.targetAudience}
              onChange={(e) => setBrand({...brand, targetAudience: e.target.value})}
            />
          </div>

          <button 
            className="search-btn" 
            onClick={handleSearch}
            disabled={isSearching}
          >
            {isSearching ? '🔍 Analyzing...' : '🚀 Find Perfect Matches'}
          </button>
        </div>

        {matches.length > 0 && (
          <div className="results">
            <h2>Top Matches ({matches.length})</h2>
            <div className="matches-grid">
              {matches.map((match) => (
                <div key={match.influencer.id} className="match-card">
                  <div className="match-header">
                    <h3>{match.influencer.name}</h3>
                    <div className={`score ${match.score >= 70 ? 'excellent' : match.score >= 50 ? 'good' : 'average'}`}>
                      {match.score}%
                    </div>
                  </div>
                  
                  <div className="influencer-stats">
                    <div className="stat">
                      <span className="label">Niche:</span>
                      <span className="value">{match.influencer.niche}</span>
                    </div>
                    <div className="stat">
                      <span className="label">Followers:</span>
                      <span className="value">{(match.influencer.followers / 1000).toFixed(0)}K</span>
                    </div>
                    <div className="stat">
                      <span className="label">Engagement:</span>
                      <span className="value">{match.influencer.engagementRate}%</span>
                    </div>
                    <div className="stat">
                      <span className="label">Avg Views:</span>
                      <span className="value">{(match.influencer.avgViews / 1000).toFixed(0)}K</span>
                    </div>
                  </div>

                  <div className="platforms">
                    {match.influencer.platforms.map(p => (
                      <span key={p} className="platform-badge">{p}</span>
                    ))}
                  </div>

                  <div className="reasons">
                    <strong>Why this match:</strong>
                    <ul>
                      {match.reasons.map((reason, idx) => (
                        <li key={idx}>{reason}</li>
                      ))}
                    </ul>
                  </div>

                  <button className="contact-btn">Contact Influencer</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {matches.length === 0 && !isSearching && brand.name && (
          <div className="no-results">
            <p>No matches found. Try adjusting your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
