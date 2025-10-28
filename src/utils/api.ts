import { PaymentSummary } from "@/types/payment";

const API_BASE_URL = "https://api.sandbox.bvnk.com/api/v1";

export const paymentApi = {
  async getPaymentSummary(uuid: string): Promise<PaymentSummary> {
    const response = await fetch(`${API_BASE_URL}/pay/${uuid}/summary`);
    if (!response.ok) {
      throw new Error("Failed to fetch payment summary");
    }
    return response.json();
  },

  async updatePaymentSummary(
    uuid: string,
    currency: string
  ): Promise<PaymentSummary> {
    const response = await fetch(`${API_BASE_URL}/pay/${uuid}/update/summary`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        currency,
        payInMethod: "crypto",
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to update payment summary");
    }
    return response.json();
  },

  async acceptPaymentSummary(uuid: string): Promise<PaymentSummary> {
    const response = await fetch(`${API_BASE_URL}/pay/${uuid}/accept/summary`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        successUrl: "no_url",
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to accept payment summary");
    }
    return response.json();
  },
};
