import { getPayload } from 'payload';
import buildConfig from '@/payload.config';

import CustomIcon from '@/utilities/font-awesome/page';
import { Link } from 'lucide-react';



export default async function Categories() {
  const payload = await getPayload({ config: buildConfig });
  const {docs: articles} = await payload.find({
    collection: 'articles',
    depth: 3,
    limit: 2,
    where: {
      status: {
        equals: 'published',
      }
    },
    pagination: true,
  });
    return (
        <>
            <div className="sidebar__single sidebar__category">
                <div className="sidebar__title-box">
                    <h4>Categories</h4>
                </div>
                {articles?.map((article) => (
                <ul key={article.id} className="sidebar__category-list list-unstyled">
                    <li>
                    <Link href="news-details.html" style={{ width: '100%' }}>
                        Business Consulting
                        <span><CustomIcon name="faLongArrowAltRight" /></span>
                    </Link>
                    </li>
                    <li className="active">
                    <Link href="news-details.html" style={{ width: '100%' }}>
                        Strategy Growth
                        <span><CustomIcon name="faLongArrowAltRight" /></span>
                    </Link>
                    </li>
                </ul>
                ))}
            </div>
        </>
    );
}