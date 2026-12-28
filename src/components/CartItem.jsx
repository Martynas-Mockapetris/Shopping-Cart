import CartButtons from './CartButtons';

const CartItem = ({ item, fromCart }) => {
  const { id, name, imageUrl, price } = item;

  return (
    <div key={id} className={`group relative flex w-96 flex-col overflow-hidden rounded-md border border-zinc-200 bg-white ${fromCart ? 'min-h-64 p-3 max-w-full' : 'h-96 p-4'}`}>
      <div className={`flex w-full shrink-0 items-center justify-center ${fromCart ? 'h-30' : 'h-64'}`}>
        <img src={imageUrl} alt={name} className={`h-full w-full object-contain transition-all duration-300 ${fromCart ? 'mt-30' : 'mt-14 group-hover:-translate-y-2'} `} />
      </div>

      <div className={fromCart ? 'mt-18' : 'mt-12'}>
        <h1 className={`text-zinc-700 ${fromCart && 'text-sm'}`}>{name}</h1>
        <span className={`text-pink-400 ${fromCart && 'text-sm'}`}>€{price}</span>
      </div>

      <div className="mt-auto">
        <CartButtons item={item} fromCart={fromCart} />
      </div>
    </div>
  );
};

export default CartItem;
