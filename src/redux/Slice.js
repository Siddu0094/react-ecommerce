import { createSlice } from "@reduxjs/toolkit";


const addtocart=createSlice({
    name:"cart",
    initialState:{
        value:[]
    },
    reducers:{
        additem:(state,action)=>{
            const exist=state.value.find((item)=>{
                return item.id=== action.payload.id
            })
            if(exist){
                exist.quantity=exist.quantity+1
            }
            else{
             state.value.push({...action.payload,quantity:1})
             }
        },
        removeitem:(state,action)=>{
           state.value=state.value.filter((product)=>{
            return product.id !==action.payload.id
           })
        },
        clearcart:(state)=>{
            state.value=[]
        },
        increaseQt:(state,action)=>{
            const item=state.value.find((item)=> item.id ===action.payload.id)
            item.quantity=item.quantity+1
        },
        decreaseQt:(state,action)=>{
            const item=state.value.find((item)=> item.id ===action.payload.id)
            if(item.quantity>1){
                item.quantity-=1
            }
        }

    }
})

export const {additem,removeitem,clearcart,increaseQt,decreaseQt}=addtocart.actions

export default addtocart.reducer