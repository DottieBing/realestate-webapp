/*
  # Sample Data for Real Estate Application

  1. Sample Properties
    - Mix of houses, apartments, condos, and land
    - Various price ranges and locations
    - Both sale and rent listings
    - Some featured properties

  2. Sample Users
    - Test profiles for property owners
    - Different roles and locations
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
    'New York, NY',
    'apartment',
    'rent',
    2,
    2,
    1200,
    ARRAY[
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg',
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg'
    ],
    ARRAY['Hardwood Floors', 'Stainless Steel Appliances', 'Balcony', 'City Views', 'Pet Friendly'],
    (SELECT id FROM auth.users LIMIT 1),
    true,
    'active'
  ),
  (
    'Luxury Family Home',
    'Spacious 4-bedroom, 3-bathroom family home in prestigious neighborhood. Features include gourmet kitchen, master suite with walk-in closet, landscaped backyard, and 2-car garage. Perfect for families looking for comfort and elegance.',
    750000,
    'Los Angeles, CA',
    'house',
    'sale',
    4,
    3,
    2800,
    ARRAY[
      'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg'
    ],
    ARRAY['Gourmet Kitchen', 'Master Suite', 'Landscaped Yard', '2-Car Garage', 'Fireplace'],
    (SELECT id FROM auth.users LIMIT 1),
    true,
    'active'
  ),
  (
    'Cozy Studio Loft',
    'Charming studio loft in trendy arts district. Open floor plan with exposed brick walls, high ceilings, and large windows. Includes modern kitchen and bathroom. Perfect for young professionals or artists.',
    1200,
    'Austin, TX',
    'apartment',
    'rent',
    0,
    1,
    600,
    ARRAY[
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
      'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg'
    ],
    ARRAY['Exposed Brick', 'High Ceilings', 'Large Windows', 'Modern Kitchen', 'Arts District'],
    (SELECT id FROM auth.users LIMIT 1),
    false,
    'active'
  ),
  (
    'Waterfront Condo',
    'Stunning 3-bedroom waterfront condo with panoramic ocean views. Features include floor-to-ceiling windows, granite countertops, and private beach access. Resort-style amenities including pool, gym, and concierge service.',
    850000,
    'Miami, FL',
    'condo',
    'sale',
    3,
    2,
    1800,
    ARRAY[
      'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
    ],
    ARRAY['Ocean Views', 'Beach Access', 'Pool', 'Gym', 'Concierge', 'Granite Countertops'],
    (SELECT id FROM auth.users LIMIT 1),
    true,
    'active'
  ),
  (
    'Mountain View Retreat',
    'Peaceful 3-bedroom house with breathtaking mountain views. Features include stone fireplace, wrap-around deck, and mature landscaping. Perfect retreat from city life while still being close to amenities.',
    4500,
    'Denver, CO',
    'house',
    'rent',
    3,
    2,
    2200,
    ARRAY[
      'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'
    ],
    ARRAY['Mountain Views', 'Stone Fireplace', 'Wrap-around Deck', 'Mature Landscaping', 'Quiet Location'],
    (SELECT id FROM auth.users LIMIT 1),
    false,
    'active'
  ),
  (
    'Prime Development Land',
    'Excellent opportunity for developers! 2-acre lot in rapidly growing area with approved plans for residential development. Close to schools, shopping, and major highways. Utilities available at street.',
    300000,
    'Seattle, WA',
    'land',
    'sale',
    NULL,
    NULL,
    87120,
    ARRAY[
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'
    ],
    ARRAY['Development Opportunity', 'Approved Plans', 'Utilities Available', 'Growing Area', 'Near Schools'],
    (SELECT id FROM auth.users LIMIT 1),
    false,
    'active'
  ),
  (
    'Historic Brownstone',
    'Beautifully restored 19th-century brownstone in historic district. Features original hardwood floors, ornate moldings, and modern updates throughout. 4 bedrooms, 3.5 baths, and private garden.',
    1250000,
    'Boston, MA',
    'house',
    'sale',
    4,
    4,
    3200,
    ARRAY[
      'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg',
      'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg'
    ],
    ARRAY['Historic Character', 'Original Hardwood', 'Ornate Moldings', 'Private Garden', 'Modern Updates'],
    (SELECT id FROM auth.users LIMIT 1),
    true,
    'active'
  ),
  (
    'Urban Penthouse',
    'Spectacular penthouse with 360-degree city views. Features include chef\'s kitchen, master suite with spa bathroom, private rooftop terrace, and smart home technology throughout.',
    3800,
    'Chicago, IL',
    'apartment',
    'rent',
    2,
    2,
    1600,
    ARRAY[
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg'
    ],
    ARRAY['360-Degree Views', 'Chef\'s Kitchen', 'Rooftop Terrace', 'Smart Home', 'Spa Bathroom'],
    (SELECT id FROM auth.users LIMIT 1),
    true,
    'active'
  );