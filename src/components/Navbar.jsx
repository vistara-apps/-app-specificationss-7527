import React from 'react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Coins, Menu } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="border-b border-gray-800 bg-gray-900/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
              <Coins className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Solana Lending</h1>
              <p className="text-xs text-gray-400">Undercollateralized DeFi</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Dashboard</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Lending</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Analytics</a>
          </div>
          
          <div className="flex items-center space-x-4">
            <WalletMultiButton className="!bg-gradient-to-r !from-purple-500 !to-pink-500 !rounded-lg !text-sm !py-2 !px-4 !h-10" />
            <button className="md:hidden p-2 text-gray-400 hover:text-white">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar