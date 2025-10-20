import React, { useState } from 'react'
import { Lock, Unlock, Plus, Minus } from 'lucide-react'

const CollateralManager = ({ collateralLocked, onCollateralChange }) => {
  const [pendingAmount, setPendingAmount] = useState(0)
  const [isLocking, setIsLocking] = useState(false)

  const handleLockCollateral = async () => {
    if (pendingAmount <= 0) return
    
    setIsLocking(true)
    // Simulate transaction delay
    setTimeout(() => {
      onCollateralChange(collateralLocked + pendingAmount)
      setPendingAmount(0)
      setIsLocking(false)
    }, 2000)
  }

  const handleUnlockCollateral = async () => {
    if (collateralLocked <= 0) return
    
    setIsLocking(true)
    // Simulate transaction delay
    setTimeout(() => {
      onCollateralChange(0)
      setIsLocking(false)
    }, 2000)
  }

  const adjustAmount = (delta) => {
    setPendingAmount(Math.max(0, pendingAmount + delta))
  }

  return (
    <div className="card-gradient rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Collateral Management</h2>
        <div className="flex items-center space-x-2">
          <Lock className="h-5 w-5 text-purple-400" />
          <span className="text-sm text-gray-400">Secured</span>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Currently Locked</span>
            <span className="text-lg font-bold text-white">{collateralLocked} SOL</span>
          </div>
          <div className="text-xs text-gray-500">
            ≈ ${(collateralLocked * 95).toFixed(2)} USD
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Amount to Lock
            </label>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => adjustAmount(-0.1)}
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
                disabled={pendingAmount <= 0}
              >
                <Minus className="h-4 w-4 text-gray-400" />
              </button>
              <div className="flex-1 text-center">
                <input
                  type="number"
                  value={pendingAmount}
                  onChange={(e) => setPendingAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-center"
                  placeholder="0.0"
                  step="0.1"
                  min="0"
                />
                <div className="text-xs text-gray-500 mt-1">SOL</div>
              </div>
              <button
                onClick={() => adjustAmount(0.1)}
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                <Plus className="h-4 w-4 text-gray-400" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handleLockCollateral}
              disabled={pendingAmount <= 0 || isLocking}
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              <Lock className="h-4 w-4" />
              <span>{isLocking ? 'Locking...' : 'Lock Collateral'}</span>
            </button>

            <button
              onClick={handleUnlockCollateral}
              disabled={collateralLocked <= 0 || isLocking}
              className="flex items-center justify-center space-x-2 bg-gray-700 text-white py-3 px-4 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-all"
            >
              <Unlock className="h-4 w-4" />
              <span>{isLocking ? 'Unlocking...' : 'Unlock All'}</span>
            </button>
          </div>
        </div>

        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
            <div className="text-sm text-yellow-200">
              <p className="font-medium mb-1">Undercollateralized Lending</p>
              <p className="text-xs text-yellow-300">
                You can borrow more than your collateral value based on your credit tier. 
                Higher tiers unlock greater lending capacity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollateralManager