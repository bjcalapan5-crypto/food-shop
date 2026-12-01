// ============================================================
//  EDIT THIS FILE: your shop settings and product list
// ============================================================

const SHOP = {
  name: "Krumb & Co.",              // your brand name
  tagline: "Fresh, local and made with love",
  gcashNumber: "09XX XXX XXXX",      // your GCash number
  gcashName: "Account Name",         // name on the GCash account
  deliveryFee: 50,                   // set to 0 for free delivery
  messengerLink: "https://m.me/yourpage",   // your Facebook Messenger link
  contactPhone: "09XX XXX XXXX",
  // Paste the Google Apps Script Web App URL here (see apps-script.gs)
  orderUrl: "PASTE_WEB_APP_URL_HERE"
};

// One line per product. "image" must match a file inside the images folder.
const products = [
  { id: 1, name: "Cookies n Cream Scoopable Cookie",   price: 70, image: "images/one.jpg",   desc: "Dive into warm, gooey cookie dough packed with crunchy chocolate cookie chunks and melty white chocolate chips that deliver pure bliss in every spoonful." },
  { id: 2, name: "Lasagna roll", price: 60, image: "images/two.jpg", desc: "Enjoy tender pasta rolled around a rich, savory beef and herb filling, smothered in tangy marinara and bubbling melted cheese for the ultimate comfort meal." },
  { id: 3, name: "InJoy Red Iced Tea (per cup)",  price: 16,  image: "images/three.jpg",  desc: "Quench your thirst with a crisp, ice-cold burst of sweet and fruity red tea that pairs perfectly with every bite of your favorite meal." }
];
