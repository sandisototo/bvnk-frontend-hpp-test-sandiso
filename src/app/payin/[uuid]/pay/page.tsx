"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { usePaymentSummary } from "@/lib/hooks";
import CountdownTimer from "@/components/CountdownTimer";
import CopyToClipboard from "@/components/CopyToClipboard";
import LoadingOverlay from "@/components/LoadingOverlay";
import { QRCodeCanvas } from "qrcode.react";

export default function PayQuotePage() {
  const params = useParams();
  const router = useRouter();
  const uuid = params.uuid as string;

  const { payment, loading, error } = usePaymentSummary(uuid);
  const [isRefreshing] = useState(false);

  useEffect(() => {
    if (payment) {
      console.log(
        "Payment status:",
        payment.status,
        "Quote status:",
        payment.quoteStatus
      );

      // Check both status and expiry date
      const now = Date.now();
      const isExpired =
        payment.status === "EXPIRED" ||
        (payment.expiryDate && now > payment.expiryDate);

      if (isExpired) {
        console.log("Payment expired, redirecting to expired page");
        router.push(`/payin/${uuid}/expired`);
        return;
      }

      // Also check if quote is no longer accepted
      if (payment.quoteStatus !== "ACCEPTED") {
        console.log("Quote not accepted, redirecting to accept page");
        router.push(`/payin/${uuid}`);
        return;
      }
    }
  }, [payment, uuid, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (error || !payment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-red-600">
          Error: {error || "Payment not found"}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Pay with {payment.paidCurrency.currency}
          </h1>

          <div className="space-y-6">
            <div className="text-center">
              <p className="text-gray-600 mb-2">
                To complete this payment send the payment due to the address
                provided below.
              </p>
            </div>

            <CopyToClipboard
              text={payment.paidCurrency.amount.toString()}
              label="Amount due:"
            />

            {payment.address && (
              <CopyToClipboard
                text={payment.address.address}
                label={`${payment.paidCurrency.currency} address:`}
              />
            )}

            {payment.address?.uri && (
              <div className="flex justify-center">
                <QRCodeCanvas value={payment.address.uri} size={200} />
              </div>
            )}

            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2">
                Time left to pay:
              </div>
              <CountdownTimer
                targetDate={payment.expiryDate}
                onExpire={() => {
                  console.log("Payment expired");
                  router.push(`/payin/${uuid}/expired`);
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <LoadingOverlay isLoading={isRefreshing} message="Processing..." />
    </div>
  );
}
