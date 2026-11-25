import CheckoutHeader from "../../organisms/CheckoutHeader";
import AddressDetails from "./AddressDetails";
import AddressPop from "./AddressPop";
import "../../../../uploads/sass/checkout/checkout.css";

export default function CheckoutAddressPage() {
  return (
    <main>
      <CheckoutHeader />
      <AddressDetails />
      <AddressPop />
    </main>
  );
}
