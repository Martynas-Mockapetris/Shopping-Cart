const CartItem = ({ item }) => {
  const { id, name, imageUrl, price } = item;

  return (
    <div className="group relative flex h-96 w-full flex-col gap-y-2 rounded-md border border-zinc-200 bg-white p-6">
      <img src={imageUrl} alt={name} width={300} height={300} className="h-64 object-contain transition-all duration-300 group-hover:-translate-y-2" />

      <div className="absolute bottom-5 left-5">
        <h1 className="text-sm text-zinc-700">{name}</h1>
        <span className="text-sm text-pink-400">${price}</span>
      </div>
    </div>
  );
};

export default CartItem;
