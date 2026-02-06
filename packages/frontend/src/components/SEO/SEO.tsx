import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogUrl?: string;
  noIndex?: boolean;
}

const SEO = ({
  title,
  description,
  keywords,
  ogImage,
  ogUrl,
  noIndex = false
}: SEOProps) => {
  useEffect(() => {
    if (title) {
      document.title = `${title} | Woovi Shop`;
    }

    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      } else {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        metaDescription.setAttribute('content', description);
        document.head.appendChild(metaDescription);
      }
    }

    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute('content', keywords);
      } else {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        metaKeywords.setAttribute('content', keywords);
        document.head.appendChild(metaKeywords);
      }
    }

    if (title) {
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute('content', `${title} | Woovi Shop`);
      }

      const twitterTitle = document.querySelector('meta[property="twitter:title"]');
      if (twitterTitle) {
        twitterTitle.setAttribute('content', `${title} | Woovi Shop`);
      }
    }

    if (description) {
      const ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) {
        ogDescription.setAttribute('content', description);
      }

      const twitterDescription = document.querySelector('meta[property="twitter:description"]');
      if (twitterDescription) {
        twitterDescription.setAttribute('content', description);
      }
    }

    if (ogImage) {
      const ogImg = document.querySelector('meta[property="og:image"]');
      if (ogImg) {
        ogImg.setAttribute('content', ogImage);
      }

      const twitterImg = document.querySelector('meta[property="twitter:image"]');
      if (twitterImg) {
        twitterImg.setAttribute('content', ogImage);
      }
    }

    if (ogUrl) {
      const ogUrlMeta = document.querySelector('meta[property="og:url"]');
      if (ogUrlMeta) {
        ogUrlMeta.setAttribute('content', ogUrl);
      }

      const twitterUrl = document.querySelector('meta[property="twitter:url"]');
      if (twitterUrl) {
        twitterUrl.setAttribute('content', ogUrl);
      }

      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute('href', ogUrl);
      }
    }

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (noIndex) {
      if (robotsMeta) {
        robotsMeta.setAttribute('content', 'noindex, nofollow');
      } else {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        robotsMeta.setAttribute('content', 'noindex, nofollow');
        document.head.appendChild(robotsMeta);
      }
    } else if (robotsMeta) {
      robotsMeta.setAttribute('content', 'index, follow');
    }

    return () => {
      if (title) {
        document.title = 'Woovi Shop - Marketplace with Instant PIX Payments | E-commerce Platform';
      }
      if (noIndex && robotsMeta) {
        robotsMeta.setAttribute('content', 'index, follow');
      }
    };
  }, [title, description, keywords, ogImage, ogUrl, noIndex]);

  return null;
};

export default SEO;
