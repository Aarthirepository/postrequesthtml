const onSubmitEvent = (e)=>{
  e.preventDefault()
  console.log("Submit function called")

  const product = e.target.product.value

  const obj = {
    "productName": product
  }

  axios.post("/api/products" , obj) .then((result)=>{
    console.log( result.data)
  })
}