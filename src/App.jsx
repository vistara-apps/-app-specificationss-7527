import React, { useState, useEffect } from 'react'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import LendingPool from './components/LendingPool'
import CreditScore from './components/CreditScore'
import CollateralManager from './components/CollateralManager'
import { verifAgentsAPI } from './services/api'

function App() {
  const { publicKey, connected } = useWallet()
  const { connection } = useConnection()
  const [userStats, setUserStats] = useState({
    creditScore: 0,
    creditTier: 'C',
    collateralLocked: 0,
    borrowedAmount: 0,
    availableCredit: 0,
    repaymentStatus: 'current'
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (connected && publicKey) {
      initializeUser()
    }
  }, [connected, publicKey])

  const initializeUser = async () => {
    setLoading(true)
    try {
      // Mock credit verification using Vistara VerifAgents API
      const creditData = await verifAgentsAPI.verifyCreditScore(publicKey.toString())
      
      setUserStats(prevStats => ({
        ...prevStats,
        creditScore: creditData.score,
        creditTier: creditData.tier,
        availableCredit: calculateAvailableCredit(creditData.tier, prevStats.collateralLocked)
      }))
    } catch (error) {
      console.error('Failed to initialize user:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateAvailableCredit = (tier, collateral) => {
    if (collateral === 0) return 0
    const multipliers = { A: 1000, B: 750, C: 500 }
    return multipliers[tier] || 0
  }

  const handleCollateralChange = (amount) => {
    setUserStats(prevStats => {
      const newStats = {
        ...prevStats,
        collateralLocked: amount,
        availableCredit: calculateAvailableCredit(prevStats.creditTier, amount)
      }
      return newStats
    })
  }

  const handleBorrow = (amount) => {
    setUserStats(prevStats => ({
      ...prevStats,
      borrowedAmount: prevStats.borrowedAmount + amount,
      availableCredit: prevStats.availableCredit - amount
    }))
  }

  const handleRepay = (amount) => {
    setUserStats(prevStats => ({
      ...prevStats,
      borrowedAmount: Math.max(0, prevStats.borrowedAmount - amount),
      availableCredit: prevStats.availableCredit + amount
    }))
  }

  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {!connected ? (
          <div className="text-center py-20">
            <h1 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Solana Lending Protocol
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Unlock undercollateralized lending with verifiable credit scores. 
              Lock 1 SOL and borrow up to 1000 USDC based on your credit tier.
            </p>
            <p className="text-lg text-purple-300">
              Connect your wallet to get started
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            <Dashboard userStats={userStats} loading={loading} />
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="space-y-8">
                <CreditScore 
                  score={userStats.creditScore}
                  tier={userStats.creditTier}
                  onRefresh={initializeUser}
                  loading={loading}
                />
                <CollateralManager
                  collateralLocked={userStats.collateralLocked}
                  onCollateralChange={handleCollateralChange}
                />
              </div>
              
              <div>
                <LendingPool
                  userStats={userStats}
                  onBorrow={handleBorrow}
                  onRepay={handleRepay}
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App