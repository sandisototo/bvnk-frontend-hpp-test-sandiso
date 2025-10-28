import { paymentApi } from "./api";
import { PaymentSummary } from "@/types/payment";

export const refreshPaymentToken = async (
  oldUuid: string
): Promise<{ newUuid: string; payment: PaymentSummary }> => {
  try {
    console.log("Refreshing payment token...");

    // Get updated payment summary
    const updatedPayment = await paymentApi.getPaymentSummary(oldUuid);

    // Return both the UUID and the full payment data
    // The API might return the same UUID or a new one
    return {
      newUuid: updatedPayment.uuid,
      payment: updatedPayment,
    };
  } catch (error) {
    console.error("Failed to refresh payment token:", error);
    throw error;
  }
};

export const updateUrlToken = (newUuid: string) => {
  if (typeof window !== "undefined") {
    const newUrl = window.location.pathname.replace(
      /\/payin\/[^/]+/,
      `/payin/${newUuid}`
    );
    window.history.replaceState({}, "", newUrl);
    return newUrl;
  }
  return null;
};
