import Image from "next/image";
import CustomIcon from "../../../utilities/font-awesome/page";
import { getPayload } from "payload";
import buildConfig from "@/payload.config";
import Link from "next/link";
import { formatDate } from "@/utilities/formatDateTime";

type Media = {
  url: string;
  filename: string;
  alt: string;
  thumbnailURL: string;
};

async function fetchPublishedArticles() {
  const payload = await getPayload({ config: buildConfig });
  const articles = await payload.find({
    collection: "articles",
    depth: 2,
    limit: 3,
    where: {
      status: {
        equals: "published",
      },
    },
    sort: "-publishedAt",
  });

  return articles;
}

export async function RecentArticlePost() {
  const articles = await fetchPublishedArticles();

  return (
    <>
      <div className="sidebar__single sidebar__post">
        <div className="sidebar__title-box">
          <h4>Recent Post</h4>
        </div>
        {articles?.docs?.map((article) => (
          <ul key={article.id} className="sidebar__post-list list-unstyled">
            <li>
              <div
                className="sidebar__post-image"
                style={{ position: "relative", aspectRatio: "1/1" }}
              >
                <Link href={`/articles/${article.slug}`}>
                  {typeof article.featuredImage !== "string" &&
                    article.featuredImage && (
                      <Image
                        src={`${
                          (article.featuredImage.sizes?.thumbnail as Media)?.url
                        }`}
                        fill
                        alt={(article.featuredImage as Media).alt}
                        objectFit="cover"
                      />
                    )}
                </Link>
              </div>
              <div className="sidebar__post-content">
                <h3
                  className="sidebar__post-title"
                  style={{ fontSize: "15px", margin: "0" }}
                >
                  <Link
                    style={{ borderLeft: "none", margin: "0" }}
                    href={`/articles/${article.slug}`}
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="sidebar__post-date" style={{ margin: "0" }}>
                  <span>
                    <CustomIcon name="clock" />
                  </span>
                  {formatDate(article.publishedAt)}
                </p>
              </div>
            </li>
          </ul>
        ))}
      </div>
    </>
  );
}
