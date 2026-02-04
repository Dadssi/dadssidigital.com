import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { sendPageview } from "@/analytics/ga";

export const Analytics = () => {
  const location = useLocation();

  useEffect(() => {
    sendPageview(location.pathname + location.search, document.title);
  }, [location]);

  return null;
};
