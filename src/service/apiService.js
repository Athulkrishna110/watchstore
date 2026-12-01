import axioService from "../api/axiosService";

//view all products api
export const getAllProductApi=async()=>{
    return await axioService("GET","/products",{})
}
//view single product api
export const viewProductApi=async(productid)=>{
    return await axioService("GET",`/products/${productid}`,{})
}
//save wishlist api
export const saveWishlistApi=async(productdetails)=>{
    return await axioService("POST","/wishlist",productdetails)
}
//view all wishlist products api
export const getAllWishlistApi=async()=>{
    return await axioService("GET","/wishlist",{})
}
//delete wishlist product api
export const deleteWishlistApi=async(wishlistid)=>{
    return await axioService("DELETE",`/wishlist/${wishlistid}`,{})
}
//add to cart api
export const addCartApi=async(productdetails)=>{
    return await axioService("POST","/cart",productdetails)
}
//view all cart products api
export const getAllCartApi=async()=>{
    return await axioService("GET","/cart",{})
}
//update cart product api
export const updateCartApi=async(cartid,productdetails)=>{
    return await axioService("PUT",`/cart/${cartid}`,productdetails)
}
//delete cart product api
export const deleteCartApi=async(cartid)=>{
    return await axioService("DELETE",`/cart/${cartid}`,{})
}