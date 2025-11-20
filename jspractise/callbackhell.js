

const orderdetail={
    orderID:123321,
    fooditem:["pizza","biriyani","coke"],
    cost:620,
    customer_name:"Siddu",
    customer_location:"Bidar",
    Hotel_location:"Gumpa"
}


const placeorder=(orderdetail,cb)=>{
    console.log(`${orderdetail.cost} payment is in progress`)
    setTimeout(()=>{
        console.log("payment received order placed")
        orderdetail.status=true
       cb(orderdetail)
    },3000)
   
}


const prepareorder=(orderdetail,cb)=>{
    console.log(`order is being prepared for ${orderdetail.fooditem}`)
    setTimeout(() => {
        console.log("order is prpared now prepared")
        orderdetail.token=123
        cb(orderdetail)
    }, 3000);
}


const pickuporder=(orderdetail,cb)=>{
    console.log(`delivery boy is on way to pickup order from ${orderdetail.Hotel_location}`)

    setTimeout(()=>{
        console.log("i have picked up the order")
        orderdetail.recieved=true
        cb(orderdetail)
    },3000)
}


 const deliver=(orderdetail)=>{
    console.log(`iam n the way to deliver order to ${orderdetail.customer_location}`)
     setTimeout(() => {
        console.log("order deliverd")
        orderdetail.delivery=true
        console.log(orderdetail)
     }, 3000); 
}   

//placeorder(prepareorder(pickuporder))// crashes
placeorder(orderdetail,(orderdetail)=>{
    prepareorder(orderdetail,()=>{
        pickuporder(orderdetail,()=>{               /// this is called callback hell
            deliver(orderdetail)
        })
    })
})

// placeorder(orderdetail,()=>{
//     prepareorder()
// })

// const callbaclk=()=>{
//     prepareorder()
// }