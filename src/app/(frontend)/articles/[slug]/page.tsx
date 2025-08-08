"use client"

import { Badge } from "@/globals/components/ui/badge"
import { Button } from "@/globals/components/ui/button"
import { Card, CardContent } from "@/globals/components/ui/card"
import { Calendar, Clock, Share2, Bookmark, ArrowLeft, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "../../components/Header"
import Footer from "../../components/Footer"
import Breadcrumbs from "../../components/Breadcrumbs"

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  // Mock article data - in real app, this would be fetched based on slug
  const article = {
    id: "systematic-trading-evolution",
    title: "The Evolution of Systematic Trading in Indian Markets",
    excerpt:
      "How quantitative strategies are reshaping investment approaches in emerging markets, with focus on Indian equity markets and regulatory developments.",
    category: "Quantitative Research",
    author: "Research Team",
    authorBio: "Venexus Global Capital Quantitative Research Division",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "2025-01-15",
    readTime: "8 min read",
    image: "/placeholder.svg?height=400&width=800",
    content: `
      <p>The Indian financial markets have undergone a remarkable transformation over the past decade, with systematic trading strategies becoming increasingly sophisticated and prevalent. This evolution reflects both technological advancement and regulatory maturation that has created new opportunities for quantitative investment approaches.</p>

      <h2>The Current Landscape</h2>
      <p>India's equity markets now represent one of the most dynamic environments for systematic trading globally. With over 5,000 listed companies and daily trading volumes exceeding $10 billion, the market provides ample liquidity and opportunities for quantitative strategies to generate alpha.</p>

      <h3>Key Market Developments</h3>
      <ul>
        <li><strong>Algorithmic Trading Growth:</strong> Algorithmic trading now accounts for over 50% of total trading volume in Indian equity markets</li>
        <li><strong>Data Availability:</strong> Enhanced market data feeds and alternative data sources have improved strategy development capabilities</li>
        <li><strong>Regulatory Framework:</strong> SEBI's progressive approach has facilitated innovation while maintaining market integrity</li>
        <li><strong>Technology Infrastructure:</strong> Co-location facilities and low-latency connectivity have leveled the playing field</li>
      </ul>

      <h2>Systematic Strategy Evolution</h2>
      <p>The evolution of systematic trading in India can be categorized into several distinct phases, each characterized by different technological capabilities and market conditions.</p>

      <h3>Phase 1: Basic Algorithmic Execution (2008-2012)</h3>
      <p>The initial phase focused primarily on execution algorithms designed to minimize market impact. Strategies were relatively simple, concentrating on TWAP (Time-Weighted Average Price) and VWAP (Volume-Weighted Average Price) execution.</p>

      <h3>Phase 2: Statistical Arbitrage Emergence (2013-2017)</h3>
      <p>This period saw the introduction of more sophisticated statistical arbitrage strategies, including pairs trading and mean reversion models. The focus shifted from pure execution to alpha generation through systematic approaches.</p>

      <h3>Phase 3: Machine Learning Integration (2018-Present)</h3>
      <p>The current phase is characterized by the integration of machine learning techniques, alternative data sources, and more complex multi-factor models. Strategies now incorporate sentiment analysis, satellite data, and real-time news processing.</p>

      <h2>Regulatory Considerations</h2>
      <p>The regulatory environment in India has been crucial in shaping the systematic trading landscape. SEBI's approach has balanced innovation with investor protection, creating a framework that supports sophisticated strategies while maintaining market stability.</p>

      <h3>Key Regulatory Milestones</h3>
      <p>Several regulatory developments have been particularly significant:</p>
      <ul>
        <li>Introduction of algorithmic trading regulations in 2012</li>
        <li>Direct Market Access (DMA) guidelines</li>
        <li>Risk management frameworks for algorithmic trading</li>
        <li>Recent proposals for enhanced surveillance and monitoring</li>
      </ul>

      <h2>Challenges and Opportunities</h2>
      <p>While the Indian market presents significant opportunities for systematic trading, several challenges must be navigated effectively.</p>

      <h3>Challenges</h3>
      <ul>
        <li><strong>Market Microstructure:</strong> Understanding unique characteristics of Indian market structure</li>
        <li><strong>Data Quality:</strong> Ensuring data accuracy and handling corporate actions effectively</li>
        <li><strong>Regulatory Compliance:</strong> Maintaining compliance with evolving regulatory requirements</li>
        <li><strong>Technology Infrastructure:</strong> Managing latency and system reliability</li>
      </ul>

      <h3>Opportunities</h3>
      <ul>
        <li><strong>Market Inefficiencies:</strong> Emerging market characteristics create alpha opportunities</li>
        <li><strong>Alternative Data:</strong> Rich alternative data ecosystem in India</li>
        <li><strong>Cross-Asset Strategies:</strong> Opportunities across equity, commodity, and currency markets</li>
        <li><strong>Retail Participation:</strong> Growing retail investor base creates new patterns to exploit</li>
      </ul>

      <h2>Future Outlook</h2>
      <p>The future of systematic trading in India looks promising, with several trends likely to shape the landscape over the next decade.</p>

      <h3>Emerging Trends</h3>
      <p>We anticipate several key developments:</p>
      <ul>
        <li>Increased adoption of artificial intelligence and deep learning techniques</li>
        <li>Greater integration of ESG factors into systematic strategies</li>
        <li>Expansion of systematic approaches to fixed income and derivatives markets</li>
        <li>Enhanced use of alternative data sources including satellite imagery and social media</li>
      </ul>

      <h2>Conclusion</h2>
      <p>The evolution of systematic trading in Indian markets represents a maturation of both technology and market structure. As we look ahead, the combination of regulatory support, technological advancement, and market growth creates a compelling environment for sophisticated quantitative strategies.</p>

      <p>For institutional investors and asset managers, understanding these dynamics is crucial for successful implementation of systematic trading strategies in one of the world's most dynamic emerging markets.</p>
    `,
    tags: ["Systematic Trading", "Indian Markets", "Quantitative Research", "Algorithmic Trading", "Market Structure"],
  }

  const relatedArticles = [
    {
      id: "risk-management-frameworks",
      title: "Advanced Risk Management Frameworks for Multi-Strategy Funds",
      category: "Risk Management",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "alternative-data-insights",
      title: "Leveraging Alternative Data for Investment Alpha",
      category: "Investment Strategy",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "market-neutral-strategies",
      title: "Market Neutral Strategies in Volatile Environments",
      category: "Investment Strategy",
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Article Header */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/articles" },
              { label: article.title, href: `/articles/${article.id}` },
            ]}
          />

          <div className="mt-8">
            <Link href="/articles">
              <Button variant="outline" className="mb-6 border-gray-300 text-gray-700 hover:bg-gray-50 bg-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Insights
              </Button>
            </Link>
            <div className="mb-6">
              <Badge className="mb-4 bg-gray-900 text-white">{article.category}</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight font-['Noto_Sans']">
                {article.title}
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed font-['Roboto']">{article.excerpt}</p>

              {/* Article Meta */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 p-6 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-6 mb-4 sm:mb-0">
                  <div className="flex items-center">
                    <Image
                      src={article.authorImage || "/placeholder.svg"}
                      alt={article.author}
                      width={50}
                      height={50}
                      className="w-12 h-12 rounded-full mr-3 filter grayscale"
                    />
                    <div>
                      <div className="font-semibold text-gray-900 font-['Noto_Sans']">{article.author}</div>
                      <div className="text-sm text-gray-600 font-['Roboto']">{article.authorBio}</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(article.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {article.readTime}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-4 mb-8">
                <Button className="bg-gray-900 hover:bg-gray-800 text-white font-['Poppins']">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 bg-white font-['Poppins']"
                >
                  <Bookmark className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-lg shadow-lg">
            <Image
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              width={800}
              height={400}
              className="w-full h-96 object-cover filter grayscale"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div
            className="prose prose-lg max-w-none font-['Roboto']"
            dangerouslySetInnerHTML={{ __html: article.content }}
            style={{
              color: "#374151",
              lineHeight: "1.8",
            }}
          />

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 font-['Noto_Sans']">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag, index) => (
                <Badge key={index} className="bg-gray-100 text-gray-700 border-gray-200">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Author Bio */}
      <section className="pb-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardContent className="p-8">
              <div className="flex items-start space-x-6">
                <Image
                  src={article.authorImage || "/placeholder.svg"}
                  alt={article.author}
                  width={100}
                  height={100}
                  className="w-20 h-20 rounded-full filter grayscale"
                />
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 font-['Noto_Sans']">{article.author}</h3>
                  <p className="text-gray-600 mb-4 font-['Roboto']">{article.authorBio}</p>
                  <p className="text-gray-700 leading-relaxed font-['Roboto']">
                    The Venexus Global Capital Research Team combines decades of experience in quantitative finance,
                    systematic trading, and market analysis. Our researchers hold advanced degrees from leading
                    institutions and bring deep expertise in mathematical modeling, statistical analysis, and financial
                    engineering to deliver actionable insights for institutional investors.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Related Articles */}
      <section className="pb-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 font-['Noto_Sans']">Related Research</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((relatedArticle) => (
              <Card
                key={relatedArticle.id}
                className="border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg bg-white group overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <Image
                      src={relatedArticle.image || "/placeholder.svg"}
                      alt={relatedArticle.title}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 text-gray-900 backdrop-blur-sm text-xs">
                        {relatedArticle.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors font-['Noto_Sans']">
                      {relatedArticle.title}
                    </h3>
                    <Link href={`/articles/${relatedArticle.id}`}>
                      <Button className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-4 py-2 font-['Poppins'] transition-all duration-300">
                        Read Article
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="pb-12 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center">
            <Link href="/articles">
              <Button
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-100 bg-white font-['Poppins']"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Insights
              </Button>
            </Link>
            <Button className="bg-gray-900 hover:bg-gray-800 text-white font-['Poppins']">
              Next Article
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
