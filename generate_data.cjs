const https = require('https');
const fs = require('fs');

const url = 'https://dummyjson.com/products?limit=0';

https.get(url, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const products = JSON.parse(data).products;
    
    // Map dummyjson categories to our desired categories
    const categoryMapping = {
      'womens-jewellery': { id: 'jewellery', name: 'Jewellery' },
      'beauty': { id: 'makeup', name: 'Make Up & Beauty' },
      'skin-care': { id: 'skincare', name: 'Skin Care' },
      'fragrances': { id: 'perfumes', name: 'Perfumes' },
      'womens-dresses': { id: 'clothes', name: 'Clothes' },
      'mens-shirts': { id: 'clothes', name: 'Clothes' },
      'tops': { id: 'clothes', name: 'Clothes' },
      'mens-shoes': { id: 'footwear', name: 'Footwear' },
      'womens-shoes': { id: 'footwear', name: 'Footwear' },
      'kitchen-accessories': { id: 'home-appliances', name: 'Home Appliances' },
      'home-decoration': { id: 'home-appliances', name: 'Home Appliances' },
      'womens-bags': { id: 'bags', name: 'Bags & Purses' },
      'sunglasses': { id: 'sunglasses', name: 'Sunglasses' },
      'mens-watches': { id: 'watches', name: 'Watches' },
      'womens-watches': { id: 'watches', name: 'Watches' }
    };

    const finalCategories = {};
    const finalProducts = [];

    products.forEach(p => {
      const mapped = categoryMapping[p.category];
      if (mapped) {
        if (!finalCategories[mapped.id]) {
          finalCategories[mapped.id] = { id: mapped.id, name: mapped.name, image: p.thumbnail };
        }
        finalProducts.push({
          id: p.id,
          categoryId: mapped.id,
          name: p.title,
          price: p.price,
          rating: p.rating,
          image: p.thumbnail
        });
      }
    });

    const categoriesArray = Object.values(finalCategories);

    const fileContent = `
export const categories = ${JSON.stringify(categoriesArray, null, 2)};

export const products = ${JSON.stringify(finalProducts, null, 2)};
    `;

    fs.writeFileSync('src/data/mockData.js', fileContent);
    console.log('Successfully generated mockData.js with real product data!');
  });
}).on('error', (e) => {
  console.error(e);
});
