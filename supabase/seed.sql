-- =====================================================================
-- seed.sql — DEVELOPMENT seed data for DriveShare
-- =====================================================================
-- DEMO / DEVELOPMENT data only. Do not use in production.
-- These records reference auth.users entries that an admin creates
-- manually (see "Admin setup" in README). For a quick local test, create
-- these Supabase Auth users first, then run this seed.

-- ---------------------------------------------------------------
-- Profiles (must match Supabase Auth user UUIDs you created).
-- The three values below are EXAMPLES — replace with the real UUIDs of
-- your created Auth users before running. Use a unique profile for each.
-- ---------------------------------------------------------------

-- NOTE: Because profiles.id references auth.users(id), run these inserts
-- AFTER creating the matching auth users.

-- ---------------------------------------------------------------
-- Cars + images + availability (owner_id: use a host profile UUID)
-- ---------------------------------------------------------------

-- We use gen_random_uuid() for car ids and reference them via variables so
-- the seed stays deterministic without hardcoding specific uuids.

-- Seed a set of realistic Indian-market vehicles matching the existing UI.
do $$
declare
  v_host uuid;
  v_car1 uuid;
  v_car2 uuid;
  v_car3 uuid;
  v_car4 uuid;
  v_car5 uuid;
  v_car6 uuid;
  v_car7 uuid;
  v_car8 uuid;
