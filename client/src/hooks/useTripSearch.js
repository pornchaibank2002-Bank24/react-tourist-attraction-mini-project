import { useEffect, useState } from "react";
import { fetchTripsByKeyword } from "../services/tripService";

const SEARCH_DELAY_MS = 300;

export function useTripSearch(keyword) {
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isCancelled = false;

    const timerId = setTimeout(async () => {
      try {
        setIsLoading(true);
        const nextTrips = await fetchTripsByKeyword(keyword.trim());

        if (!isCancelled) {
          setTrips(nextTrips);
          setErrorMessage("");
        }
      } catch {
        if (!isCancelled) {
          setErrorMessage("โหลดข้อมูลไม่สำเร็จ ลองใหม่อีกครั้ง");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }, SEARCH_DELAY_MS);

    return () => {
      isCancelled = true;
      clearTimeout(timerId);
    };
  }, [keyword]);

  return { trips, isLoading, errorMessage };
}
