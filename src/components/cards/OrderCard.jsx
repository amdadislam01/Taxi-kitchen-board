import { UtensilsCrossed } from "lucide-react";

const OrderCard = ({ order, handleOrder }) => {
  // Static data (mock order)
  //   console.log(order);

  return (
    <div
      className="p-5 rounded-xl shadow-xl relative space-y-3"
    >
      {/* Order Number */}
      <p className="text-xs bg-amber-400 p-2 inline-block rounded-xl">
        #{order.order_no}
      </p>

      {/* Order Title */}
      <h2 className="text-xl flex items-center gap-2">
        <UtensilsCrossed />
        {order.quantity} {order.order_title}
      </h2>

      {/* Special Instruction */}
      <div className="mt-3 text-xs">
        <h4 className="text-amber-400 font-bold text-sm">Instruction</h4>
        <p>{order.special_instruction}</p>
      </div>

      {/* Table Number Badge */}
      <div className="absolute right-2 top-2 w-10 h-10 flex justify-center items-center bg-amber-400 rounded-full opacity-80 text-white">
        {order.table_no}
      </div>
      <div className="flex justify-end">
        <button
        onClick={() => handleOrder(order)}
        className="bg-amber-400 py-2 px-4 rounded-xl font-bold cursor-pointer 
              text-slate-700 shadow-md transition-all duration-300
             hover:bg-amber-500 hover:shadow-lg hover:scale-105 active:scale-95"
      >
        Order Now
      </button>
      </div>
    </div>
  );
};

export default OrderCard;
