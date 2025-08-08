"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState("");

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  return (
    <>
      <footer id="footer" className="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <p>
                The material contained in this website is not investment advice,
                and does not constitute an offer to buy or sell any security.
                Opinions expressed are not factual in nature and are subject to
                change at any time. Material based on information from third
                party sources is believed reliable, but no representation is
                made that it is accurate or complete, and should not be relied
                upon for an investment decision. Past performance is not an
                indication of future performance.
              </p>
            </div>
          </div>
          <div className="container row s-footer__bottom hide-on-tab justify-center sm:justify-between">
            <div className="col-lg-12" style={{ display: "contents" }}>
              <div className="pt-1 text-center sm:text-left">
                <span>
                  © Copyright Venexus 2023 - {currentYear} All
                  rights reserved. | <Link href="#">Privacy Policy</Link>{" "}
                  <span> | </span>
                  <Link href="#">Terms of Use</Link>
                  <span> | </span>
                  <Link href="#">Regulatory Disclosures</Link>
                  <span> | </span>
                  <Link href="#">Data Protection Policy</Link>
                  <span> | </span>
                  <Link href="#">Risk Disclosure</Link>
                </span>
              </div>
              <ul className="s-footer__social p-0">
                <li>
                  <Link href="https://www.linkedin.com/company/venexus-global-capital/">
                    <i className="bi bi-linkedin"></i>
                    <span className="screen-reader-text">LinkedIn</span>
                  </Link>
                </li>
                <li>
                  <Link href="https://x.com/Venexusglobal">
                    <i className="bi bi-twitter-x"></i>
                    <span className="screen-reader-text">Twitter</span>
                  </Link>
                </li>
                <li>
                  <Link href="https://www.facebook.com/profile.php?id=61573505694197">
                    <i className="bi bi-facebook"></i>
                    <span className="screen-reader-text">Facebook</span>
                  </Link>
                </li>
                <li>
                  <Link href="https://www.instagram.com/venexusglobalcapital/">
                    <i className="bi bi-instagram"></i>
                    <span className="screen-reader-text">Instagram</span>
                  </Link>
                </li>
                <li>
                  <Link href="https://wa.me/917079313762">
                    <i className="bi bi-whatsapp"></i>
                    <span className="screen-reader-text">WhatsApp</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>{" "}
          {/* end s-footer__bottom */}
        </div>
      </footer>
    </>
  );
}
