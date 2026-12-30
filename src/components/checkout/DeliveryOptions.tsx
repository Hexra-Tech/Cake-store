// src/components/checkout/DeliveryOptions.tsx
import React from "react";
import { toast } from "sonner";

export type DeliveryMethod = "Delivery" | "Pickup";

type DeliveryOptionsProps = {
  selectedMethod: DeliveryMethod | null;
  onSelect: (method: DeliveryMethod) => void;
  deliveryDate: string;
  deliveryTime: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  pickupDate: string;
  pickupTime: string;
  onPickupDateChange: (date: string) => void;
  onPickupTimeChange: (time: string) => void;
};

export const DeliveryOptions: React.FC<DeliveryOptionsProps> = ({
  selectedMethod,
  onSelect,
  deliveryDate,
  deliveryTime,
  onDateChange,
  onTimeChange,
  pickupDate,
  pickupTime,
  onPickupDateChange,
  onPickupTimeChange,
}) => {
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value;

    if (selectedMethod === "Pickup") {
      onPickupDateChange(dateValue);
    } else {
      onDateChange(dateValue);
    }

    if (!dateValue) return;
    const selected = new Date(`${dateValue}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.floor(
      (selected.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 0 || diffDays === 1) {
      toast("Extra fee will be charged for express service (same/next day)");
    }
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const timeValue = e.target.value;
    if (timeValue < "08:00" || timeValue > "17:00") {
      toast.error("Time must be between 08:00 and 17:00");
      return;
    }

    if (selectedMethod === "Pickup") {
      onPickupTimeChange(timeValue);
    } else {
      onTimeChange(timeValue);
    }
  };

  return (
    <>
      <div className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <label
            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${
              selectedMethod === "Delivery"
                ? "border-[#e61e5b] bg-white shadow-sm"
                : "border-[#eadde1] bg-white/60 hover:border-[#e61e5b]/50"
            }`}
          >
            <input
              type="radio"
              name="delivery"
              value="Delivery"
              checked={selectedMethod === "Delivery"}
              onChange={(e) => onSelect(e.target.value as DeliveryMethod)}
              className="h-4 w-4 accent-[#e61e5b]"
            />
            <span>
              <span className="block text-sm font-semibold">Delivery</span>
              <span className="mt-0.5 block text-xs text-[#71666a]">To your pinned location</span>
            </span>
          </label>

          <label
            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${
              selectedMethod === "Pickup"
                ? "border-[#e61e5b] bg-white shadow-sm"
                : "border-[#eadde1] bg-white/60 hover:border-[#e61e5b]/50"
            }`}
          >
            <input
              type="radio"
              name="delivery"
              value="Pickup"
              checked={selectedMethod === "Pickup"}
              onChange={(e) => onSelect(e.target.value as DeliveryMethod)}
              className="h-4 w-4 accent-[#e61e5b]"
            />
            <span>
              <span className="block text-sm font-semibold">Pickup</span>
              <span className="mt-0.5 block text-xs text-[#71666a]">Collect from our bakery</span>
            </span>
          </label>
        </div>

        {selectedMethod === "Delivery" && (
          <p className="rounded-xl bg-white/70 px-4 py-3 text-xs leading-relaxed text-[#71666a]">
            Delivery is fulfilled with Yango. Fees may vary by distance and traffic and are paid on arrival.
          </p>
        )}
        <div className="mx-auto grid w-full min-w-0 max-w-[256px] grid-cols-2 gap-4 sm:mx-0 sm:max-w-[360px] sm:gap-3">
          <div className="min-w-0">
            <label className="mb-2 block text-xs font-medium text-[#4a3f3a] sm:text-sm">
              {selectedMethod ? `${selectedMethod} Date` : "Date"}
            </label>
            <input
              type="date"
              value={selectedMethod === "Pickup" ? pickupDate : deliveryDate}
              onChange={handleDateChange}
              min={new Date().toISOString().split("T")[0]}
              className="w-full min-w-0 max-w-full rounded-xl border border-[#eadde1] bg-white px-1 py-2.5 text-[10px] focus:border-[#e61e5b] focus:outline-none focus:ring-2 focus:ring-[#e61e5b]/15 sm:px-3 sm:text-sm"
            />
          </div>

          <div className="min-w-0">
            <label className="mb-2 block text-xs font-medium text-[#4a3f3a] sm:text-sm">
              {selectedMethod ? `${selectedMethod} Time` : "Time"}
            </label>
            <input
              type="time"
              value={selectedMethod === "Pickup" ? pickupTime : deliveryTime}
              onChange={handleTimeChange}
              min="08:00"
              max="17:00"
              required
              className="w-full min-w-0 max-w-full rounded-xl border border-[#eadde1] bg-white px-1 py-2.5 text-[10px] focus:border-[#e61e5b] focus:outline-none focus:ring-2 focus:ring-[#e61e5b]/15 sm:px-3 sm:text-sm"
            />
          </div>
        </div>
      </div>
    </>
  );
};
