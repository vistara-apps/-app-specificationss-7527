import React, { useState } from 'react'
import { RefreshCw, CheckCircle, AlertCircle, XCircle } from 'lucide-react'

const CreditScore = ({ score, tier, onRefresh, loading }) => {
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = async () => {
    setRefreshing(true)
    await onRefresh()
    setTimeout(() => setRefreshing(false), 1000)
  }

  const getTierInfo = (tier) => {
    switch (tier) {
      case 'A':
        return {
          icon: CheckCircle,
          color: 'text-green-400',
          bgClass: 'tier-a',
          description: 'Excellent Credit',
          multiplier: '1000x'
        }
      case 'B':
        return {
          icon: AlertCircle,
          color: 'text-yellow-400',
          bgClass: 'tier-b',
          description: 'Good Credit',
          multiplier: '750x'
        }
      case 'C':
        return {
          icon: XCircle,
          color: 'text-red-400',
          bgClass: 'tier-c',
          description: 'Fair Credit',
          multiplier: '500x'
        }
      default:
        return {
          icon: XCircle,
          color: 'text-gray-400',
          bgClass: 'card-gradient',
          description: 'No Credit',
          multiplier: '0x'
        }
    }
  }

  const tierInfo = getTierInfo(tier)
  const TierIcon = tierInfo.icon

  return (
    <div className={`${tierInfo.bgClass} rounded-xl p-6`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Credit Verification</h2>
        <button
          onClick={handleRefresh}
          disabled={loading || refreshing}
          className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 text-gray-400 ${(loading || refreshing) ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="text-center mb-6">
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="2"
            />
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="2"
              strokeDasharray={`${score / 850 * 100}, 100`}
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{score}</div>
              <div className="text-sm text-gray-400">/ 850</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center space-x-3 mb-4">
        <TierIcon className={`h-6 w-6 ${tierInfo.color}`} />
        <span className="text-2xl font-bold text-white">Tier {tier}</span>
      </div>

      <div className="text-center space-y-2">
        <p className="text-gray-300">{tierInfo.description}</p>
        <p className="text-sm text-gray-400">
          Lending Multiplier: <span className="font-semibold text-purple-400">{tierInfo.multiplier}</span>
        </p>
        <p className="text-xs text-gray-500">
          Verified by Vistara VerifAgents
        </p>
      </div>
    </div>
  )
}

export default CreditScore