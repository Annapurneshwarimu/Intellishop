import React from 'react'

export const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating || 0)
    const hasHalfStar = (rating % 1) >= 0.5

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars.push(<span key={i} className="text-yellow-400">★</span>)
        } else if (i === fullStars && hasHalfStar) {
            stars.push(<span key={i} className="text-yellow-400">⯨</span>)
        } else {
            stars.push(<span key={i} className="text-gray-300">★</span>)
        }
    }
    return stars
}
