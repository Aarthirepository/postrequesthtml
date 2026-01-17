const {getProductPage} = require('../services/productService')

const getProductPage1 = (req, res) => {
  const filePath = getProductPage()
  res.sendFile(filePath);
};

const postProduct=(req,res)=>{
   const data= req.body
   console.log(data)
   res.send("added product")
}
module.exports = {
  getProductPage1,
  postProduct
};
