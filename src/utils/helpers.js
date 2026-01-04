import { toast } from "react-toastify";
import { validationType } from "./constants";

const Swal = require("sweetalert2");


const showSwal = (title, icon, confirmButtonText) => {
  Swal.fire({
    title,
    icon,
    confirmButtonText,
  });
};
const validators = (value, validations) => {
  let validationResult = [];

  for (const valid of validations) {
    if (valid === validationType.REQUIRED_VALUE) {
      !value.trim() && validationResult.push(false);
    }
    if (valid === validationType.PHONE_NUMBER) {
      !validatePhone(value) && validationResult.push(false);
    }
    if (valid === validationType.PASSWORD) {
      !validatePassword(value) && validationResult.push(false);
    }
    if (valid === validationType.EMAIL) {
      !validateEmail(value) && validationResult.push(false);
    }
  }
  if (validationResult.length) {
    return false;
  } else {
    return true;
  }
};
const validatePassword = (password) => {
  const pattern =
    /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/g;
  return pattern.test(password);
};
const validateEmail = (email) => {
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/g;
  return pattern.test(email);
};
const validatePhone = (phone) => {
  const pattern = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/g;
  return pattern.test(phone);
};

export function toPersianDigits(num) {
  return (num).toLocaleString("fa-IR")
}

const addToCart = async (product, count) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length) {
      const isInProduct = cart.some((item) => item._id === product._id);
      if (isInProduct) {
        cart.forEach((item) => {
          if (item._id === product._id) {
            item.count = item.count + count;
          }
        });
        localStorage.setItem("cart", JSON.stringify(cart));
        toast.success(`محصول به سبد خرید اضافه شد`);
      } else {
        const cartItem = {
          _id: product._id,
          name: product.name,
          price: product.price,
          details:product.details,
          count,
        };
        cart.push(cartItem);
        localStorage.setItem("cart", JSON.stringify(cart));
        toast.success("محصول به سبد خرید اضافه شد", "success", "فهمیدم");
      }
    } else {
      const newProduct = {
        _id: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        details:product.details,
        count,
      };
      cart.push(newProduct);
      localStorage.setItem("cart", JSON.stringify(cart));
      toast.success("محصول به سبد خرید اضافه شد");
    }
  };


export { showSwal, validatePassword, validateEmail, validatePhone, toPersianDigits, validators, addToCart };
