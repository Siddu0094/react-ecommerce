
document.addEventListener("DOMContentLoaded",function(){
    const app=document.querySelector('.app')
    let products=[];
    let page=1;
    const fetchproducts=async()=>{
        try {
            const res=await fetch("https://dummyjson.com/products?limit=100");
            const data=await res.json()
            if(data && data.products){
                products=data.products;
                console.log(products)
                render();
            }
        } catch (error) {
             console.log("errror fetching products ",error)
        }
    }
    const render=()=>{
        const productsContainer=document.createElement('div')
        productsContainer.classList.add("products")
        if(products.length>0){
            products.slice(page*10-10,page*10).forEach((product)=>{
                const productelement=document.createElement("div")
                productelement.classList.add("products_single")
                productelement.innerHTML=`
                <img src="${product.thumbnail}" alt="${product.title}" />
                <span>${product.title}<span/>
             
                `
          productsContainer.appendChild(productelement)
             })
          const pagination=document.createElement('div')
           pagination.classList.add('pagination')
          if(page>1){
            const pre
          }    
        }
      app.appendChild(productsContainer)
    }

    fetchproducts()


})