import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const cars = [
  {
    brand: 'Mercedes-Benz',
    category: 'Performance Sedan',
    image: '/Images/Mercedes-Benz-E63_AMG-2017-Front.8b39fdf0.jpg',
    alt: 'Mercedes Benz',
    name: 'Mercedes-Benz E63',
    price: 100,
    details: [
      'Brand: Mercedes-Benz',
      'Model: E-class 63 (2017)',
      'Engine options: 4.0-liter V8 Biturbo',
      'Power: 612 HorsePower',
      'Performance tech: 4MATIC+ AWD system, Drift Mode, Adaptive air suspension, High-performance braking system',
    ],
  },
  {
    brand: 'BMW',
    category: 'Performance Sedan',
    image: '/Images/large_23a18def-f064-483a-ab04-d9f177d92abc.webp',
    alt: 'BMW',
    name: 'BMW M5',
    price: 200,
    details: [
      'Brand: BMW',
      'Model: BMW M5 (2017)',
      'Engine: 4.4L V8 twin-turbo',
      'Power: 600 HorsePower',
      'Performance Tech: Adaptive suspension, Launch control, Active M differential, AWD and switchable RWD mode',
    ],
  },
  {
    brand: 'Kia',
    category: 'Hatchback',
    image: '/Images/1 Kia Picanto review 20205 UK.jpg',
    alt: 'Kia Picanto',
    name: 'Kia Picanto',
    price: 20,
    details: [
      'Brand: Kia',
      'Model: Kia Picanto (2026)',
      'Engine: 1.0L 3-cylinder petrol or 1.2L 4-cylinder petrol',
      'Manual or automatic transmission',
    ],
  },
  {
    brand: 'Toyota',
    category: 'Sedan',
    image: '/Images/2014_Toyota_Corolla_Test_Drive_Review_summaryImage.jpeg',
    alt: 'Toyota Corolla',
    name: 'Toyota Corolla',
    price: 30,
    details: [
      'Brand: Toyota',
      'Model: Toyota Corolla S (2014)',
      'Engine: 1.8L 4-cylinder',
      'Power: 132 hp',
      'Drive: Front-wheel drive, CVT automatic or 6-speed manual',
    ],
  },
  {
    brand: 'Nissan',
    category: 'Hatchback',
    image: '/Images/nissan-micra-front-driving-three-quarters.jpg',
    alt: 'Nissan Micra',
    name: 'Nissan Micra',
    price: 5,
    details: [
      'Brand: Nissan',
      'Model: Nissan Micra (2013)',
      'Engine: 1.2L 3-cylinder petrol, 80 hp',
      '1.2L supercharged DIG-S, about 98 hp',
    ],
  },
  {
    brand: 'Toyota',
    category: 'SUV Crossover',
    image: '/Images/2025-Toyota-RAV4-Hybrid-XSE-Exterior.webp',
    alt: 'Toyota RAV4',
    name: 'Toyota RV4',
    price: 50,
    details: [
      'Brand: Toyota',
      'Model: Toyota RV4 XL (2025)',
      'Engine: 2.5L 4-cylinder',
      'Power: 203 hp',
      'Transmission: 8-speed automatic, FWD or AWD',
    ],
  },
  {
    brand: 'Audi',
    category: 'SUV Crossover',
    image: '/Images/2019-audi-q3.jpg',
    alt: 'Audi Q3',
    name: 'Audi Q3',
    price: 70,
    details: [
      'Brand: Audi',
      'Model: Audi Q3 (2019)',
      'Engine: 2.0L turbocharged 4-cylinder',
      'Power: 228 hp',
      'Transmission: 8-speed automatic, Quattro AWD',
    ],
  },
  {
    brand: 'Mercedes-Benz',
    category: 'SUV',
    image: '/Images/14395_st0640_116.webp',
    alt: 'Mercedes-Benz',
    name: 'Mercedes-Benz G63',
    price: 300,
    details: [
      'Brand: Mercedes-Benz',
      'Model: Mercedes-Benz 63 (2020)',
      'Engine: 4.0L twin-turbo V8',
      'Power: 577 hp',
    ],
  },
  {
    brand: 'Volkswagen',
    category: 'SUV Crossover',
    image: '/Images/2017-Volkswagen-Tiguan-162TSI-279776.webp',
    alt: 'Volkswagen Tiguan',
    name: 'Volkswagen Tiguan',
    price: 70,
    details: [
      'Brand: Volkswagen',
      'Model: Volkswagen Tiguan (2019)',
      'Engine: 2.0L turbocharged 4-cylinder',
      'Power: 184 hp',
      'Transmission: 8-speed automatic, FWD or AWD',
    ],
  },
  {
    brand: 'Ferrari',
    category: 'Super Cars',
    image: '/Images/2022-ferrari-812-competizione-main.jpg',
    alt: 'Ferrari',
    name: 'Ferrari Competizione',
    price: 700,
    details: [
      'Brand: Ferrari',
      'Model: Ferrari Competizione (2022)',
      'Engine: 6.5L V12 naturally aspirated',
      'Power: about 830 hp',
      '0-100 km/h: about 2.85 sec, top speed about 340 km/h',
    ],
  },
  {
    brand: 'Mini Cooper',
    category: 'Hatchback',
    image: '/Images/9fc1af2507b099b00c54d2cc17e5c5c3.webp',
    alt: 'Mini Cooper',
    name: 'Mini Cooper',
    price: 80,
    details: [
      'Brand: Mini Cooper',
      'Model: Mini Cooper',
      'Engine: 1.5L turbo, 2.0L turbo in Cooper S, or Electric Cooper SE',
    ],
  },
  {
    brand: 'Volkswagen',
    category: 'Hatchback',
    image: '/Images/WH12990-4201-00-front-800x600.jpg',
    alt: 'Volkswagen Golf',
    name: 'Volkswagen Golf',
    price: 65,
    details: [
      'Brand: Volkswagen',
      'Model: Golf',
      'Engine: 2.0L turbo engine',
      'Power: 328 horsepower',
      'All-wheel drive, adaptive cruise control, navigation system',
    ],
  },
  {
    brand: 'Cadillac CT5-V Blackwing',
    category: 'Performance Sedan',
    image: '/Images/IMG_9933-2-scaled.webp',
    alt: 'Cadillac CT5-V Blackwing',
    name: 'Cadillac CT5-V',
    price: 170,
    details: [
      'Brand: Cadillac',
      'Model: CT5-V',
      'Engine: 6.2L supercharged V8',
      'Power: 668 horsepower',
      '0-60 mph in about 3.4 seconds, top speed over 200 mph',
    ],
  },
  {
    brand: 'Porsche Panamera',
    category: 'Performance Sedan',
    image: '/Images/2020_porsche_panamera-pic-5414288596615523469-1024x768.jpeg',
    alt: 'Porsche Panamera',
    name: 'Porsche Panamera',
    price: 375,
    details: [
      'Brand: Porsche',
      'Model: Panamera',
      'Engine: 2.9L twin-turbo V6',
      'Power: 348 horsepower',
      '8-speed PDK automatic transmission',
    ],
  },
  {
    brand: 'Audi',
    category: 'Sedan',
    image: '/Images/2019-audi-a6.jpg',
    alt: 'Audi A6',
    name: 'Audi A6',
    price: 90,
    details: [
      'Brand: Audi',
      'Model: A6',
      'Engine: 2.0L turbocharged inline-4 or 3.0L turbocharged V6 mild hybrid',
      'Power: around 261 to 335 horsepower',
    ],
  },
  {
    brand: 'Tesla Model Y',
    category: 'SUV Crossover',
    image: '/Images/Tesla model Y-16.webp',
    alt: 'Tesla Model Y',
    name: 'Tesla Model Y',
    price: 150,
    details: [
      'Brand: Tesla',
      'Model: Model Y',
      'Engine: Single electric motor RWD or dual electric motors AWD',
      '0-100 km/h about 4.7 seconds',
      'Up to around 600 km range depending on version',
    ],
  },
  {
    brand: 'Kia',
    category: 'SUV Crossover',
    image: '/Images/2024-kia-sportage.jpg',
    alt: 'Kia Sportage',
    name: 'Kia Sportage',
    price: 55,
    details: [
      'Brand: Kia',
      'Model: Sportage',
      'Engine: 2.5L inline 4-cylinder',
      'Power: 187 horsepower',
      '8-speed automatic transmission',
    ],
  },
  {
    brand: 'Honda CRV',
    category: 'SUV Crossover',
    image: '/Images/161476_2019_CR-V_hybrid.jpg',
    alt: 'Honda CRV',
    name: 'Honda CRV',
    price: 40,
    details: [
      'Brand: Honda',
      'Model: CRV',
      'Gasoline engine: 1.5L turbocharged inline-4',
      'Hybrid engine: 2.0L hybrid',
      'Power: 190 horsepower for the turbo engine',
    ],
  },
  {
    brand: 'Rolls Royce',
    category: 'SUV',
    image: '/Images/rolls_royce_cullinan_black_badge_2024_5k-2560x1440.jpg',
    alt: 'Rolls Royce Cullinan',
    name: 'Rolls Royce Cullinan',
    price: 800,
    details: [
      'Brand: Rolls Royce',
      'Model: Cullinan',
      'Engine: 6.75L twin-turbocharged V12',
      '8-speed automatic transmission',
      'All-Wheel Drive',
    ],
  },
  {
    brand: 'Lamborghini',
    category: 'Super Cars',
    image: '/Images/thumb-1920-717071.jpg',
    alt: 'Lamborghini Huracan',
    name: 'Lamborghini Huracan',
    price: 500,
    details: [
      'Brand: Lamborghini',
      'Model: Huracan',
      'Engine: 5.2L naturally aspirated V10',
      '7-speed dual-clutch automatic transmission',
      'Available in RWD or AWD depending on model',
    ],
  },
];

