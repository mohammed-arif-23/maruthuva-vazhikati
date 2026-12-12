# Maruthuva Vazhikati SEO audit

Scope covers the English and Tamil landing page in the private preview. The primary search intent is medical guidance and patient coordination in Salem.

| Check | Result |
| --- | --- |
| Page availability | Both language routes returned HTTP 200 in the local browser. |
| On-page metadata | Each route has its own title, description, main heading and canonical URL. |
| Multilingual discovery | English and Tamil are static HTML routes with reciprocal en-IN and ta-IN links, x-default and visible language navigation. |
| Structured data | Browser inspection confirmed valid, parseable WebSite JSON-LD. The site makes no clinic, physician or review claims in markup. |
| Content and trust | The page describes patient navigation, facilitator enquiries and the scope of follow-up reminders. Department listings include a reference to MedlinePlus health topics. |
| Mobile | English and Tamil have responsive layouts and dedicated language routes. |
| Assets | The hero is a local compressed JPEG with alt text, dimensions and high fetch priority. Page content and navigation load as HTML. |
| Indexing | The private preview includes noindex. The preview sitemap lists zero URLs. |
| Core Web Vitals and organic data | Field performance, Google indexing and Search Console coverage were outside the private preview check. |

For a public release, confirm the final audience and domain. Set `NEXT_PUBLIC_SITE_ORIGIN` if the domain changes. Update the indexing directive, sitemap and robots sitemap reference before submitting both URLs to Google Search Console.

[Google Search Central SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Localized page versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
