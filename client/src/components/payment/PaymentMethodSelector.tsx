import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Phone, Loader2, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type PaymentMethod = "card" | "mpesa";

interface PaymentMethodSelectorProps {
  onSubmit: (method: PaymentMethod, phoneNumber?: string) => void;
  isLoading?: boolean;
  amount: number;
  currency?: string;
  buttonText?: string;
}

export function PaymentMethodSelector({
  onSubmit,
  isLoading = false,
  amount,
  currency = "USD",
  buttonText = "Pay Now"
}: PaymentMethodSelectorProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("card");
  const [mpesaPhone, setMpesaPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const validateKenyanPhone = (phone: string) => {
    const cleaned = phone.replace(/\s+/g, '').replace(/^0/, '254').replace(/^\+/, '');
    const kenyanRegex = /^254[17]\d{8}$/;
    return kenyanRegex.test(cleaned);
  };

  const handleSubmit = () => {
    if (selectedMethod === "mpesa") {
      if (!mpesaPhone) {
        setPhoneError("Please enter your M-Pesa phone number");
        return;
      }
      if (!validateKenyanPhone(mpesaPhone)) {
        setPhoneError("Please enter a valid Kenyan phone number (e.g., 0712345678 or +254712345678)");
        return;
      }
      setPhoneError("");
      onSubmit("mpesa", mpesaPhone);
    } else {
      onSubmit("card");
    }
  };

  const formatAmount = () => {
    if (currency === "KES") {
      return `KES ${amount.toLocaleString()}`;
    }
    return `$${(amount / 100).toFixed(2)}`;
  };

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Payment Method</Label>
        <div className="grid grid-cols-2 gap-3 mt-2">
          <Card
            className={cn(
              "p-4 cursor-pointer transition-all border-2",
              selectedMethod === "card"
                ? "border-[#ff7e29] bg-orange-50 dark:bg-orange-900/20"
                : "border-gray-200 hover:border-gray-300"
            )}
            onClick={() => setSelectedMethod("card")}
            data-testid="payment-method-card"
          >
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                selectedMethod === "card" ? "bg-[#ff7e29]" : "bg-gray-100"
              )}>
                <CreditCard className={cn("w-5 h-5", selectedMethod === "card" ? "text-white" : "text-gray-500")} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm">Card</p>
                <p className="text-[10px] text-gray-500">Visa, Mastercard</p>
              </div>
              {selectedMethod === "card" && (
                <Check className="w-5 h-5 text-[#ff7e29]" />
              )}
            </div>
          </Card>

          <Card
            className={cn(
              "p-4 cursor-pointer transition-all border-2",
              selectedMethod === "mpesa"
                ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                : "border-gray-200 hover:border-gray-300"
            )}
            onClick={() => setSelectedMethod("mpesa")}
            data-testid="payment-method-mpesa"
          >
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                selectedMethod === "mpesa" ? "bg-green-500" : "bg-gray-100"
              )}>
                <Phone className={cn("w-5 h-5", selectedMethod === "mpesa" ? "text-white" : "text-gray-500")} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm">M-Pesa</p>
                <p className="text-[10px] text-gray-500">Mobile Money</p>
              </div>
              {selectedMethod === "mpesa" && (
                <Check className="w-5 h-5 text-green-500" />
              )}
            </div>
          </Card>
        </div>
      </div>

      {selectedMethod === "mpesa" && (
        <div className="space-y-2">
          <Label className="text-xs font-bold text-gray-500">M-Pesa Phone Number</Label>
          <Input
            type="tel"
            placeholder="0712 345 678 or +254712345678"
            value={mpesaPhone}
            onChange={(e) => {
              setMpesaPhone(e.target.value);
              setPhoneError("");
            }}
            className={cn(
              "h-12 rounded-xl",
              phoneError ? "border-red-500" : ""
            )}
            data-testid="input-mpesa-phone"
          />
          {phoneError && (
            <p className="text-xs text-red-500">{phoneError}</p>
          )}
          <p className="text-[10px] text-gray-400">
            You will receive an M-Pesa STK push on this number to complete payment
          </p>
        </div>
      )}

      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
        <div className="flex justify-between items-center text-lg">
          <span className="font-bold">Total</span>
          <span className="font-black text-[#ff7e29]">{formatAmount()}</span>
        </div>
      </div>

      <Button
        className={cn(
          "w-full font-bold h-12 rounded-xl",
          selectedMethod === "mpesa" ? "bg-green-600 hover:bg-green-700" : "bg-[#ff7e29] hover:bg-[#ff7e29]/90"
        )}
        onClick={handleSubmit}
        disabled={isLoading}
        data-testid="button-submit-payment"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin mr-2" />
        ) : selectedMethod === "mpesa" ? (
          <Phone className="w-4 h-4 mr-2" />
        ) : (
          <CreditCard className="w-4 h-4 mr-2" />
        )}
        {isLoading ? "Processing..." : `${buttonText} with ${selectedMethod === "mpesa" ? "M-Pesa" : "Card"}`}
      </Button>
    </div>
  );
}