begin
  -- Use the first host profile as owner for the demo fleet.
  select id into v_host from public.profiles where role = 'host' limit 1;
  if v_host is null then
    raise notice 'No host profile found; skipping car seed.';
    return;
  end if;

  -- Porsche 911 Carrera S
  insert into public.cars
    (owner_id, brand, model, year, category, description, tagline, price_per_day,
     security_deposit, location, address, fuel_type, transmission, seats, mileage,
     horsepower, top_speed, acceleration, doors, color, features, guidelines,
     status, is_verified, is_superhost, instant_book, featured, rating, review_count, trip_count)
  values
    (v_host, 'Porsche', '911 Carrera S', 2024, 'Supercar',
     'Experience the pure adrenaline of the iconic Porsche 911 Carrera S in immaculate condition. Equipped with the legendary 3.0-litre twin-turbocharged flat-six engine and PDK dual-clutch transmission.',
     'The quintessential twin-turbo sports icon', 28500, 30000, 'Bengaluru', 'Indiranagar 100ft Road, Bengaluru',
     'Petrol (98 Octane)', 'Automatic (PDK)', 4, '9.2 km/l', '443 HP', '308 km/h', '3.5s (0-100)',
     2, 'Gentian Blue Metallic',
     '["Sport Chrono Package","BOSE Surround Sound","Panoramic Sunroof","Apple CarPlay & Android Auto","Launch Control","360 Degree Camera"]'::jsonb,
     'Strictly no smoking. High-octane fuel receipts required upon return. Driver must be at least 25 years old.',
     'active', true, true, true, true, 4.96, 38, 64)
  returning id into v_car1;

  -- BMW M4 Competition
  insert into public.cars
    (owner_id, brand, model, year, category, description, tagline, price_per_day,
     security_deposit, location, address, fuel_type, transmission, seats, mileage,
     horsepower, top_speed, acceleration, doors, color, features, guidelines,
     status, is_verified, is_superhost, instant_book, featured, rating, review_count, trip_count)
  values
    (v_host, 'BMW', 'M4 Competition M xDrive', 2024, 'Performance',
     'Immaculate M4 Competition with the twin-turbo S58 inline-six and M xDrive. Isle of Man green metallic with full Merino leather.',
     'Twin-turbo inline-six, AWD grip', 24500, 25000, 'Mumbai', 'Bandra Kurla Complex, Mumbai',
     'Petrol', 'Automatic (8-speed M)', 4, '8.5 km/l', '503 HP', '290 km/h', '3.5s (0-100)',
     2, 'Isle of Man Green',
     '["M Sport Package","Harman Kardon Surround","Laserlight Headlights","Wireless CarPlay","M Drive Professional"]'::jsonb,
     'No smoking. Premium fuel required. Minimum 25 years.',
     'active', true, true, true, true, 4.92, 27, 41)
  returning id into v_car2;

  -- Audi RS e-tron GT
  insert into public.cars
    (owner_id, brand, model, year, category, description, tagline, price_per_day,
     security_deposit, location, address, fuel_type, transmission, seats, mileage,
     horsepower, top_speed, acceleration, doors, color, features, guidelines,
     status, is_verified, is_superhost, instant_book, featured, rating, review_count, trip_count)
  values
    (v_host, 'Audi', 'RS e-tron GT', 2024, 'Electric',
     'Zero-emission grand tourer with 800-volt architecture, instant torque and breathtaking acceleration.',
     'Instant torque, zero emissions', 26000, 27000, 'Delhi', 'Aerocity Gateway, New Delhi',
     'Electric', 'Automatic (1-speed)', 4, '380 km range', '598 HP', '250 km/h', '3.3s (0-100)',
     4, 'Mythos Black',
     '["800V Fast Charging","Bang & Olufsen 3D","Matrix LED","Air Suspension","Thermal Management"]'::jsonb,
     'Charging etiquette required. Please return with at least 40% charge.',
     'active', true, true, true, true, 4.88, 22, 35)
  returning id into v_car3;

  -- Mercedes-Benz AMG GT 63 S
  insert into public.cars
    (owner_id, brand, model, year, category, description, tagline, price_per_day,
     security_deposit, location, address, fuel_type, transmission, seats, mileage,
     horsepower, top_speed, acceleration, doors, color, features, guidelines,
     status, is_verified, is_superhost, instant_book, featured, rating, review_count, trip_count)
  values
    (v_host, 'Mercedes-AMG', 'GT 63 S 4-Door Coupe', 2025, 'Luxury',
     'Handcrafted 4.0-litre twin-turbo V8 luxury grand tourer with Nappa leather interior.',
     'V8 Biturbo luxury grand tourer', 29000, 35000, 'Bengaluru', 'Indiranagar 100ft Road, Bengaluru',
     'Petrol (V8 Biturbo)', 'Automatic (9G-MCT)', 4, '8.8 km/l', '630 HP', '315 km/h', '3.2s (0-100)',
     4, 'Selenite Grey',
     '["Burmester High-End 3D","AMG Performance Exhaust","Airmatic Suspension","Panoramic Roof","360 Camera"]'::jsonb,
     'Strictly no smoking. Premium fuel required.',
     'active', true, true, true, true, 4.9, 19, 30)
  returning id into v_car4;

  -- Toyota Fortuner
  insert into public.cars
    (owner_id, brand, model, year, category, description, tagline, price_per_day,
     security_deposit, location, address, fuel_type, transmission, seats, mileage,
     horsepower, top_speed, acceleration, doors, color, features, guidelines,
     status, is_verified, is_superhost, instant_book, featured, rating, review_count, trip_count)
  values
    (v_host, 'Toyota', 'Fortuner Legender', 2023, 'SUV',
     'Commanding full-size SUV with legendary Toyota reliability. Spacious 7-seater, perfect for family road trips.',
     'Commanding roads, legendary reliability', 8500, 15000, 'Hyderabad', 'Jubilee Hills, Hyderabad',
     'Diesel', 'Automatic (6-speed)', 7, '11 km/l', '201 HP', '180 km/h', '10s (0-100)',
     5, 'Super White',
     '["7 Seater","4x4","Cruise Control","Smart Entry","Ventilated Seats","Sunroof"]'::jsonb,
     'No smoking. Return with full fuel.',
     'active', true, false, true, false, 4.85, 45, 120)
  returning id into v_car5;

  -- Mahindra Thar ROXX
  insert into public.cars
    (owner_id, brand, model, year, category, description, tagline, price_per_day,
     security_deposit, location, address, fuel_type, transmission, seats, mileage,
     horsepower, top_speed, acceleration, doors, color, features, guidelines,
     status, is_verified, is_superhost, instant_book, featured, rating, review_count, trip_count)
  values
    (v_host, 'Mahindra', 'Thar ROXX 5-Door', 2025, 'Off-Road',
     'The all-new 5-door Thar ROXX blends rugged off-road capability with everyday practicality and a panoramic roof.',
     'Rugged capability, everyday comfort', 6800, 12000, 'Goa', 'Panaji, Goa',
     'Diesel', 'Automatic (6-speed)', 5, '13 km/l', '175 HP', '165 km/h', '11s (0-100)',
     5, 'Napoli Black',
     '["5 Door","Panoramic Roof","4x4","Cruise Control","10.25in Touchscreen"]'::jsonb,
     'Ideal for beach roads. No off-road damage.',
     'active', true, false, true, false, 4.8, 32, 88)
  returning id into v_car6;

  -- Hyundai Creta
  insert into public.cars
    (owner_id, brand, model, year, category, description, tagline, price_per_day,
     security_deposit, location, address, fuel_type, transmission, seats, mileage,
     horsepower, top_speed, acceleration, doors, color, features, guidelines,
     status, is_verified, is_superhost, instant_book, featured, rating, review_count, trip_count)
  values
    (v_host, 'Hyundai', 'Creta SX(O)', 2024, 'SUV',
     'Smart, connected compact SUV with panoramic sunroof and advanced ADAS safety.',
     'Smart, connected everyday SUV', 4800, 9000, 'Pune', 'Koregaon Park, Pune',
     'Petrol', 'Automatic (IVT)', 5, '15 km/l', '158 HP', '185 km/h', '10s (0-100)',
     5, 'Abyss Black',
     '["Panoramic Sunroof","ADAS","Bluelink Connected","Wireless Charging","Ventilated Seats"]'::jsonb,
     'No smoking. Return with full fuel.',
     'active', true, false, true, false, 4.82, 60, 210)
  returning id into v_car7;

  -- Tesla Model 3 (EV)
  insert into public.cars
    (owner_id, brand, model, year, category, description, tagline, price_per_day,
     security_deposit, location, address, fuel_type, transmission, seats, mileage,
     horsepower, top_speed, acceleration, doors, color, features, guidelines,
     status, is_verified, is_superhost, instant_book, featured, rating, review_count, trip_count)
  values
    (v_host, 'Tesla', 'Model 3 Performance', 2024, 'Electric',
     'Dual-motor all-wheel drive electric performance sedan with autopilot and a minimalist glass interior.',
     'Silent speed, cutting-edge tech', 12000, 20000, 'Chennai', 'Anna Nagar, Chennai',
     'Electric', 'Automatic (single-speed)', 5, '450 km range', '510 HP', '262 km/h', '3.1s (0-100)',
     4, 'Pearl White',
     '["Autopilot","Glass Roof","Premium Audio","15in Touchscreen","Supercharger Access"]'::jsonb,
     'Return with at least 40% charge. No smoking.',
     'active', true, false, true, true, 4.9, 27, 75)
  returning id into v_car8;

  -- Car images (reuse real Unsplash automotive imagery used across the UI)
  insert into public.car_images (car_id, image_url, is_primary, display_order) values
    (v_car1, 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1400&q=80', true, 0),
    (v_car1, 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80', false, 1),
    (v_car2, 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=80', true, 0),
    (v_car3, 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1400&q=80', true, 0),
    (v_car4, 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=80', true, 0),
    (v_car5, 'https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?auto=format&fit=crop&w=1400&q=80', true, 0),
    (v_car6, 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1400&q=80', true, 0),
    (v_car7, 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1400&q=80', true, 0),
    (v_car8, 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1400&q=80', true, 0);

  -- Availability for the next 180 days (all available by default)
  insert into public.car_availability (car_id, start_date, end_date, is_available)
  select c.id, current_date, current_date + 180, true
  from public.cars c
  where c.id in (v_car1, v_car2, v_car3, v_car4, v_car5, v_car6, v_car7, v_car8);
end $$;

-- ---------------------------------------------------------------
-- Sample reviews
-- ---------------------------------------------------------------
-- Reviews require a completed booking (see review_guard trigger), so they are
-- intentionally not seeded directly here. Create them through the app after a
-- booking reaches COMPLETED, or use supabase's service role + a matching
-- completed booking row in development.

raise notice 'DriveShare development seed complete.';
