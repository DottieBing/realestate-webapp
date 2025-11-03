import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useForm, SubmitHandler } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Home,  
  MessageCircle,   
  DollarSign,
  X
} from 'lucide-react'
import { supabase, Property } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import PropertyCard from '../components/PropertyCard'

const propertySchema = yup.object({
  title: yup.string().required(),
  description: yup.string().required(),
  price: yup.number().positive('Price must be positive').required(),
  location: yup.string().required(),
  property_type: yup.string().oneOf(['house', 'apartment', 'condo', 'land']).required(),
  listing_type: yup.string().oneOf(['sale', 'rent']).required(),
  bedrooms: yup.number().min(0).nullable(),
  bathrooms: yup.number().min(0).nullable(),
  area: yup.number().positive().nullable(),
})

type PropertyFormData = yup.InferType<typeof propertySchema>

const Dashboard: React.FC = () => {
  const { user, profile } = useAuth()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingProperty, setEditingProperty] = useState<Property | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [stats, setStats] = useState({
    totalProperties: 0,
    totalViews: 0,
    totalMessages: 0,
    totalRevenue: 0
  })

  const { register, handleSubmit, formState: { errors }, reset, setValue, } = useForm<PropertyFormData>({
    resolver: yupResolver(propertySchema),
  })

  useEffect(() => {
    if (user) {
      fetchUserProperties()
      fetchStats()
    }
  }, [user])

  const fetchUserProperties = async () => {
    if (!user) return

    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('listed_by', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setProperties(data || [])
    } catch (error) {
      console.error('Error fetching properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    if (!user) return

    try {
      // Get total properties count
      const { count: propertiesCount } = await supabase
        .from('properties')
        .select('*', { count: 'exact', head: true })
        .eq('listed_by', user.id)

      // Get total views count
      const { count: viewsCount } = await supabase
        .from('views')
        .select('*', { count: 'exact', head: true })
        .eq('listed_by', user.id)

      // Get total messages count
      const { count: messagesCount } = await supabase
        .from('messages')
        .select('*', { count: 'exact', head: true })
        .eq('receiver_id', user.id)

      // Get total revenue count
      const { count: revenueCount } = await supabase
        .from('revenue')
        .select('*', { count: 'exact', head: true })
        .eq('listed_by', user.id)

      setStats({
        totalProperties: propertiesCount || 0,
        totalViews: viewsCount || 0,
        totalMessages: messagesCount || 0,
        totalRevenue: revenueCount || 0,
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const onSubmit: SubmitHandler<PropertyFormData> = async (data) => {
    console.log(data)
    if (!user) return

    try {
      setSubmitting(true)
      
      const propertyData = {
        ...data,
        listed_by: user.id,
        images: ['https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg'], // Default image
        features: [],
        is_featured: false,
        status: 'active' as const,
      }

      if (editingProperty) {
        const { error } = await supabase
          .from('properties')
          .update(propertyData)
          .eq('id', editingProperty.id)

        if (error) throw error
      } else {
        const { error } = await supabase
          .from('properties')
          .insert(propertyData)

        if (error) throw error
      }

      await fetchUserProperties()
      await fetchStats()
      handleCloseModal()
    } catch (error) {
      console.error('Error saving property:', error)
      alert('Failed to save property. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (property: Property) => {
    setEditingProperty(property)
    setValue('title', property.title)
    setValue('description', property.description)
    setValue('price', property.price)
    setValue('location', property.location)
    setValue('property_type', property.property_type)
    setValue('listing_type', property.listing_type)
    setValue('bedrooms', property.bedrooms)
    setValue('bathrooms', property.bathrooms)
    setValue('area', property.area)
    setShowAddModal(true)
  }

  const handleDelete = async (propertyId: string) => {
    if (!confirm('Are you sure you want to delete this property?')) return

    try {
      const { error } = await supabase
        .from('properties')
        .delete()
        .eq('id', propertyId)

      if (error) throw error

      await fetchUserProperties()
      await fetchStats()
    } catch (error) {
      console.error('Error deleting property:', error)
      alert('Failed to delete property. Please try again.')
    }
  }

  const handleCloseModal = () => {
    setShowAddModal(false)
    setEditingProperty(null)
    reset()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-8 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-48 bg-gray-300"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-300 rounded mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {profile?.full_name || 'User'}!
            </h1>
            <p className="text-gray-600 mt-2">Manage your property listings and track performance</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Property</span>
          </button>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {[
            { icon: Home, label: 'Total Properties', value: stats.totalProperties, color: 'text-blue-600' },
            { icon: Eye, label: 'Total Views', value: stats.totalViews, color: 'text-green-600' },
            { icon: MessageCircle, label: 'Messages', value: stats.totalMessages, color: 'text-purple-600' },
            { icon: DollarSign, label: 'Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, color: 'text-yellow-600' },
          ].map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Properties Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Properties</h2>
            <span className="text-gray-600">{properties.length} propert{properties.length !== 1 ? 'ies' : 'y'}</span>
          </div>

          {properties.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-lg shadow-md">
              <Home className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No properties yet</h3>
              <p className="text-gray-600 mb-6">Start by adding your first property listing</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary"
              >
                Add Your First Property
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property, index) => (
                <div key={property.id} className="relative">
                  <PropertyCard property={property} index={index} />
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button
                      onClick={() => handleEdit(property)}
                      className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200"
                    >
                      <Edit className="h-4 w-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(property.id)}
                      className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Add/Edit Property Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {editingProperty ? 'Edit Property' : 'Add New Property'}
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Title
                  </label>
                  <input
                    {...register('title')}
                    type="text"
                    className={`input-field ${errors.title ? 'border-red-300' : ''}`}
                    placeholder="Beautiful 3BR House in Downtown"
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    {...register('location')}
                    type="text"
                    className={`input-field ${errors.location ? 'border-red-300' : ''}`}
                    placeholder="New York, NY"
                  />
                  {errors.location && (
                    <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Type
                  </label>
                  <select
                    {...register('property_type')}
                    className={`input-field ${errors.property_type ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select type</option>
                    <option value="house">House</option>
                    <option value="apartment">Apartment</option>
                    <option value="condo">Condo</option>
                    <option value="land">Land</option>
                  </select>
                  {errors.property_type && (
                    <p className="mt-1 text-sm text-red-600">{errors.property_type.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Listing Type
                  </label>
                  <select
                    {...register('listing_type')}
                    className={`input-field ${errors.listing_type ? 'border-red-300' : ''}`}
                  >
                    <option value="">Select type</option>
                    <option value="sale">For Sale</option>
                    <option value="rent">For Rent</option>
                  </select>
                  {errors.listing_type && (
                    <p className="mt-1 text-sm text-red-600">{errors.listing_type.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price ($)
                  </label>
                  <input
                    {...register('price')}
                    type="number"
                    className={`input-field ${errors.price ? 'border-red-300' : ''}`}
                    placeholder="500000"
                  />
                  {errors.price && (
                    <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Area (sqft)
                  </label>
                  <input
                    {...register('area')}
                    type="number"
                    className="input-field"
                    placeholder="2000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bedrooms
                  </label>
                  <input
                    {...register('bedrooms')}
                    type="number"
                    min="0"
                    className="input-field"
                    placeholder="3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bathrooms
                  </label>
                  <input
                    {...register('bathrooms')}
                    type="number"
                    min="0"
                    step="0.5"
                    className="input-field"
                    placeholder="2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  {...register('description')}
                  rows={4}
                  className={`input-field resize-none ${errors.description ? 'border-red-300' : ''}`}
                  placeholder="Describe your property in detail..."
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                )}
              </div>

              <div className="flex space-x-4 pt-6">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 btn-secondary"
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting 
                    ? (editingProperty ? 'Updating...' : 'Adding...') 
                    : (editingProperty ? 'Update Property' : 'Add Property')
                  }
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Dashboard