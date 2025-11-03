/*
  # Sample Data for Real Estate Application

  1. Sample Properties
    - Creates diverse property listings for testing
    - Includes different property types, prices, and locations
    - Some properties marked as featured
    - Uses realistic property data

  2. Sample Messages
    - Creates example conversations between users
    - Demonstrates messaging functionality
    - Includes both read and unread messages
*/

-- Insert sample properties (these will be associated with the first user who signs up)
INSERT INTO properties (
  title,
  description,
  price,
  location,
  property_type,
  listing_type,
  bedrooms,
  bathrooms,
  area,
  images,
  features,
  listed_by,
  is_featured,
  status
) VALUES
(
  'Modern Downtown Apartment',
  'Beautiful 2-bedroom apartment in the heart of downtown with stunning city views. Features include hardwood floors, stainless steel appliances, and a private balcony. Walking distance to restaurants, shopping, and public transportation.',
  2500,
  'Downtown, New York',
  'apartment',
  'rent',
  2,
  2,
  1200,
  ARRAY[
    'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
    'https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg',
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
  ],
  ARRAY['Hardwood Floors', 'Stainless Steel Appliances', 'Balcony', 'City Views', 'Pet Friendly'],
  (SELECT id FROM profiles LIMIT 1),
  true,
  'active'
),
(
  'Luxury Family Home',
  'Spacious 4-bedroom family home in prestigious neighborhood. Features include gourmet kitchen, master suite with walk-in closet, 3-car garage, and beautifully landscaped backyard with pool.',
  850000,
  'Beverly Hills, CA',
  'house',
  'sale',
  4,
  3,
  3200,
  ARRAY[
    'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg',
    'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
    'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg'
  ],
  ARRAY['Gourmet Kitchen', 'Master Suite', '3-Car Garage', 'Swimming Pool', 'Landscaped Yard'],
  (SELECT id FROM profiles LIMIT 1),
  true,
  'active'
),
(
  'Cozy Studio Apartment',
  'Perfect starter home or investment property. This cozy studio features an open floor plan, modern fixtures, and great natural light. Located in a quiet neighborhood with easy access to public transportation.',
  1200,
  'Brooklyn, NY',
  'apartment',
  'rent',
  0,
  1,
  500,
  ARRAY[
    'https://images.pexels.com/photos/2029541/pexels-photo-2029541.jpeg',
    'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg'
  ],
  ARRAY['Open Floor Plan', 'Modern Fixtures', 'Natural Light', 'Quiet Neighborhood'],
  (SELECT id FROM profiles LIMIT 1),
  false,
  'active'
),
(
  'Waterfront Condo',
  'Stunning waterfront condo with panoramic ocean views. Features include floor-to-ceiling windows, modern kitchen with granite countertops, and access to building amenities including gym and rooftop deck.',
  650000,
  'Miami Beach, FL',
  'condo',
  'sale',
  2,
  2,
  1100,
  ARRAY[
    'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg',
    'https://images.pexels.com/photos/2029694/pexels-photo-2029694.jpeg',
    'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg'
  ],
  ARRAY['Ocean Views', 'Floor-to-Ceiling Windows', 'Granite Countertops', 'Building Gym', 'Rooftop Deck'],
  (SELECT id FROM profiles LIMIT 1),
  true,
  'active'
),
(
  'Suburban Family Home',
  'Charming 3-bedroom home in family-friendly neighborhood. Features include updated kitchen, finished basement, large backyard, and 2-car garage. Close to schools and parks.',
  425000,
  'Westchester, NY',
  'house',
  'sale',
  3,
  2,
  1800,
  ARRAY[
    'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg',
    'https://images.pexels.com/photos/1571457/pexels-photo-1571457.jpeg'
  ],
  ARRAY['Updated Kitchen', 'Finished Basement', 'Large Backyard', '2-Car Garage', 'Near Schools'],
  (SELECT id FROM profiles LIMIT 1),
  false,
  'active'
),
(
  'Prime Development Land',
  'Excellent opportunity for developers! 2-acre lot in rapidly growing area with approved plans for residential development. All utilities available. Perfect for building luxury homes or townhouses.',
  300000,
  'Austin, TX',
  'land',
  'sale',
  0,
  0,
  87120,
  ARRAY[
    'https://images.pexels.com/photos/1396118/pexels-photo-1396118.jpeg'
  ],
  ARRAY['2 Acres', 'Approved Plans', 'All Utilities', 'Development Ready', 'Growing Area'],
  (SELECT id FROM profiles LIMIT 1),
  false,
  'active'
),
(
  'Luxury Penthouse',
  'Exclusive penthouse with private elevator access. Features include 3 bedrooms, 3 bathrooms, gourmet kitchen, wine cellar, and private rooftop terrace with 360-degree city views.',
  4500,
  'Manhattan, NY',
  'apartment',
  'rent',
  3,
  3,
  2200,
  ARRAY[
    'https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg',
    'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
  ],
  ARRAY['Private Elevator', 'Gourmet Kitchen', 'Wine Cellar', 'Rooftop Terrace', '360-Degree Views'],
  (SELECT id FROM profiles LIMIT 1),
  true,
  'active'
),
(
  'Charming Cottage',
  'Quaint 2-bedroom cottage with original hardwood floors and vintage charm. Features include fireplace, screened porch, and mature gardens. Perfect for those seeking character and tranquility.',
  320000,
  'Savannah, GA',
  'house',
  'sale',
  2,
  1,
  1000,
  ARRAY[
    'https://images.pexels.com/photos/1396119/pexels-photo-1396119.jpeg',
    'https://images.pexels.com/photos/1571454/pexels-photo-1571454.jpeg'
  ],
  ARRAY['Original Hardwood', 'Fireplace', 'Screened Porch', 'Mature Gardens', 'Vintage Charm'],
  (SELECT id FROM profiles LIMIT 1),
  false,
  'active'
);