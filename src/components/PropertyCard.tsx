import { Link } from 'react-router-dom';
import { Users, MapPin, Wifi, Home } from 'lucide-react';
import { Property } from '../utils/supabase';
import { PROPERTY_TYPES, PLACEHOLDER_IMAGE } from '../config/constants';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const typeLabel = PROPERTY_TYPES[property.type as keyof typeof PROPERTY_TYPES]?.label;
  const imageUrl = property.image_urls?.[0] || PLACEHOLDER_IMAGE;

  return (
    <Link to={`/appartamento/${property.slug}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden h-full cursor-pointer">
        <div className="relative overflow-hidden bg-gray-200 h-48">
          <img
            src={imageUrl}
            alt={property.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
              {typeLabel}
            </span>
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-800 mb-2">{property.name}</h3>

          <div className="space-y-2 mb-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <MapPin size={16} className="text-blue-600" />
              <span>{property.zone}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Users size={16} className="text-blue-600" />
              <span>Fino a {property.max_guests} ospiti</span>
            </div>

            <div className="flex items-center space-x-2">
              <Home size={16} className="text-blue-600" />
              <span>{property.bedrooms} cam{property.bedrooms !== 1 ? 'ere' : 'era'}</span>
            </div>
          </div>

          <p className="text-sm text-gray-600 line-clamp-2 mb-4">
            {property.description}
          </p>

          <div className="flex items-center space-x-2 mb-4 flex-wrap gap-2">
            {property.amenities.slice(0, 3).map((amenity, idx) => (
              <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                {amenity}
              </span>
            ))}
            {property.amenities.length > 3 && (
              <span className="text-xs text-gray-600">+{property.amenities.length - 3}</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <span className="text-sm text-gray-600">{property.minimum_stay}</span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Scopri di più
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
