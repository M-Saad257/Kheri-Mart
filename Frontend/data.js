const data = [
  {
    title: "Classic Brown Kheri Peshawari Chappal",
    description: "Handmade brown leather Kheri-style Peshawari chappal.",
    price: 5500,
    sale: true,
    salePercent: 10,
    discount: 550,
    salePrice: 4950,
    featured: true,
    topSelling: true,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Muhammad Ahsan", review: "Bohat comfortable aur asli leather hai." },
      { user: "Zeeshan Afridi", review: "Perfect fitting, original Peshawari style." }
    ]
  },
  {
    title: "Black Leather Kheri Chappal",
    description: "Premium black leather traditional Kheri Peshawari chappal.",
    price: 6000,
    sale: false,
    salePercent: 0,
    discount: 0,
    salePrice: 6000,
    featured: true,
    topSelling: false,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Imran Khan", review: "Strong sole and premium finishing." },
      { user: "Hassan Ali", review: "Looks classy with shalwar kameez." }
    ]
  },
  {
    title: "Dark Tan Kheri Peshawari Chappal",
    description: "Dark tan handmade Peshawari chappal with durable sole.",
    price: 5200,
    sale: true,
    salePercent: 15,
    discount: 780,
    salePrice: 4420,
    featured: false,
    topSelling: true,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Usman Shah", review: "Long lasting aur bohat araamdeh." },
      { user: "Bilal Ahmad", review: "Stitching bohat zabardast hai." }
    ]
  },
  {
    title: "Light Brown Kheri Chappal",
    description: "Traditional light brown leather Peshawari Kheri chappal.",
    price: 4800,
    sale: false,
    salePercent: 0,
    discount: 0,
    salePrice: 4800,
    featured: false,
    topSelling: false,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Saad Yousaf", review: "Daily wear ke liye best hai." },
      { user: "Faisal Mehmood", review: "Color aur leather dono acha hai." }
    ]
  },
  {
    title: "Camel Brown Kheri Peshawari Chappal",
    description: "Camel brown premium leather Kheri chappal.",
    price: 5700,
    sale: true,
    salePercent: 10,
    discount: 570,
    salePrice: 5130,
    featured: true,
    topSelling: false,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Arslan Khan", review: "Bohat hi comfortable hai." },
      { user: "Noman Afridi", review: "Perfect traditional look." }
    ]
  },
  {
    title: "Rust Brown Kheri Chappal",
    description: "Rust brown handmade Peshawari chappal.",
    price: 5300,
    sale: false,
    salePercent: 0,
    discount: 0,
    salePrice: 5300,
    featured: false,
    topSelling: true,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Adeel Raza", review: "Strong grip aur comfortable walk." },
      { user: "Waqas Ahmed", review: "Leather quality bohat achi hai." }
    ]
  },
  {
    title: "Chocolate Brown Kheri Chappal",
    description: "Chocolate brown premium leather Kheri chappal.",
    price: 5900,
    sale: true,
    salePercent: 12,
    discount: 708,
    salePrice: 5192,
    featured: true,
    topSelling: true,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Rizwan Malik", review: "Wedding ke liye perfect hai." },
      { user: "Shahzaib Khan", review: "Premium feel aati hai." }
    ]
  },
  {
    title: "Matte Black Kheri Chappal",
    description: "Matte black Kheri-style Peshawari chappal.",
    price: 6100,
    sale: false,
    salePercent: 0,
    discount: 0,
    salePrice: 6100,
    featured: false,
    topSelling: false,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Hamza Tariq", review: "Office wear ke liye best." },
      { user: "Danish Iqbal", review: "Simple aur classy." }
    ]
  },
  {
    title: "Golden Brown Kheri Chappal",
    description: "Golden brown traditional Peshawari chappal.",
    price: 5600,
    sale: true,
    salePercent: 8,
    discount: 448,
    salePrice: 5152,
    featured: true,
    topSelling: false,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Mubashir Ali", review: "Color bohat unique hai." },
      { user: "Sohail Khan", review: "Comfort next level." }
    ]
  },
  {
    title: "Walnut Brown Kheri Chappal",
    description: "Walnut brown leather Peshawari Kheri chappal.",
    price: 5450,
    sale: false,
    salePercent: 0,
    discount: 0,
    salePrice: 5450,
    featured: false,
    topSelling: true,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Salman Butt", review: "Rozana use ke liye perfect." },
      { user: "Junaid Akram", review: "Bohat strong sole hai." }
    ]
  },
  {
    title: "Traditional Brown Kheri Chappal",
    description: "Classic traditional brown Peshawari chappal.",
    price: 5000,
    sale: true,
    salePercent: 10,
    discount: 500,
    salePrice: 4500,
    featured: false,
    topSelling: false,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Tariq Mehmood", review: "Price ke hisaab se best." },
      { user: "Shahid Hussain", review: "Comfortable aur stylish." }
    ]
  },
  {
    title: "Premium Handcrafted Kheri Chappal",
    description: "Premium handcrafted leather Kheri Peshawari chappal.",
    price: 6500,
    sale: false,
    salePercent: 0,
    discount: 0,
    salePrice: 6500,
    featured: true,
    topSelling: true,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Owais Raza", review: "Luxury feel aur perfect finish." },
      { user: "Asad Ullah", review: "Worth every rupee." }
    ]
  },
  {
    title: "Daily Wear Kheri Chappal",
    description: "Comfortable daily wear Peshawari Kheri chappal.",
    price: 4700,
    sale: true,
    salePercent: 5,
    discount: 235,
    salePrice: 4465,
    featured: false,
    topSelling: true,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Naveed Ahmad", review: "Rozana use ke liye best." },
      { user: "Kamran Sheikh", review: "Bohat halka aur comfortable." }
    ]
  },
  {
    title: "Elegant Kheri Peshawari Chappal",
    description: "Elegant design with traditional Peshawari touch.",
    price: 5850,
    sale: false,
    salePercent: 0,
    discount: 0,
    salePrice: 5850,
    featured: true,
    topSelling: false,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Furqan Ali", review: "Design bohat pyara hai." },
      { user: "Umar Farooq", review: "Wedding wear ke liye perfect." }
    ]
  },
  {
    title: "Special Kheri Peshawari Chappal",
    description: "A look that attracts everyone.",
    price: 10000,
    sale: true,
    salePercent: 50,
    discount: 5000,
    salePrice: 5000,
    featured: true,
    topSelling: false,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Muneeb", review: "Nice..." },
      { user: "Saad", review: "Great..." }
    ]
  },
  {
    title: "Classic Pashtun Kheri Chappal",
    description: "Pashtun-style traditional Kheri Peshawari chappal.",
    price: 6200,
    sale: true,
    salePercent: 12,
    discount: 744,
    salePrice: 5456,
    featured: false,
    topSelling: true,
    images: ["../src/assets/images/chappal1.webp"],
    reviews: [
      { user: "Sami Ullah", review: "Asli Peshawari feel aati hai." },
      { user: "Rahim Khan", review: "Bohat comfortable aur strong." }
    ]
  }
];

export default data;
