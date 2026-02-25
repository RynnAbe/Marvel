import React from 'react'
import Hello from '@/components/Hello'
import Card from '@/components/Card'

export default function page() {
    const avengers = [
        {
            "id": 1,
            "name": "Iron Man",
            "coverimage": "https://i.pinimg.com/736x/01/6f/ce/016fceef0494e63d933491eac40efeff.jpg",
            "base_location": "Stark Tower, NYC",
            "primary_power": "Powered Armor",
            "isPopular": true
        },
        {
            "id": 2,
            "name": "Spider-Man",
            "coverimage": "https://i.pinimg.com/736x/c4/92/f4/c492f4a7f74c40f7ba6d9fa8d375a35c.jpg",
            "base_location": "Queens, New York",
            "primary_power": "Wall-crawling",
            "isPopular": true
        },
        {
            "id": 3,
            "name": "Captain America",
            "coverimage": "https://i.pinimg.com/736x/c3/b7/5a/c3b75af2d465aa65fd1c6e2b21ba6c3f.jpg",
            "base_location": "Washington D.C.",
            "primary_power": "Super Strength",
            "isPopular": true
        },
        {
            "id": 4,
            "name": "Thor",
            "coverimage": "https://i.pinimg.com/736x/30/e4/d9/30e4d9cd3356be63f3ab3c5bba7b71ca.jpg",
            "base_location": "Asgard",
            "primary_power": "Weather Control",
            "isPopular": true
        },
        {
            "id": 5,
            "name": "Black Widow",
            "coverimage": "https://i.pinimg.com/736x/68/c2/45/68c245df465fe827a2e66e2e089c9f26.jpg",
            "base_location": "S.H.I.E.L.D. HQ",
            "primary_power": "Expert Espionage",
            "isPopular": false
        },
        {
            "id": 6,
            "name": "Falcon",
            "coverimage": "https://i.pinimg.com/736x/76/72/5f/76725fbdd63ac9bb4232412595e210c4.jpg",
            "base_location": "Washington D.C.",
            "primary_power": "Mechanical Wings & Aerial Combat",
            "isPopular": false
        },
        {
            "id": 7,
            "name": "Black Panther",
            "coverimage": "https://i.pinimg.com/736x/3c/49/a2/3c49a2a55a3839bcd13fdbcb3e19aebc.jpg",
            "base_location": "Wakanda",
            "primary_power": "Vibranium Suit",
            "isPopular": false
        },
        {
            "id": 8,
            "name": "Doctor Strange",
            "coverimage": "https://i.pinimg.com/1200x/3b/6d/94/3b6d9416f0f464f7953935445232befb.jpg",
            "base_location": "Sanctum Sanctorum",
            "primary_power": "Mystic Arts",
            "isPopular": true
        },
        {
            "id": 9,
            "name": "Scarlet Witch",
            "coverimage": "https://i.pinimg.com/736x/5a/1f/8a/5a1f8a3f30617721a114e5184129ed26.jpg",
            "base_location": "Westview, NJ",
            "primary_power": "Chaos Magic",
            "isPopular": true
        },
        {
            "id": 10,
            "name": "Loki",
            "coverimage": "https://i.pinimg.com/736x/45/5f/f0/455ff0769ad502af0b6233347ef3e107.jpg",
            "base_location": "Asgard / TVA",
            "primary_power": "Illusion Projection & Sorcery",
            "isPopular": true
        }
    ];

    return (
        <div style={{ position: 'relative', padding: '40px' }}>
            <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                textAlign: 'right'
            }}>
                <h3 style={{ margin: 0, fontFamily: 'Arial, sans-serif' }}>Kaung San Thu</h3>
                <h3 style={{ margin: 0, fontFamily: 'Arial, sans-serif' }}>6703124</h3>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>Avengers</h1>
                <h2 style={{ color: '#555', fontFamily: 'Arial, sans-serif' }}>Popular Marvel Avengers Characters</h2>
            </div>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '24px',
                justifyContent: 'center'
            }}>
                {avengers.map((hero) => (
                    <Card
                        key={hero.id}
                        img={hero.coverimage}
                        name={hero.name}
                        isPopular={hero.isPopular}
                        baseLocation={hero.base_location}
                        primaryPower={hero.primary_power}
                    />
                ))}
            </div>
        </div>
    );
}