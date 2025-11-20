

console.log(" hello world")




// const p1=fetch("https://api.github.com/users");

//fullfilled,reject
// const p2=p1.then((res)=>{
//  return res.json()
// })
// p2.then((res)=>{
//     console.log(res)
// })
// console.log(p1)


//PROMISES CHAINING
// fetch("https://api.github.com/user")
// .then((res)=>{
//     return res.json()
// })
// .then((data)=>{
//     console.log(data)
// })
// .catch((error)=>{
//     console.log(error)
// })
// .finally


// how do create promises

const p1=new Promise((resolve, reject) => {
    // resolve("hello")
     reject("hello")
})
p1.then((res)=>{
    console.log(res)
}).catch((error)=>{
    console.log(error)
})


//conversion of jsbject to json

// const user={
//     name:"siddu",
//     age:30,
//     address:'bidar',
//     c:undefined
// }

// const jsonformat=JSON.stringify(user)
// console.log(jsonformat)


// const jsonformat=`{
//     "name":"siddu",
//     "age":30,
//     "address":"bidar"
// }`
// //convering json to javascriptobject
// const jsbject=JSON.parse(jsonformat)
// console.log(jsbject)



console.log("hello world from end")