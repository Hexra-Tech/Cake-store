import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import axios from "axios";
import { MapPin, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { useCart } from "@/hooks/useCart";
import { LandingNavbar } from "@/landing/components/navbar";
import type { CartItem } from "@/contexts/CartContext";
import {
  CustomerForm,
  type CustomerData,
} from "@/components/checkout/CustomerForm";
import { CartSummary } from "@/components/checkout/CartSummary";
import {
  DeliveryOptions,
  type DeliveryMethod,
} from "@/components/checkout/DeliveryOptions";
import {
  LocationPicker,
  type SelectedLocation,
} from "@/components/checkout/LocationPicker";

const API_URL = import.meta.env.VITE_API_URL as string;

export const CheckoutPage: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod | null>(null);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [currentStepMessage, setCurrentStepMessage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const isCartEmpty = cart.length === 0;
  const handleLocationChange = (location: SelectedLocation | null) => {
    setSelectedLocation(location);
    if (location) setMessage(null);
    setCustomerData((current) =>
      current ? { ...current, address: location?.address ?? "" } : current,
    );
  };

  const handleContinueToReview = () => {
    setMessage(null);
    if (isCartEmpty) {
      setMessage("Your cart is empty.");
      return;
    }
    if (!customerData) {
      setMessage("Please complete your name, email, and phone number.");
      return;
    }
    if (!selectedLocation) {
      setMessage("Please choose your location on the map.");
      return;
    }
    if (!deliveryMethod) {
      setMessage("Please choose delivery or pickup.");
      return;
    }
    if (deliveryMethod === "Delivery" && (!deliveryDate || !deliveryTime)) {
      setMessage("Please select a delivery date and time.");
      return;
    }
    if (deliveryMethod === "Pickup" && (!pickupDate || !pickupTime)) {
      setMessage("Please select a pickup date and time.");
      return;
    }

    setIsReviewing(true);
  };

  const handlePlaceOrder = async () => {
    if (!customerData || !deliveryMethod || isCartEmpty) {
      setMessage("Please complete your customer details and choose a delivery method.");
      return;
    }
    if (!selectedLocation) {
      setMessage("Please choose your location on the map.");
      return;
    }
    if (deliveryMethod === "Delivery" && (!deliveryDate || !deliveryTime)) {
      setMessage("Please select a delivery date and time.");
      return;
    }
    if (deliveryMethod === "Pickup" && (!pickupDate || !pickupTime)) {
      setMessage("Please select a pickup date and time.");
      return;
    }

    setIsProcessing(true);
    setMessage(null);
    setProgress(0);

    try {
      setCurrentStepMessage("Validating your order details...");
      await new Promise((resolve) => setTimeout(resolve, 500));
      setProgress(25);

      const mappedItems = cart.map((item: CartItem) => {
        if (item.type === "product") {
          return {
            productId: item.product._id,
            name: item.product.name,
            qty: item.quantity,
            price: item.product.price,
            isCustom: false,
          };
        }
        return {
          name: `${item.customCake.flavor} Cake`,
          qty: item.quantity,
          price: item.customCake.totalPrice,
          isCustom: true,
          customDetails: {
            ...item.customCake,
            estimatedPrice: item.customCake.totalPrice,
          },
        };
      });

      const totalPrice =
        cart.reduce((acc, item) => {
          if (item.type === "product")
            return acc + item.product.price * item.quantity;
          return acc + item.customCake.totalPrice * item.quantity;
        }, 0) || cartTotal;

      const orderPayload =
        deliveryMethod === "Delivery"
          ? {
              customerName: customerData.name,
              email: customerData.email,
              phone: customerData.phone,
              address: selectedLocation?.address ?? customerData.address,
              deliveryMethod,
              deliveryDate,
              deliveryTime,
              items: mappedItems,
              totalPrice,
            }
          : {
              customerName: customerData.name,
              email: customerData.email,
              phone: customerData.phone,
              address: customerData.address,
              deliveryMethod,
              pickupDate,
              pickupTime,
              items: mappedItems,
              totalPrice,
            };

      const orderResponse = await axios.post(`${API_URL}/api/orders`, orderPayload);
      const orderId: string | undefined = orderResponse.data?._id;
      if (!orderId) throw new Error("Order creation failed: no ID returned.");

      setCurrentStepMessage("Initiating secure payment...");
      setProgress(75);

      const paymentResponse = await axios.post(`${API_URL}/api/payments/initiate`, {
        email: customerData.email,
        totalPrice,
        orderId,
      });

      const authorizationUrl: string | undefined =
        paymentResponse.data?.payment?.authorization_url;
      if (!authorizationUrl) throw new Error("Payment link not returned from server.");

      setCurrentStepMessage("Finalizing your receipt and redirecting...");
      setProgress(100);
      clearCart();
      setTimeout(() => {
        window.location.href = authorizationUrl;
      }, 300);
    } catch (error: unknown) {
      console.error(error);
      let errorMessage = "Payment initiation failed.";
      if (axios.isAxiosError(error)) {
        errorMessage =
          (error.response?.data as { message?: string })?.message ?? errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }
      toast.error(errorMessage);
      setIsProcessing(false);
      setProgress(0);
      setCurrentStepMessage(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf0f4] font-sans text-[#18181b]">
      <LandingNavbar />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-8 lg:px-12">
        <header className="mb-8 border-b border-[#e61e5b]/15 pb-5 sm:mb-10">
          <span className="font-serif text-base italic text-[#e61e5b]">
            Almost Yours
          </span>
          <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
            <h1 className="font-serif text-3xl font-bold uppercase tracking-tight sm:text-4xl">
              {isReviewing ? "Review your order" : "Checkout"}
            </h1>
            <p className="text-sm text-[#71666a]">
              {isReviewing
                ? "Check your details and items before payment."
                : "A few details, then your cake is on its way."}
            </p>
          </div>
        </header>

        {isReviewing ? (
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => setIsReviewing(false)}
                className="mb-6 text-sm font-semibold text-[#c9164d] hover:underline"
              >
                ← Back to checkout
              </button>

              {message && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {message}
                </div>
              )}

              <section className="border-b border-[#e61e5b]/15 pb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e61e5b]">
                  Customer information
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold">
                  Delivery contact
                </h2>
                <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#71666a]">Full name</dt>
                    <dd className="mt-1 break-words text-sm font-medium">
                      {customerData?.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#71666a]">Phone</dt>
                    <dd className="mt-1 break-words text-sm font-medium">
                      {customerData?.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#71666a]">Email</dt>
                    <dd className="mt-1 break-words text-sm font-medium">
                      {customerData?.email}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#71666a]">Pinned address</dt>
                    <dd className="mt-1 break-words text-sm font-medium">
                      {selectedLocation?.address}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e61e5b]">
                  Fulfilment
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold">
                  {deliveryMethod === "Delivery" ? "Delivery" : "Pickup"}
                </h2>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#71666a]">Date</dt>
                    <dd className="mt-1 text-sm font-medium">
                      {deliveryMethod === "Delivery" ? deliveryDate : pickupDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#71666a]">Time</dt>
                    <dd className="mt-1 text-sm font-medium">
                      {deliveryMethod === "Delivery" ? deliveryTime : pickupTime}
                    </dd>
                  </div>
                </dl>
              </section>
            </div>

            <aside className="border-t border-[#e61e5b]/15 pt-7 lg:sticky lg:top-28 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e61e5b]">
                Order review
              </p>
              <CartSummary cart={cart} cartTotal={cartTotal} />
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="mt-5 w-full max-w-[280px] rounded-full bg-[#e61e5b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c9164d] disabled:cursor-not-allowed disabled:bg-[#d8c8cd] sm:w-auto lg:w-full"
              >
                {isProcessing ? "Processing..." : "Place order & pay securely"}
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#71666a]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Secure checkout · Payment handled safely
              </p>
            </aside>
          </div>
        ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          <div className="min-w-0">
            {message && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {message}
              </div>
            )}

            <section className="border-b border-[#e61e5b]/15 pb-8">
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e61e5b]">
                  01 · Customer information
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold">
                  Who should we deliver to?
                </h2>
                <p className="mt-1 text-sm text-[#71666a]">
                  Add your contact details and pin the delivery spot below.
                </p>
              </div>

              <CustomerForm
                initialValues={customerData ?? undefined}
                onChange={(data) => {
                  setCustomerData(data ? {
                    ...data,
                    address: selectedLocation?.address ?? data.address,
                  } : null);
                  setMessage(null);
                }}
              />

              <div className="mt-7 border-t border-[#eee3e6] pt-5">
                <div className="mb-4 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#e61e5b]" />
                  <h3 className="font-semibold">Choose your location</h3>
                  {selectedLocation && (
                    <span className="ml-auto text-xs font-medium text-emerald-700">
                      Location pinned
                    </span>
                  )}
                </div>
                <LocationPicker
                  value={selectedLocation}
                  onChange={handleLocationChange}
                />
              </div>
            </section>

            <section className="mt-8 border-t border-[#e61e5b]/15 pt-7">
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e61e5b]">
                  02 · Fulfilment
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold">
                  When would you like it?
                </h2>
              </div>
              <DeliveryOptions
                selectedMethod={deliveryMethod}
                onSelect={(method) => {
                  setDeliveryMethod(method);
                  setMessage(null);
                }}
                deliveryDate={deliveryDate}
                deliveryTime={deliveryTime}
                onDateChange={setDeliveryDate}
                onTimeChange={setDeliveryTime}
                pickupDate={pickupDate}
                pickupTime={pickupTime}
                onPickupDateChange={setPickupDate}
                onPickupTimeChange={setPickupTime}
              />
            </section>
          </div>

          <aside className="border-t border-[#e61e5b]/15 pt-7 lg:sticky lg:top-28 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e61e5b]">
                03 · Your order
              </p>
              <CartSummary cart={cart} cartTotal={cartTotal} />

              <button
                type="button"
                onClick={handleContinueToReview}
                className="mt-5 w-full max-w-[280px] rounded-full bg-[#e61e5b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c9164d] disabled:cursor-not-allowed disabled:bg-[#d8c8cd] sm:w-auto lg:w-full"
              >
                Continue to secure payment
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#71666a]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Secure checkout · Payment handled safely
              </p>
            </div>
          </aside>
        </div>
        )}
      </main>

      <AnimatePresence>
        {isProcessing && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-xl">
              <h2 className="mb-4 font-serif text-2xl font-bold text-[#18181b]">
                Placing your order...
              </h2>
              <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <motion.div
                  className="h-full rounded-full bg-[#e61e5b]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>
              <p className="text-sm text-[#71666a]">
                {currentStepMessage || "Preparing to process..."}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
