const path = require("path");

const getProductPage = () => {
  return path.join(__dirname, "..", "views", "product.html");
};

module.exports = {
  getProductPage,
};