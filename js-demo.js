const products = [
    {
        name: "iPhone 12",
        price: 999,
        color: "black"
    },
    {
        name: "iPhone 12 Pro",
        price: 1099,
        color: "silver"
    }
];

async function getProducts() {

  const data = await new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 2000);
  });

  const productname = data.map(product => product.name);
  console.log(productname);

  const price = data.filter(product => product.price>1000).map(product => product.price);
  console.log(price);
}
getProducts();