const brands = [
  'Audi',
  'BMW',
  'Cadillac CT5-V Blackwing',
  'Ferrari',
  'Honda CRV',
  'Kia',
  'Lamborghini',
  'Mercedes-Benz',
  'Mini Cooper',
  'Nissan',
  'Porsche Panamera',
  'Rolls Royce',
  'Tesla Model Y',
  'Toyota',
  'Volkswagen',
];

const categories = ['Hatchback', 'Performance Sedan', 'Sedan', 'SUV Crossover', 'SUV', 'Super Cars'];

function Car() {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('all');
  const [category, setCategory] = useState('all');
  const navigate = useNavigate();

  const filteredCars = useMemo(() => {
    return [...cars]
      .sort((firstCar, secondCar) => firstCar.alt.localeCompare(secondCar.alt))
      .filter((car) => {
        const text = `${car.brand} ${car.category} ${car.name} ${car.details.join(' ')}`.toLowerCase();
        const matchesSearch = text.includes(search.toLowerCase());
        const matchesBrand = brand === 'all' || car.brand === brand;
        const matchesCategory = category === 'all' || car.category === category;
        return matchesSearch && matchesBrand && matchesCategory;
      });
  }, [brand, category, search]);

  const selectCar = (car) => {
    localStorage.setItem('selectedcar', JSON.stringify({ name: car.name, price: car.price }));
    alert(`Are you sure you want to book this car ? : ${car.name}`);
    navigate('/contract');
  };

  return (
    <>
      <main>
        <h2>Our Collection:</h2>
        <div className="search-controls">
          <input
            type="text"
            id="searchInput"
            placeholder="Search By Brand Or Model"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select id="filterBrand" value={brand} onChange={(event) => setBrand(event.target.value)}>
            <option value="all">All brands</option>
            {brands.map((brandName) => (
              <option key={brandName} value={brandName}>{brandName}</option>
            ))}
          </select>
          <select id="filterCategory" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">All categories</option>
            {categories.map((categoryName) => (
              <option key={categoryName} value={categoryName}>{categoryName}</option>
            ))}
          </select>
          <button type="button" id="filterButton">Filter</button>
        </div>
        <div className="cars-grid">
          {filteredCars.map((car) => (
            <div className="car-card" data-brand={car.brand} data-category={car.category} key={car.name}>
              <img src={car.image} alt={car.alt} />
              {car.details.map((detail) => (
                <p key={detail}>{detail}</p>
              ))}
              <p className="category">Category: {car.category}</p>
              <p>Price: {car.price}$/day</p>
              <button className="btn" type="button" onClick={() => selectCar(car)}>Book Now</button>
            </div>
          ))}
        </div>
      </main>
      <footer>
        <p>Copyright &copy; JARRAH RENTAL CARS 2026</p>
      </footer>
    </>
  );
}

export default Car;
