import React from 'react'
import Hello from '@/components/Hello'
import Card from '@/components/Card'

export default function page() {
    return (
        <div>
            <Hello />
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                <Card
                    img="https://www.melivecode.com/attractions/1.jpg"
                    name="Phi Phi Islands"
                    desc="Phi Phi Islands are a group of islands in Thailand between the large island of Phuket and the Malacca Coastal Strait of Thailand." />
                <Card
                    img="https://www.melivecode.com/attractions/2.jpg"
                    name="Eifel Tower"
                    desc="Eiffel Tower is one of the most famous structures in the world. Eiffel Tower is named after a leading French architect and engineer. It was built as a symbol of the World Fair in 1889." />
                <Card
                    img="https://www.melivecode.com/attractions/3.jpg"
                    name="Times Square"
                    desc="Times Square is a major commercial intersection and tourist destination in Manhattan, New York City." />
                <Card
                    img="https://www.melivecode.com/attractions/4.jpg"
                    name="Mount Fuji"
                    desc="Mount Fuji is the highest mountain in Japan, standing 3,776 meters (12,389 feet). It is an active stratovolcano that last erupted in 1707–1708." />
            </div>
        </div>
    )
}
