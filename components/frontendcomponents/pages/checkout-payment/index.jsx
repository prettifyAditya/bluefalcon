import CheckoutHeader from "../../organisms/CheckoutHeader";
import PaymentDetails from "./PaymentDetails";
import "../../../../uploads/sass/checkout/checkout.css";

export default function CheckoutPaymentPage() {
  return (
    <main>
      <CheckoutHeader />
      <PaymentDetails />
    </main>
  );
}
