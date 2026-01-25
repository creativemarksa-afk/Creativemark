"use client";

import { useEffect } from "react";

export default function GoogleConversion() {
  useEffect(() => {
    window.gtag_report_conversion = function (url) {
      const callback = function () {
        if (typeof url !== "undefined") {
          window.location = url;
        }
      };

      window.gtag("event", "conversion", {
        send_to: "AW-11496689560/ih_JCNL4_sUbEJifhuoq",
        event_callback: callback,
      });

      return false;
    };
  }, []);

  return null;
}