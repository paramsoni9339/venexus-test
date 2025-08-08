import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/globals/components/ui/carousel"
import Link from "next/link"
import React from "react"

export default function StrategyCarousel() {
  return (
    <>
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Strategies</h2>
      </div>
      {/* End Section Title */}

      <div className="container">
        <div className="row">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-5xl overflow-visible"
          >
            <CarouselContent className="flex overflow-visible">
              {[
                {
                  icon: "bi-globe2",
                  title: "Global Macro",
                  description: "Analyzing macroeconomic trends to invest across geographies and asset classes.",
                },
                {
                  icon: "bi-arrow-down-up",
                  title: "Long Short Equity",
                  description: "Identifying undervalued and overvalued securities to generate alpha from market movements.",
                },
                {
                  icon: "bi-calendar4-week",
                  title: "Event Driven",
                  description: "Capitalizing on corporate actions and macro-events across various markets.",
                },
                {
                  icon: "bi-shield-check",
                  title: "Hedging",
                  description: "Managing risk and protecting portfolios with tailored hedge solutions.",
                },
                {
                  icon: "bi-bounding-box-circles",
                  title: "Quantitative",
                  description: "Using algorithms and AI to find market inefficiencies for data-driven trading.",
                },
                {
                  icon: "bi-boxes",
                  title: "Arbitrage",
                  description: "Profiting from price discrepancies across markets via simultaneous trades.",
                },
              ].map((strategy, index) => (
                <CarouselItem key={index} className="md:basis-1/4 sm:basis-1/2 basis-full lg:gap-2 overflow-visible">
                  <div data-aos="fade-up" data-aos-delay="100" style={{aspectRatio: '1/1'}}>
                    <div className="service-item position-relative">
                      <i className={`bi ${strategy.icon} bi-globe2`}></i>
                      <h4>
                        <Link href="" className="stretched-link">
                          {strategy.title}
                        </Link>
                      </h4>
                      <p>
                        {strategy.description}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </>
  )
}
