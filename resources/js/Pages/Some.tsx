import React, { useState } from 'react';
import {
    ChevronDownIcon,
    ChevronUpIcon,
    HomeIcon,
    ClipboardDocumentListIcon as ClipboardListIcon,
    BookmarkIcon,
    UserIcon,
} from '@heroicons/react/24/outline';

/* Small helper component for each category item */
function CategoryItem({ icon, label }) {
    return (
        <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-blue-50 text-blue-600">
            <span className="text-2xl leading-none" role="img" aria-label={label}>
                {icon}
            </span>
            <span className="mt-2 text-[0.65rem] font-medium text-center whitespace-nowrap">
                {label}
            </span>
        </div>
    );
}

/* Helper component for each pharmacy card */
function PharmacyCard({ pharmacy }) {
    const { name, address, distance, hours, image } = pharmacy;
    return (
        <div className="flex items-start gap-3 p-3 bg-white rounded-xl shadow">
            <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-200 flex items-center justify-center text-xl">
                {image ? (
                    <img src={image} alt={name} className="w-full h-full object-cover" />
                ) : (
                    <span role="img" aria-label="hospital">🏥</span>
                )}
            </div>
            <div className="flex flex-col justify-start">
                <span className="font-medium text-sm text-gray-800">{name}</span>
                <span className="text-xs text-gray-500 leading-snug">{address}</span>
                <div className="flex items-center gap-3 mt-1 text-xs">
                    <span className="flex items-center text-gray-600">
                        <span className="w-2 h-2 mr-1 rounded-full bg-blue-500"></span>
                        {distance}
                    </span>
                    <span className="flex items-center text-gray-600">
                        <span className="w-2 h-2 mr-1 rounded-full bg-green-500"></span>
                        {hours}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default function MedicineApp() {
    const [showAllCategories, setShowAllCategories] = useState(false);

    const categories = [
        { icon: '🦠', label: 'Covid‑19' },
        { icon: '👁️', label: 'Mata' },
        { icon: '🦷', label: 'Gigi' },
        { icon: '❤️', label: 'Jantung' },
        { icon: '🩹', label: 'P3K' },
        { icon: '👂', label: 'Telinga' },
        { icon: '🍎', label: 'Diet' },
        { icon: '🥗', label: 'Pencernaan' },
    ];

    const pharmacies = [
        {
            name: 'Apotek Bunda',
            address: 'Jalan Jenderal Sudirman No 18',
            distance: '800 m',
            hours: '08:00 – 19:30',
            image: null,
        },
        {
            name: 'Apotek K‑24',
            address: 'Jalan Gajah Mada No 126',
            distance: '4,2 km',
            hours: '10:00 – 20:00',
            image: null,
        },
        {
            name: 'Kimia Farma',
            address: 'Jalan Dewi Sartika No 89',
            distance: '3,2 km',
            hours: '08:00 – 19:00',
            image: null,
        },
    ];

    return (
        <div className="min-h-screen bg-blue-50 flex flex-col items-center py-8">
            {/* Phone container */}
            <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-xl overflow-hidden">
                {/* Header */}
                <div className="relative bg-blue-600 text-white pt-8 pb-10 px-5 rounded-t-3xl">
                    <div className="text-sm">Selamat Datang,</div>
                    <div className="flex items-center space-x-2 text-2xl font-bold">
                        <span>Dita!</span>
                        <span role="img" aria-label="waving hand">👋</span>
                    </div>
                    <div className="text-xs opacity-80 mt-1">
                        Mau beli obat apa hari ini?
                    </div>
                    {/* Decorative capsule */}
                    <div className="absolute right-0 top-0 w-20 h-20 bg-yellow-400 rounded-bl-3xl pointer-events-none"></div>
                </div>

                {/* Search bar */}
                <div className="px-5 -mt-6">
                    <input
                        type="text"
                        placeholder="Cari obat disini…"
                        className="w-full bg-white border border-gray-200 rounded-xl py-2 px-4 text-sm placeholder-gray-400 shadow focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none"
                    />
                </div>

                {/* Category section */}
                <div className="px-5 mt-6">
                    <div className="font-semibold text-base mb-4 text-gray-800">
                        Obat Berdasarkan Kategori
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                        {(showAllCategories ? categories : categories.slice(0, 4)).map(cat => (
                            <CategoryItem key={cat.label} icon={cat.icon} label={cat.label} />
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowAllCategories(!showAllCategories)}
                        className="mt-4 w-full flex items-center justify-center space-x-1 bg-blue-600 text-white text-sm font-medium py-2 rounded-full shadow-md hover:bg-blue-700 transition-colors"
                    >
                        <span>{showAllCategories ? 'Tutup' : 'Lihat Semua'}</span>
                        {showAllCategories ? (
                            <ChevronUpIcon className="w-4 h-4" />
                        ) : (
                            <ChevronDownIcon className="w-4 h-4" />
                        )}
                    </button>
                </div>

                {/* Pharmacies section */}
                <div className="px-5 mt-8 pb-24">
                    <div className="font-semibold text-base mb-4 text-gray-800">
                        Obat di Apotek Terdekat
                    </div>
                    <div className="flex flex-col space-y-4">
                        {pharmacies.map(pharmacy => (
                            <PharmacyCard key={pharmacy.name} pharmacy={pharmacy} />
                        ))}
                    </div>
                </div>

                {/* Bottom navigation bar */}
                <nav className="fixed bottom-0 left-0 right-0 flex justify-center py-3 bg-transparent">
                    <div className="w-full max-w-sm mx-auto bg-white rounded-t-3xl shadow-xl px-8 py-3 flex items-center justify-between">
                        <HomeIcon className="w-6 h-6 text-blue-600" />
                        <ClipboardListIcon className="w-6 h-6 text-gray-400" />
                        <BookmarkIcon className="w-6 h-6 text-gray-400" />
                        <UserIcon className="w-6 h-6 text-gray-400" />
                    </div>
                </nav>
            </div>
        </div>
    );
}
