import { Helmet } from 'react-helmet-async'
import { profile } from '../../data/profile'

export default function Seo({ title, description, image, url }) {
  const seoTitle = title || profile.seo.title
  const seoDescription = description || profile.seo.description
  const seoImage = image || profile.seo.image
  const seoUrl = url || profile.seo.url

  return (
    <Helmet>
      <html lang="en" />
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={seoUrl} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
    </Helmet>
  )
}