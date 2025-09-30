import React from "react";

const ReadyCard = ({ order }) => {
  return (
    <div className="shadow p-5 border rounded-xl border-amber-400 bg-sky-100">
      <h2 className="text-2xl font-bold">{order.order_title}</h2>
      <p>Table No. {order.table_no}</p>
      <p>Water Id: {order.waiterId}</p>
      <p>Cooked At: {order.cookedAt}</p>
    </div>
  );
};

export default ReadyCard;
