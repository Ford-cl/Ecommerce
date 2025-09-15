function searchProduct() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const products = document.querySelectorAll(".productTitle");
  let found = false;

  products.forEach(product => {
    if (product.innerText.toLowerCase().includes(input)) {
      product.parentElement.style.display = "block"; // show match
      found = true;
    } else {
      product.parentElement.style.display = "none"; // hide others
    }
  });

  if (!found) {
    alert("Product not found!");
  }
}

const Wrapper=document.querySelector(".sliderWrapper");
const menuItems = document.querySelectorAll(".menuItem");

const products =[
  {
    id:1,
    title: "AIRFORCE",
    price: 20,
    colors: [
      {
        code:"white",
        img:"./img/Nike_Air_Force_1_is_Waiting_For_You___-removebg-preview.png",
      },
      {
        code:"bLack",
        img: "./img/airforce black.jpg",
      },
    ],
  },
  {
    id: 2,
    title:"JORDAN",
    price:35,
    colors:[
      {
        code:"white",
        img:"./img/download__1_-removebg-preview.png",
      },
      {
        code:"Gold",
        img:"./img/Jordan 4 Metallic Gold.jpg",
      },
    ],
  },
  {
    id :3,
    title:"CONVERSE",
    price:20,
    colors:[
      {
        code:"brown",
        img:"./img/Pinterest_ sydnee_leann ☼.jpg",
      },
      {
        code:"black",
        img:"./img/converse black.jpg",
      },
    ],
  },
  {
    id :4,
    title:"ADDIDAS",
    price:40,
    colors:[
      {
        code:"pink",
        img:"./img/The adidas Group strives to be the global leader….jpg",
      },
      {
        code:"gray",
        img:"./img/addidas gray.jpg",
      },
    ],
  },
  {
    id:5,
    title:"AIRMAX",
    price:45,
    colors:[
      {
        code:"black",
        img:"./img/download (2).jpg",
      },
      {
        code:"white",
        img:"./img/Air_max97_white.jpg",
      },
    ],
  },
];

let choosenProduct = products[0]

const currentProductImg= document.querySelector(".productImg");
const currentProductTitle= document.querySelector(".productTitle");
const currentProductPrice= document.querySelector(".productPrice");
const currentProductColors= document.querySelectorAll(".color");
const currentProductSizes= document.querySelectorAll(".size");

menuItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    // change the current slide
    Wrapper.style.transform = `translateX(${-100 * index}vw)`;

    // change the chosen product
    choosenProduct = products[index];

    // change texts of currentProduct
    currentProductTitle.textContent = choosenProduct.title;
    currentProductPrice.textContent = "$" + choosenProduct.price;
    currentProductImg.src = choosenProduct.colors[0].img;


    //assing new colors
    currentProductColors.forEach((color, index)=>{
      color.style.backgroundColor = choosenProduct.colors[index].code;
    });
  
  });
});

currentProductColors.forEach((color,index)=>{
  color.addEventListener("click",()=>{
    currentProductImg.src= choosenProduct.colors[index].img
  })
})

currentProductSizes.forEach((size,index)=>{
  size.addEventListener("click",()=>{
    currentProductSizes.forEach(size=>{
      size.style.backgroundColor="white";
      size.style.color="black";
    });
    size.style.backgroundColor="black";
    size.style.color="white";
  });
});

const productButton=document.querySelector(".productButton");
const payment=document.querySelector(".payment");
const close=document.querySelector(".close");

productButton.addEventListener("click",()=>{
  payment.style.display="flex"
})

close.addEventListener("click",()=>{
  payment.style.display="none"
})