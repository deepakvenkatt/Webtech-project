import { Restaurant } from './types';

export const CATEGORIES = [
  { id: '1', name: 'Dosa', image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?w=500&h=500&fit=crop&q=90' },
  { id: '2', name: 'Biryani', image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=500&h=500&fit=crop&q=90' },
  { id: '3', name: 'Idli', image: 'https://as2.ftcdn.net/v2/jpg/04/26/94/99/1000_F_426949957_iFC4zrETHm1lFMiLpsVXeAhFQe6vCNAk.jpg?w=500&h=500&fit=crop&q=90' },
  { id: '4', name: 'Parotta', image: 'https://images.herzindagi.info/image/2024/May/Malabar-Parotta.jpg?w=500&h=500&fit=crop&q=90' },
  { id: '5', name: 'Chettinad', image: 'https://thrillingtravel.in/wp-content/uploads/2020/07/1024px-Chettinad_Cuisine.jpg?w=500&h=500&fit=crop&q=90' },
  { id: '6', name: 'Seafood', image: 'https://www.licious.in/blog/wp-content/uploads/2022/02/shutterstock_1773695441-min-750x750.jpg?w=500&h=500&fit=crop&q=90' },
  { id: '7', name: 'Burger', image: 'https://www.tasteofhome.com/wp-content/uploads/2017/09/exps28800_UG143377D12_18_1b_RMS.jpg?w=500&h=500&fit=crop&q=90' },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'res-1',
    name: 'Sri Vaari Bhavan - Dosa Special',
    image: 'http://2.bp.blogspot.com/-KsIuWKh1QRk/UGMmRQGxFgI/AAAAAAAAAK4/tdpGwHDFQJo/s1600/cone-dosa.jpg?w=1200&h=600&fit=crop&q=80',
    rating: 4.8,
    deliveryTime: '30-35 mins',
    cuisines: ['South Indian', 'Dosa', 'Tamil Nadu'],
    costForTwo: 400,
    offer: '₹150 OFF above ₹499',
    menu: [
      { id: 'm1', name: 'Masala Dosa', description: 'Crispy dosa filled with spiced potatoes and onions', price: 120, image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?w=400&h=400&fit=crop&q=80', category: 'Dosa', isVeg: true },
      { id: 'm2', name: 'Ghee Roast Dosa', description: 'Dosa cooked with ghee, crispy and delicious', price: 140, image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?w=400&h=400&fit=crop&q=80', category: 'Dosa', isVeg: true },
      { id: 'm3', name: 'Cone Dosa', description: 'Crispy cone-shaped dosa with potato filling', price: 160, image: 'http://2.bp.blogspot.com/-KsIuWKh1QRk/UGMmRQGxFgI/AAAAAAAAAK4/tdpGwHDFQJo/s1600/cone-dosa.jpg?w=400&h=400&fit=crop&q=80', category: 'Dosa', isVeg: true },
      { id: 'm4', name: 'Sambar - 1 Plate', description: 'Traditional Tamil sambar with vegetables', price: 80, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop&q=80', category: 'Traditional', isVeg: true },
      { id: 'm5', name: 'Idli - 3 pieces', description: 'Fluffy steamed idlis with sambar and chutney', price: 60, image: 'https://as2.ftcdn.net/v2/jpg/04/26/94/99/1000_F_426949957_iFC4zrETHm1lFMiLpsVXeAhFQe6vCNAk.jpg?w=400&h=400&fit=crop&q=80', category: 'Traditional', isVeg: true },
    ]
  },
  {
    id: 'res-2',
    name: 'Amma\'s Kitchen - Authentic Chettinad',
    image: 'https://res.cloudinary.com/the-infatuation/image/upload/c_scale,w_1200,q_auto,f_auto/cms/Amma%E2%80%99s%20South%20Indian%20Cuisine/c88aaa41-2838-42e0-8d63-2756152b11a6?w=1200&h=600&fit=crop&q=80',
    rating: 4.7,
    deliveryTime: '40-45 mins',
    cuisines: ['Chettinad', 'South Indian', 'Non-Veg'],
    costForTwo: 600,
    offer: '₹200 OFF above ₹600',
    menu: [
      { id: 'm6', name: 'Chettinad Chicken Curry', description: 'Spicy authentic Chettinad chicken with coconut and spices', price: 320, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop&q=80', category: 'Chettinad', isVeg: false },
      { id: 'm7', name: 'Chettinad Mutton Biryani', description: 'Traditional slow-cooked mutton biryani', price: 380, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: false },
      { id: 'm8', name: 'Chettinad Fish Fry', description: 'Crispy fried fish with Chettinad spice blend', price: 300, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop&q=80', category: 'Seafood', isVeg: false },
      { id: 'm9', name: 'Parotta with Curry', description: '2 parottas with chicken or vegetable curry', price: 180, image: 'https://images.unsplash.com/photo-1573520750206-e2cf75ba3dab?w=400&h=400&fit=crop&q=80', category: 'Parotta', isVeg: false },
      { id: 'm10', name: 'Vegetable Biryani', description: 'Mixed vegetables in fragrant basmati rice', price: 280, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: true },
    ]
  },
  {
    id: 'res-3',
    name: 'Madras Reef - Coastal Seafood Speciality',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=600&fit=crop&q=80',
    rating: 4.6,
    deliveryTime: '35-40 mins',
    cuisines: ['Seafood', 'Coastal', 'Tamil Nadu'],
    costForTwo: 700,
    offer: '₹100 OFF on first order',
    menu: [
      { id: 'm12', name: 'Prawn Biryani', description: 'Succulent prawns cooked with basmati rice', price: 450, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: false },
      { id: 'm13', name: 'Crab Masala Curry', description: 'Fresh crab in aromatic curry gravy', price: 480, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop&q=80', category: 'Seafood', isVeg: false },
      { id: 'm14', name: 'Fish Biryani', description: 'Tender fish pieces with basmati rice', price: 380, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: false },
      { id: 'm15', name: 'Squid Masala Fry', description: 'Crispy squid with spicy masala coating', price: 350, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop&q=80', category: 'Seafood', isVeg: false },
    ]
  },
  {
    id: 'res-4',
    name: 'Annakilli - Traditional Tamil Kitchen',
    image: 'https://img.freepik.com/premium-photo/traditional-tamil-nadu-kitchen-with-turmeric-spices_167857-55729.jpg?w=1200&h=600&fit=crop&q=80',
    rating: 4.5,
    deliveryTime: '25-30 mins',
    cuisines: ['South Indian', 'Idli', 'Traditional'],
    costForTwo: 300,
    offer: '₹75 OFF above ₹300',
    menu: [
      { id: 'm16', name: 'Idli Sambar (4 pcs)', description: 'Soft idlis with delicious sambar', price: 90, image: 'https://as2.ftcdn.net/v2/jpg/04/26/94/99/1000_F_426949957_iFC4zrETHm1lFMiLpsVXeAhFQe6vCNAk.jpg?w=400&h=400&fit=crop&q=80', category: 'Idli', isVeg: true },
      { id: 'm17', name: 'Rava Idli', description: 'Semolina idli with tempering and spices', price: 100, image: 'https://as2.ftcdn.net/v2/jpg/04/26/94/99/1000_F_426949957_iFC4zrETHm1lFMiLpsVXeAhFQe6vCNAk.jpg?w=400&h=400&fit=crop&q=80', category: 'Idli', isVeg: true },
      { id: 'm18', name: 'Uttapam - Onion & Tomato', description: 'Thick pancake topped with onions and tomatoes', price: 110, image: 'https://images.unsplash.com/photo-1604194026635-ff5e75e4b65c?w=400&h=400&fit=crop&q=80', category: 'Traditional', isVeg: true },
      { id: 'm19', name: 'Medu Vada - 2 pcs', description: 'Crispy savory donuts with chutney', price: 80, image: 'https://as2.ftcdn.net/v2/jpg/04/26/94/99/1000_F_426949957_iFC4zrETHm1lFMiLpsVXeAhFQe6vCNAk.jpg?w=400&h=400&fit=crop&q=80', category: 'Traditional', isVeg: true },
      { id: 'm20', name: 'Pongal - Sweet', description: 'Traditional rice and moong dal dessert', price: 100, image: 'https://images.unsplash.com/photo-1574511120759-3394d3be63d1?w=400&h=400&fit=crop&q=80', category: 'Traditional', isVeg: true },
    ]
  },
  {
    id: 'res-5',
    name: 'Biryani King - Lucknowi & Hyderabadi Styles',
    image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=1200&h=600&fit=crop&q=80',
    rating: 4.9,
    deliveryTime: '35-40 mins',
    cuisines: ['Biryani', 'Mughlai', 'North Indian'],
    costForTwo: 550,
    offer: '₹125 OFF above ₹500',
    menu: [
      { id: 'm21', name: 'Hyderabadi Dum Biryani - Chicken', description: 'Authentic slow-cooked biryani with fragrant basmati', price: 320, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: false },
      { id: 'm22', name: 'Lucknowi Mutton Biryani', description: 'Premium mutton biryani with saffron and dum technique', price: 420, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: false },
      { id: 'm23', name: 'Veg Biryani - Paneer & Vegetable', description: 'Fragrant biryani with cottage cheese and vegetables', price: 280, image: 'https://images.unsplash.com/photo-1574511120759-3394d3be63d1?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: true },
      { id: 'm24', name: 'Egg Biryani', description: 'Boiled eggs layered with fragrant rice', price: 240, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: true },
      { id: 'm25', name: 'Prawn Biryani Special', description: 'Succulent prawns with saffron infused rice', price: 450, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: false },
    ]
  },
  {
    id: 'res-6',
    name: 'Grand Parotta House - Chennai Special',
    image: 'https://i.redd.it/ixmmb8ufajq61.jpg?w=1200&h=600&fit=crop&q=80',
    rating: 4.4,
    deliveryTime: '20-25 mins',
    cuisines: ['Parotta', 'North Chennai', 'Non-Veg'],
    costForTwo: 350,
    offer: 'Free Chai with every order',
    menu: [
      { id: 'm26', name: 'Plain Parotta - 2 pcs', description: 'Flaky layered parotta with butter', price: 80, image: 'https://images.unsplash.com/photo-1573520750206-e2cf75ba3dab?w=400&h=400&fit=crop&q=80', category: 'Parotta', isVeg: true },
      { id: 'm27', name: 'Chicken Curry Parotta', description: 'Spicy chicken curry with 2 parottas', price: 180, image: 'https://images.unsplash.com/photo-1573520750206-e2cf75ba3dab?w=400&h=400&fit=crop&q=80', category: 'Parotta', isVeg: false },
      { id: 'm28', name: 'Mutton Curry Parotta', description: 'Tender mutton curry with 2 parottas', price: 220, image: 'https://images.unsplash.com/photo-1573520750206-e2cf75ba3dab?w=400&h=400&fit=crop&q=80', category: 'Parotta', isVeg: false },
      { id: 'm29', name: 'Paneer Butter Masala Parotta', description: 'Creamy paneer curry with 2 parottas', price: 160, image: 'https://images.unsplash.com/photo-1573520750206-e2cf75ba3dab?w=400&h=400&fit=crop&q=80', category: 'Parotta', isVeg: true },
      { id: 'm30', name: 'Egg Parotta Fry', description: '1 parotta with scrambled eggs and spices', price: 100, image: 'https://images.unsplash.com/photo-1573520750206-e2cf75ba3dab?w=400&h=400&fit=crop&q=80', category: 'Parotta', isVeg: true },
    ]
  },
  {
    id: 'res-7',
    name: 'Saravana Bhavan - Vegetarian Paradise',
    image: 'https://tb-static.uber.com/prod/image-proc/processed_images/39046a5819ebba9e1ce2d92c582e52b8/16bb0a3ab8ea98cfe8906135767f7bf4.jpeg',
    rating: 4.6,
    deliveryTime: '30-35 mins',
    cuisines: ['South Indian', 'Vegetarian', 'Pure Veg'],
    costForTwo: 400,
    offer: '₹100 OFF above ₹400',
    menu: [
      { id: 'm31', name: 'Mixed Vegetable Dosa', description: 'Crispy dosa with mixed vegetables', price: 120, image: 'https://images.unsplash.com/photo-1604194026635-ff5e75e4b65c?w=400&h=400&fit=crop&q=80', category: 'Dosa', isVeg: true },
      { id: 'm32', name: 'Paneer Bhurji Dosa', description: 'Dosa with scrambled paneer filling', price: 150, image: 'https://images.unsplash.com/photo-1604194026635-ff5e75e4b65c?w=400&h=400&fit=crop&q=80', category: 'Dosa', isVeg: true },
      { id: 'm33', name: 'Pesarattu (Moong Dosa)', description: 'Green moong dal dosa with ginger chutney', price: 110, image: 'https://images.unsplash.com/photo-1604194026635-ff5e75e4b65c?w=400&h=400&fit=crop&q=80', category: 'Dosa', isVeg: true },
      { id: 'm34', name: 'Coconut Chutney', description: 'Fresh ground coconut chutney', price: 40, image: 'https://images.unsplash.com/photo-1574511120759-3394d3be63d1?w=400&h=400&fit=crop&q=80', category: 'Chutney', isVeg: true },
      { id: 'm35', name: 'Vegetable Biryani', description: 'Fragrant rice with assorted vegetables', price: 280, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: true },
    ]
  },
  {
    id: 'res-8',
    name: 'Hotel Sangam - North Madras Flavours',
    image: 'https://i2.wp.com/cookingfromheart.com/wp-content/uploads/2017/05/Chettinad-Mushroom-Biryani-4.jpg?fit=1024%2C683&ssl=1&w=1200&h=600&crop=1&q=80',
    rating: 4.7,
    deliveryTime: '35-40 mins',
    cuisines: ['Chettinad', 'Biryani', 'Tamil Cuisine'],
    costForTwo: 650,
    offer: '₹150 OFF above ₹700',
    menu: [
      { id: 'm36', name: 'Chettinadu Chicken Biryani', description: 'Chicken biryani with Chettinad spice blend', price: 350, image: 'https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_2047827035.jpg?w=400&h=400&fit=crop&q=80', category: 'Biryani', isVeg: false },
      { id: 'm37', name: 'Chettinad Lamb Curry', description: 'Tender lamb pieces in rich Chettinad spice', price: 420, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop&q=80', category: 'Chettinad', isVeg: false },
      { id: 'm39', name: 'Chettinadu Fish Fry', description: 'Fish fried with traditional Chettinad spices', price: 320, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop&q=80', category: 'Seafood', isVeg: false },
      { id: 'm40', name: 'Malabar Parotta', description: 'Kerala style parotta with lentil curry', price: 170, image: 'https://images.unsplash.com/photo-1573520750206-e2cf75ba3dab?w=400&h=400&fit=crop&q=80', category: 'Parotta', isVeg: true },
    ]
  },
  {
    id: 'res-9',
    name: 'Burger Bliss - Gourmet Burgers',
    image: 'https://www.tasteofhome.com/wp-content/uploads/2017/09/exps28800_UG143377D12_18_1b_RMS.jpg?w=1200&h=600&fit=crop&q=80',
    rating: 4.6,
    deliveryTime: '20-25 mins',
    cuisines: ['Burgers', 'Fast Food', 'American'],
    costForTwo: 500,
    offer: '₹100 OFF above ₹400',
    menu: [
      { id: 'm41', name: 'Classic Cheeseburger', description: 'Juicy beef patty with melted cheddar cheese, lettuce, tomato, and special sauce', price: 250, image: 'https://www.tasteofhome.com/wp-content/uploads/2017/09/exps28800_UG143377D12_18_1b_RMS.jpg?w=400&h=400&fit=crop&q=80', category: 'Burger', isVeg: false },
      { id: 'm42', name: 'Double Deluxe Burger', description: 'Two beef patties with double cheese, bacon, and crispy fried onions', price: 320, image: 'https://www.tasteofhome.com/wp-content/uploads/2017/09/exps28800_UG143377D12_18_1b_RMS.jpg?w=400&h=400&fit=crop&q=80', category: 'Burger', isVeg: false },
      { id: 'm43', name: 'Veggie Supreme Burger', description: 'Grilled veggie patty with fresh lettuce, tomato, cucumber, and herb mayo', price: 200, image: 'https://www.tasteofhome.com/wp-content/uploads/2017/09/exps28800_UG143377D12_18_1b_RMS.jpg?w=400&h=400&fit=crop&q=80', category: 'Burger', isVeg: true },
      { id: 'm44', name: 'Spicy Sriracha Burger', description: 'Beef patty with sriracha mayo, jalapeños, and pepper jack cheese', price: 280, image: 'https://www.tasteofhome.com/wp-content/uploads/2017/09/exps28800_UG143377D12_18_1b_RMS.jpg?w=400&h=400&fit=crop&q=80', category: 'Burger', isVeg: false },
      { id: 'm45', name: 'Mushroom Swiss Burger', description: 'Beef patty topped with sautéed mushrooms and melted Swiss cheese', price: 290, image: 'https://www.tasteofhome.com/wp-content/uploads/2017/09/exps28800_UG143377D12_18_1b_RMS.jpg?w=400&h=400&fit=crop&q=80', category: 'Burger', isVeg: false },
    ]
  },
];
