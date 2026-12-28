import { useEffect } from 'react';
import { useCart } from './context/cartContext';
import CartItem from './components/CartItem';
import ShoppingCart from './components/ShoppingCart';
import { getItemFromStorage, getParsedItemFromStorage } from './utilities/localStorageFns';

const App = () => {
  const { allItems, setItems, setCartItemsFromStorage } = useCart();

  useEffect(() => {
    setItems();

    if(getParsedItemFromStorage('cartItems')?.length !== 0 && getItemFromStorage('cartItems') !== null) {
      setCartItemsFromStorage();
    }
  }, []);

  // useEffect(() => {
  //   console.log(allItems);
  // }, [allItems]);

  return (
    <div className="grid place-items-center py-20">
      <h1 className="text-5xl italic text-gray-500 mb-16">Hot Picks of the Season</h1>
      <ShoppingCart />
      <div className="grid grid-cols-3 place-items-start gap-10 ">
        {allItems?.map((product) => {  return (
          <CartItem key={product.id} item={product}/>
        )})}
      </div>
    </div>
  );
};

export default App;
