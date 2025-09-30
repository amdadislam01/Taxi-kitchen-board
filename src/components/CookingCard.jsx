import React from 'react'
import { CookingPot, ScrollText, SoupIcon } from "lucide-react";
const CookingCard = () => {
    const totalOrders = 10;
    return (
        <section className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto p-6'>
            <div className="border-4 border-yellow-400 border-dotted rounded-2xl border-primary p-5">
                <div className="flex flex-col lg:flex-row items-center justify-between">
                    <ScrollText className="animate-pulse" color="#fcb700" size={100} />
                    <div className="text-xl text-center">
                        Current Orders
                        <h2 className="text-6xl font-bold">{totalOrders}</h2>
                    </div>
                </div>
            </div>
            <div className="border-4 border-yellow-400 border-dotted rounded-2xl border-primary p-5">
                <div className="flex flex-col lg:flex-row items-center justify-between">
                    <SoupIcon className="animate-pulse" color="#fcb700" size={100} />
                    <div className="text-xl text-center">
                        Current Cooking
                        <h2 className="text-6xl font-bold">{totalOrders}</h2>
                    </div>
                </div>
            </div>
            <div className="border-4 border-yellow-400 border-dotted rounded-2xl border-primary p-5">
                <div className="flex flex-col lg:flex-row items-center justify-between">
                    <CookingPot className="animate-pulse" color="#fcb700" size={100} />
                    <div className="text-xl text-center">
                        Orders Ready
                        <h2 className="text-6xl font-bold">{totalOrders}</h2>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CookingCard
