import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Bed, Bath, Square, Star } from 'lucide-react'
import { Property } from '../lib/supabase'

interface PropertyCardProps {
  property: Property
  index?: number
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, index = 0 }) => {
  const formatPrice = (price: number, type: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
    
    return type === 'rent' ? `${formatted}/month` : formatted
  }

  const getPropertyTypeLabel = (type: string) => {
    const labels = {
      house: 'House',
      apartment: 'Apartment',
      condo: 'Condo',
      land: 'Land'
    }
    return labels[type as keyof typeof labels] || type
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="property-card"
    >
      <Link to={`/properties/${property.id}`}>
        <div className="relative">
          <img
            src={property.images[0] || 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg'}
            alt={property.title}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-4 left-4 flex space-x-2">
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
              property.listing_type === 'sale' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-blue-100 text-blue-800'
            }`}>
              For {property.listing_type === 'sale' ? 'Sale' : 'Rent'}
            </span>
            {property.is_featured && (
              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800 flex items-center">
                <Star className="h-3 w-3 mr-1" />
                Featured
              </span>
            )}
          </div>
          <div className="absolute top-4 right-4">
            <span className="bg-white bg-opacity-90 px-2 py-1 text-xs font-semibold rounded">
              {getPropertyTypeLabel(property.property_type)}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200 line-clamp-1">
              {property.title}
            </h3>
            <span className="text-xl font-bold text-primary-600">
              {formatPrice(property.price, property.listing_type)}
            </span>
          </div>

          <div className="flex items-center text-gray-600 mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">{property.location}</span>
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {property.description}
          </p>

          {property.property_type !== 'land' && (
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              {property.bedrooms !== null && (
                <div className="flex items-center">
                  <Bed className="h-4 w-4 mr-1" />
                  <span>{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</span>
                </div>
              )}
              {property.bathrooms !== null && (
                <div className="flex items-center">
                  <Bath className="h-4 w-4 mr-1" />
                  <span>{property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}</span>
                </div>
              )}
              {property.area && (
                <div className="flex items-center">
                  <Square className="h-4 w-4 mr-1" />
                  <span>{property.area.toLocaleString()} sqft</span>
                </div>
              )}
            </div>
          )}

          {property.features && property.features.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {property.features.slice(0, 3).map((feature, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                >
                  {feature}
                </span>
              ))}
              {property.features.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                  +{property.features.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}

export default PropertyCard