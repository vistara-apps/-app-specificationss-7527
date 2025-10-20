import React, { useState } from 'react'
import { ArrowDownCircle, ArrowUpCircle, TrendingUp, Users, Clock } from 'lucide-react'

const LendingPool = ({ userStats, onBorrow, onRepay }) => {
  const [borrowAmount, setBorrowAmount] = useState('')
  const [repayAmount, setRepayAmount] = useState('')
  const [activeTab, setActiveTab] = useState('borrow')
  const [isProcessing, setIsProcessing] = useState(false)

  const poolStats = {
    totalLiquidity: 2450000,
    borrowRate: 8.5,
    supplyRate: 6.2,
    utilization: 68.3,
    activeLoans: 1247
  }

  const handleBorrow = async () => {
    const amount = parseFloat(borrowAmount)
    if (!amount || amount <= 0 || amount > userStats.availableCredit) return

    setIsProcessing(true)
    setTimeout(() => {
      onBorrow(amount)
      setBorrowAmount('')
      setIsProcessing(false)
    }, 2000)
  }

  const handleRepay = async () => {
    const amount = parseFloat(repayAmount)
    if (!amount || amount <= 0 || amount > userStats.borrowedAmount) return

    setIsProcessing(true)
    setTimeout(() => {
      onRepay(amount)
      setRepayAmount('')
      setIsProcessing(false)
    }, 2000)
  }

  const setMaxBorrow = () => {
    setBorrowAmount(userStats.availableCredit.toString())
  }

  const setMaxRepay = () => {
    setRepayAmount(userStats.borrowedAmount.toString())
  }

  return (
    <div className="card-gradient rounded-xl p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-2">USDC Lending Pool</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-green-400">{poolStats.borrowRate}%</div>
            <div className="text-xs text-gray-400">Borrow APY</div>
          </div>
          <div>
            <div className="text-lg font-bold text-blue-400">{poolStats.supplyRate}%</div>
            <div className="text-xs text-gray-400">Supply APY</div>
          </div>
          <div>
            <div className="text-lg font-bold text-purple-400">{poolStats.utilization}%</div>
            <div className="text-xs text-gray-400">Utilization</div>
          </div>
          <div>
            <div className="text-lg font-bold text-pink-400">{poolStats.activeLoans}</div>
            <div className="text-xs text-gray-400">Active Loans</div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('borrow')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === 'borrow'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ArrowDownCircle className="h-4 w-4 inline mr-2" />
            Borrow
          </button>
          <button
            onClick={() => setActiveTab('repay')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === 'repay'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ArrowUpCircle className="h-4 w-4 inline mr-2" />
            Repay
          </button>
        </div>
      </div>

      {activeTab === 'borrow' ? (
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-400">Borrow Amount</label>
              <span className="text-xs text-gray-500">
                Available: {userStats.availableCredit.toLocaleString()} USDC
              </span>
            </div>
            <div className="relative">
              <input
                type="number"
                value={borrowAmount}
                onChange={(e) => setBorrowAmount(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-3 text-white pr-20"
                placeholder="0.00"
                max={userStats.availableCredit}
                disabled={userStats.availableCredit === 0}
              />
              <button
                onClick={setMaxBorrow}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-purple-400 hover:text-purple-300 font-medium"
                disabled={userStats.availableCredit === 0}
              >
                MAX
              </button>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Interest Rate</span>
              <span className="text-white">{poolStats.borrowRate}% APY</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Credit Tier</span>
              <span className="text-white">Tier {userStats.creditTier}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Collateral Required</span>
              <span className="text-green-400">1 SOL minimum</span>
            </div>
          </div>

          <button
            onClick={handleBorrow}
            disabled={!borrowAmount || parseFloat(borrowAmount) <= 0 || parseFloat(borrowAmount) > userStats.availableCredit || isProcessing || userStats.collateralLocked === 0}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            {isProcessing ? 'Processing...' : userStats.collateralLocked === 0 ? 'Lock Collateral First' : 'Borrow USDC'}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-400">Repay Amount</label>
              <span className="text-xs text-gray-500">
                Outstanding: {userStats.borrowedAmount.toLocaleString()} USDC
              </span>
            </div>
            <div className="relative">
              <input
                type="number"
                value={repayAmount}
                onChange={(e) => setRepayAmount(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-3 text-white pr-20"
                placeholder="0.00"
                max={userStats.borrowedAmount}
                disabled={userStats.borrowedAmount === 0}
              />
              <button
                onClick={setMaxRepay}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-purple-400 hover:text-purple-300 font-medium"
                disabled={userStats.borrowedAmount === 0}
              >
                MAX
              </button>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Current Debt</span>
              <span className="text-white">{userStats.borrowedAmount.toLocaleString()} USDC</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Repayment Status</span>
              <span className="text-green-400 capitalize">{userStats.repaymentStatus}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Health Factor</span>
              <span className="text-green-400">Healthy</span>
            </div>
          </div>

          <button
            onClick={handleRepay}
            disabled={!repayAmount || parseFloat(repayAmount) <= 0 || parseFloat(repayAmount) > userStats.borrowedAmount || isProcessing}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:from-green-600 hover:to-emerald-600 transition-all"
          >
            {isProcessing ? 'Processing...' : 'Repay Loan'}
          </button>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-1">
            <TrendingUp className="h-4 w-4 text-green-400" />
            <span className="text-gray-400">Pool Liquidity</span>
          </div>
          <span className="text-white font-medium">
            {poolStats.totalLiquidity.toLocaleString()} USDC
          </span>
        </div>
      </div>
    </div>
  )
}

export default LendingPool