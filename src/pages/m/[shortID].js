// frontend/pages/m/[shortId].js (Next.js) or similar
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function PublicPage() {
  const router = useRouter();
  const { shortId } = router.query;
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!shortId) return;

    const fetchPage = async () => {
      try {
        const response = await fetch(`/api/public/pages/${shortId}`);
        const data = await response.json();
        
        if (data.success) {
          setPage(data.page);
        } else {
          setError(data.error);
        }
      } catch (err) {
        setError('Failed to load page');
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [shortId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!page) return <div>Page not found</div>;

  // Render page based on template/content
  return (
    <>
      <Head>
        <title>{page.settings.seo.title || page.title}</title>
        <meta name="description" content={page.settings.seo.description} />
        <meta name="keywords" content={page.settings.seo.keywords?.join(',')} />
        {page.settings.seo.image && (
          <meta property="og:image" content={page.settings.seo.image} />
        )}
      </Head>
      
      <div className={`theme-${page.settings.theme}`}>
        {page.settings.header?.show && (
          <header>
            {/* Render header */}
          </header>
        )}
        
        <main>
          {/* Render dynamic content based on template */}
          {renderContent(page.content)}
        </main>
        
        {page.settings.footer?.show && (
          <footer>
            {/* Render footer */}
          </footer>
        )}
      </div>
    </>
  );
}

function renderContent(content) {
  // This would render based on your template structure
  // You might use a component mapping system
  return (
    <div>
      {/* Render sections dynamically */}
    </div>
  );
}