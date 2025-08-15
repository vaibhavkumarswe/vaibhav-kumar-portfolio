import { Helmet } from 'react-helmet-async';
import { siteData } from '@/content/siteData';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: string;
}

export const SEO = ({ 
  title, 
  description, 
  keywords = [],
  image = '/og-image.jpg',
  url = 'https://vaibhavkumar.dev',
  type = 'website'
}: SEOProps) => {
  const seoTitle = title ? `${title} | ${siteData.seo.siteName}` : siteData.seo.title;
  const seoDescription = description || siteData.seo.description;
  
  return (
    <Helmet>
      {/* Basic meta tags */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={[...siteData.seo.keywords, ...keywords].join(', ')} />
      <link rel="canonical" href={url} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={siteData.seo.siteName} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={seoTitle} />
      <meta property="twitter:description" content={seoDescription} />
      <meta property="twitter:image" content={image} />
      <meta property="twitter:creator" content={siteData.seo.twitterHandle} />
      
      {/* Additional meta tags */}
      <meta name="author" content={siteData.profile.name} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
    </Helmet>
  );
};