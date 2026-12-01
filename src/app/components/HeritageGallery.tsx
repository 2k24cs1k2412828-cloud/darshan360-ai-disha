import { useState } from 'react';
import { motion } from 'motion/react';
import { Map, Image as ImageIcon, Camera, Star } from 'lucide-react';

interface HeritageImage {
  id: number;
  title: string;
  location: string;
  description: string;
  image: string;
  rating: number;
  category: string;
}

const heritageImages: HeritageImage[] = [
  {
    id: 1,
    title: 'Kashi Vishwanath & Dashashwamedh',
    location: 'Varanasi, Uttar Pradesh',
    description: 'Sacred waterfront ghats of eternal Kashi hosting timeless evening Ganga Aarti, sunrise boats, and the grand Vishwanath Corridor.',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&q=80',
    rating: 4.9,
    category: 'Ghat'
  },
  {
    id: 2,
    title: 'Shri Ram Janmabhoomi Dham',
    location: 'Ayodhya, Uttar Pradesh',
    description: 'Magnificent pink-sandstone Nagara architecture beside the holy Saryu River where Deepotsav illuminates thousands of earthen lamps.',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80',
    rating: 4.9,
    category: 'Temple'
  },
  {
    id: 3,
    title: 'Taj Mahal & Mehtab Bagh',
    location: 'Agra, Uttar Pradesh',
    description: 'Iconic UNESCO white Makrana marble monument on the Yamuna riverbank, paired with serene sunset gardens across the water.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80',
    rating: 4.9,
    category: 'UNESCO'
  },
  {
    id: 4,
    title: 'Bara Imambara & Rumi Darwaza',
    location: 'Lucknow, Uttar Pradesh',
    description: '1784 Awadhi architectural marvel famed for its column-free central vaulted hall, acoustic Bhulbhulaiya maze, and ceremonial gateway.',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80',
    rating: 4.8,
    category: 'Heritage'
  },
  {
    id: 5,
    title: 'Jhansi Fort & Kalinjar Bastion',
    location: 'Bundelkhand, Uttar Pradesh',
    description: 'Legendary hilltop citadel of Rani Lakshmibai alongside Chandela rock-cut sculptures at Kalinjar and Gupta-era Deogarh.',
    image: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=800&q=80',
    rating: 4.7,
    category: 'Fort'
  },
  {
    id: 6,
    title: 'Bateshwar 101 Yamuna Ghats',
    location: 'Agra District, Uttar Pradesh',
    description: 'Quiet crescent bend of the Yamuna lined with 101 Bhadawar-era Shiva temples and ancient Jain shrines of Shauripur.',
    image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?w=800&q=80',
    rating: 4.7,
    category: 'Hidden Gem'
  }
];

interface HeritageGalleryProps {
  theme: 'morning' | 'evening';
}

export function HeritageGallery({ theme }: HeritageGalleryProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[var(--glass-border)]">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-[var(--accent-primary)]" />
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            Heritage Gallery
          </h3>
        </div>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Explore Darshan 360's heritage journey through stunning visuals
        </p>
      </div>

      {/* Scrollable Image Gallery */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {heritageImages.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-2xl overflow-hidden shadow-lg border border-[var(--glass-border)]"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute top-3 right-3 glass rounded-full px-2 py-1 flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-xs font-medium text-[var(--text-primary)]">
                  {item.rating}
                </span>
              </div>
              <div className="absolute top-3 left-3">
                <span className="glass rounded-full px-2 py-1 text-xs font-medium text-[var(--text-primary)]">
                  {item.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                {item.title}
              </h4>
              <p className="text-sm text-[var(--accent-primary)] mb-2">
                📍 {item.location}
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}