import Image from "next/image";
import Button from "../atoms/Button";

export default function CheckoutTotalList({
  classname = "",
  items,
  totalAmount,
  buttonText = "Continue",
  onPlaceOrder,
}) {
  const displayTotal =
    totalAmount ??
    items?.find((item) => item.label === "Total Amount")?.amount ??
    items?.find((item) => item.label === "Total MRP")?.amount ??
    "₹0.00";

  return (
    <div className={`checkout-list-wrap ${classname}`}>
      <ul className="checkout-list">
        {items?.map((item, index) => (
          <li key={index} className={item.classname}>
            <p>{item.label}</p>
            <span>{item.amount}</span>
          </li>
        ))}
      </ul>
      <div className="total_amount">
        <p>Total Amount</p>
        <p>{displayTotal}</p>
      </div>
      <Button
        classname="solid-primary"
        buttonText={buttonText}
        onClick={onPlaceOrder}
      />
      <ul className="warranty_info">
        <li>
          <div className="icon">
            <Image
              src="/icon/warranty.svg"
              width={22}
              height={22}
              alt="warranty-img"
            />
          </div>
          <p>Warranty Information</p>
        </li>
        <li>
          <div className="icon">
            <Image src="/icon/box.svg" width={22} height={22} alt="box-img" />
          </div>
          <p>Return Policy</p>
        </li>
      </ul>
    </div>
  );
}
