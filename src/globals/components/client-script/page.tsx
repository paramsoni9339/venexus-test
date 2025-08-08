"use client";

import Script from "next/script";

export default function ClientScript() {
  return (
    <>
      {/* Vendor JS Files */}
      <Script src="/assets/vendor/php-email-form/validate.js" async></Script>
      <Script
        src="/assets/vendor/purecounter/purecounter_vanilla.js"
        async
      ></Script>
      <Script
        src="/assets/vendor/imagesloaded/imagesloaded.pkgd.min.js"
        async
      ></Script>
      <Script
        src="/assets/vendor/isotope-layout/isotope.pkgd.min.js"
        async
      ></Script>
      <Script
        type="module"
        src="https://unpkg.com/@splinetool/viewer@1.9.56/build/spline-viewer.js"
        async
      ></Script>
      {/* Main JS File */}
      <Script src="/assets/js/main.js" async></Script>
    </>
  );
}
