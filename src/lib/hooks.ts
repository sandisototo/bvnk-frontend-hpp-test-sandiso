import { useState, useEffect, useCallback } from "react";
import { PaymentSummary } from "@/types/payment";
import { paymentApi } from "@/utils/api";

export const usePaymentSummary = (uuid: string) => {
  const [payment, setPayment] = useState<PaymentSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPayment = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await paymentApi.getPaymentSummary(uuid);
      setPayment(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }, [uuid]);

  useEffect(() => {
    fetchPayment();
  }, [fetchPayment]);

  const refetch = useCallback(() => {
    return fetchPayment();
  }, [fetchPayment]);

  const updatePayment = useCallback((newPayment: PaymentSummary) => {
    setPayment(newPayment);
  }, []);

  return { payment, loading, error, refetch, updatePayment };
};

export const useCountdown = (targetDate: number | null) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      if (!targetDate) {
        setTimeLeft(0);
        return;
      }
      const now = Date.now();
      const difference = targetDate - now;
      setTimeLeft(Math.max(0, difference));
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
};
