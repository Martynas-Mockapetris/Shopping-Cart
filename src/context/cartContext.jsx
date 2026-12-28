import { allProducts } from '../assets/data';
import { createContext, useState, useContext } from 'react';
import { getItemFromStorage, getParsedItemFromStorage, setItemInStorage } from '../utilities/localStorageFns';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [allItems, setAllItems] = useState([]);

  const setItems = () => {
    setAllItems(allProducts);
  };

  const addToCart = (item) => {
    setAllItems((prevItems) => {
      return prevItems.map((prevItem) => {
        if (prevItem.inCart) {
          return prevItem;
        }
         return prevItem.id === item.id ? { ...prevItem, inCart: true } : prevItem;
    });
  });
  }

  const removeFromCart = (item) => {
    setAllItems((prevItems) => {
      return prevItems.map((prevItem) => {
        return prevItem.id === item.id ? { ...prevItem, inCart: false, quantity: 1 } : prevItem;
      });
    });
  };

  const updateQuantity = (cartItem, quantity) => {
    setAllItems((prevItems) => {
      return prevItems.map((item) => {
        return item.id === cartItem.id ? { ...item, quantity: item.quantity + quantity } : item;
      });
    });
  };

  const setLocalStorage = () => {
    if(allItems.length > 0) {
      const itemsInCart = allItems.filter((item) => item.inCart)
      setItemInStorage('cartItems', itemsInCart);
    }
  }

  const setCartItemsFromStorage = () => {
    if (getItemFromStorage('cartItems') !== null) {
      const storageItems = getParsedItemFromStorage('cartItems');
      setAllItems((prevItems) => {
        return prevItems.map((item) => {
          const matchedItem = storageItems.find((storageItem) => storageItem.id === item.id);
          return matchedItem ? matchedItem : item;
        });
      });
    }
  };

  return <CartContext.Provider value={{ allItems, setItems, addToCart, removeFromCart, updateQuantity, setLocalStorage, setCartItemsFromStorage }}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  return useContext(CartContext);
};
