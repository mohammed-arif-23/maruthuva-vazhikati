# Maruthuva Vazhikati SEO audit

Scope covers the English and Tamil landing page in the private preview. The primary search intent is orthopaedic appointment and patient coordination in Salem.

| Check | Result |
| --- | --- |
| Page availability | Both language routes returned HTTP 200 in the local browser. |
| On-page metadata | Each route has its own title, description, main heading and canonical URL. |
| Multilingual discovery | English and Tamil are static HTML routes with reciprocal en-IN and ta-IN links, x-default and visible language navigation. |
| Structured data | Browser inspection confirmed valid, parseable WebSite JSON-LD. The site makes no clinic, physician or review claims in markup. |
| Content and trust | Salem, appointment coordination and orthopaedic care appear in visible copy. The FAQ explains who provides medical advice. The generated image is labelled as illustrative. |
| Mobile | The Tamil route fit a 390px browser viewport without horizontal overflow. |
| Assets | The hero is a local compressed JPEG with alt text, dimensions and high fetch priority. Page content and navigation load as HTML. |
| Indexing | The private preview includes noindex. The preview sitemap lists zero URLs. |
| Core Web Vitals and organic data | Field performance, Google indexing and Search Console coverage were outside the private preview check. |

For a public release, set SITE_ORIGIN to the final public origin and run the build with SITE_INDEXABLE=true after the contact channel and site audience are confirmed. The build writes canonical URLs, reciprocal language links, sitemap URLs and the robots sitemap reference for that origin. Verify HTTP access, submit the sitemap and inspect both URLs in Google Search Console.

[Google Search Central SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Localized page versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
