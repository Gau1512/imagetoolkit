"use client";

import { useEffect } from "react";

interface AdBannerProps {
  dataAdSlot: string;
  dataAdFormat?: string;
  dataFullWidthResponsive?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Reusable Google AdSense Banner Component
 * @param dataAdSlot The specific ad slot ID from Google AdSense
 * @param dataAdFormat "auto", "fluid", etc. Defaults to "auto"
 * @param dataFullWidthResponsive Boolean for responsive layout. Defaults to true
 */
export default function AdBanner({
  dataAdSlot,
  dataAdFormat = "auto",
  dataFullWidthResponsive = true,
  style = { display: "block", minHeight: "100px" },
  className = "",
}: AdBannerProps) {
  useEffect(() => {
    try {
      // Ensure the adsbygoogle array exists
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      console.log(`[AdSense] Ad initialized for slot: ${dataAdSlot}`);
    } catch (err: any) {
      console.error("[AdSense] Initialization error:", err.message);
    }
  }, [dataAdSlot]);

  return (
    <div className={`ad-container my-8 overflow-hidden flex justify-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={style}
        data-ad-client="ca-pub-3985111019740533"
        data-ad-slot={dataAdSlot}
        data-ad-format={dataAdFormat}
        data-full-width-responsive={dataFullWidthResponsive.toString()}
      />
    </div>
  );
}
