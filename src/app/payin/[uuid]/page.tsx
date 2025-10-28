"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { usePaymentSummary } from "@/lib/hooks";
import { paymentApi } from "@/utils/api";
import CurrencySelector from "@/components/CurrencySelector";
import CountdownTimer from "@/components/CountdownTimer";
import LoadingOverlay from "@/components/LoadingOverlay";
import { refreshPaymentToken, updateUrlToken } from "@/utils/tokenRefresh";

export default function AcceptQuotePage() {
  const params = useParams();
  const router = useRouter();
  const uuid = params.uuid as string;

  const { payment, loading, error, refetch } = usePaymentSummary(uuid);
  const [selectedCurrency, setSelectedCurrency] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isAccepting, setIsAccepting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const isAnyLoading = isUpdating || isAccepting || isRefreshing;

  // Handle redirects based on payment status
  useEffect(() => {
    if (payment?.paidCurrency?.currency) {
      setSelectedCurrency(payment.paidCurrency.currency);
    }
  }, [payment]);

  // Refresh quote every 30 seconds when currency is selected
  useEffect(() => {
    if (!selectedCurrency || !payment?.acceptanceExpiryDate) return;

    const refreshQuote = async () => {
      try {
        await paymentApi.updatePaymentSummary(uuid, selectedCurrency);
      } catch (error) {
        console.error("Failed to refresh quote:", error);
      }
    };

    const interval = setInterval(refreshQuote, 30000);
    return () => clearInterval(interval);
  }, [selectedCurrency, uuid, payment?.acceptanceExpiryDate]);

  useEffect(() => {
    if (payment) {
      console.log(
        "Accept Page - Payment status:",
        payment.status,
        "Quote status:",
        payment.quoteStatus
      );

      // Enhanced expiration check
      const now = Date.now();
      const isExpired =
        payment.status === "EXPIRED" ||
        (payment.expiryDate && now > payment.expiryDate) ||
        (payment.acceptanceExpiryDate && now > payment.acceptanceExpiryDate);

      if (isExpired) {
        console.log("Payment expired in accept page, redirecting");
        router.push(`/payin/${uuid}/expired`);
        return;
      }

      // If quote is already accepted, redirect to pay page
      if (payment.quoteStatus === "ACCEPTED") {
        router.push(`/payin/${uuid}/pay`);
        return;
      }
    }
  }, [payment, uuid, router]);

  const handleCurrencyChange = async (currency: string) => {
    setSelectedCurrency(currency);
    setIsUpdating(true);

    try {
      await paymentApi.updatePaymentSummary(uuid, currency);
      await refetch();
    } catch (error) {
      console.error("Failed to update payment summary:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleAcceptQuote = async () => {
    setIsAccepting(true);

    try {
      await paymentApi.acceptPaymentSummary(uuid);
      router.push(`/payin/${uuid}/pay`);
    } catch (error) {
      console.error("Failed to accept quote:", error);
    } finally {
      setIsAccepting(false);
    }
  };

  const handleTokenRefresh = async () => {
    if (isRefreshing) return;

    setIsRefreshing(true);
    try {
      const { newUuid } = await refreshPaymentToken(uuid);

      if (newUuid !== uuid) {
        updateUrlToken(newUuid);
        window.location.reload();
      } else {
        await refetch();
      }
    } catch (error) {
      console.error("Failed to refresh token:", error);
      router.push(`/payin/${uuid}/expired`);
    } finally {
      setIsRefreshing(false);
    }
  };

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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {payment.merchantDisplayName}
          </h1>

          <div className="text-3xl font-bold text-gray-900 mb-4">
            {payment.displayCurrency.amount} {payment.displayCurrency.currency}
          </div>

          <div className="text-gray-600 mb-6">
            For reference number: {payment.reference}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pay with:
              </label>
              <CurrencySelector
                selectedCurrency={selectedCurrency}
                onCurrencyChange={handleCurrencyChange}
              />
            </div>

            {selectedCurrency && payment.paidCurrency.currency && (
              <div className="space-y-3 p-4 rounded-md">
                <div className="flex justify-between">
                  <span className="text-gray-700">Amount due:</span>
                  <span className="font-semibold">
                    {payment.paidCurrency.amount}{" "}
                    {payment.paidCurrency.currency}
                  </span>
                </div>

                {payment.acceptanceExpiryDate && (
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">
                      Quoted price expires in:
                    </span>
                    <CountdownTimer
                      targetDate={payment.expiryDate}
                      onExpire={handleTokenRefresh}
                    />
                  </div>
                )}

                <button
                  onClick={handleAcceptQuote}
                  disabled={isAnyLoading}
                  className="w-full bg-blue-500 text-white py-3 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
                >
                  Confirm
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <LoadingOverlay
        isLoading={isAnyLoading}
        message={
          isUpdating
            ? "Updating quote..."
            : isAccepting
            ? "Confirming payment..."
            : isRefreshing
            ? "Refreshing..."
            : "Loading..."
        }
      />
    </div>
  );
}
