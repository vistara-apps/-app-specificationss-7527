import React from 'react'
import { TrendingUp, DollarSign, Shield, Clock } from 'lucide-react'

const Dashboard = ({ userStats, loading }) => {
  const stats = [
    {
      title: 'Available Credit',
      value: `${userStats.availableCredit.toLocaleString()} USDC`,
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
      change: '+12.5%'
    },
    {
      title: 'Collateral Locked',
      value: `${userStats.collateralLocked} SOL`,
      icon: Shield,
      color: 'from-purple-500 to-violet-500',
      change: '0%'
    },
    {
      title: 'Current Debt',
      value: `${userStats.borrowedAmount.toLocaleString()} USDC`,
      icon: DollarSign,
      color: 'from-orange-500 to-red-500',
      change: '-5.2%'
    },
    {
      title: 'Credit Tier',
      value: userStats.creditTier,
      icon: Clock,
      color: 'from-blue-500 to-cyan-500',
      change: userStats.creditScore + ' score'
    }
  ]

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card-gradient rounded-xl p-6 animate-pulse">
            <div className="h-4 bg-gray-700 rounded w-3/4 mb-4"></div>
            <div className="h-8 bg-gray-700 rounded w-1/2 mb-2"></div>
            <div className="h-3 bg-gray-700 rounded w-1/4"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div key={index} className="card-gradient rounded-xl p-6 hover:scale-105 transition-transform duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color}`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm text-green-400">{stat.change}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-400 mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        )
      })}
    </div>
  )
}

export default Dashboard