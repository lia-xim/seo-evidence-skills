---
topic: image-and-video-search
title: Image and video search
summary: How Google finds, understands and shows images and videos (Google Images, Lens, video results, Video mode, Discover, YouTube, AI answers), what watch pages, image and video markup, thumbnails and sitemaps need, how to measure each surface, and which moves fit photographers, shops, media sites and video sites.
last_reviewed: 2026-12-12
---

# Image and video search

Read this before you plan work on images or videos, before you judge traffic from Google
Images, Lens, video results, Discover or YouTube, and before you choose moves for a
photographer, a shop, a media site or a video site. Related rules elsewhere: preferred
image and alt text in `titles-and-snippets` (TTL-058, TTL-060), image placeholders and
LCP in `technical-performance` (PRF-020, PRF-022, PRF-024, PRF-035), Discover markup in
`structured-data-and-entities` (SDE-006), YouTube in AI answers in `ai-search-and-geo`
(AIS-018, AIS-062), search types in `measurement-and-experiments` (MEA-016) and the
photographer moves in `strategy-by-site-type` (STR-035, STR-037).

## Decide first whether images and videos matter

- `MED-001` Google states that images and videos can appear in text results, Google Images, Video mode and Discover, and that how an image is presented decides whether it is indexed and for which words. One piece of image or video work can serve several surfaces. [A; S1, S14]
- `MED-002` Google's Search Relations staff advise deciding first whether visual search matters for the site and which visual queries users would type. Indexing images is rarely a goal in itself, and an image checklist without that decision wastes effort. [A; S35, S36]
- `MED-003` The Images tab shrank while Lens grew: in US browser clickstream data published 2025-03-04 the Images tab was about one eighth of Google.com volume, down from almost one third in 2018 data (app and Lens searches are not in that data), and Google reports Lens passed 50 billion queries a month in 2026. Plan image work for Lens, multimodal search and image results in the main results, not only for the Images tab. [B; S49, S48]
- `MED-004` Image search is worth active work for sites whose own, search-relevant images can lead to revenue: shops with inspiration-driven products such as fashion or crafts, photographers, recipes, travel, how-to. Sites that use stock photos rarely gain, because Google staff think such photos probably will not rank for your page when the original is indexed elsewhere. [C; S67, S68, S69, S40]
- `MED-005` Make a video where the topic or the result page asks for it: video results above or among the top organic results, visual how-to steps, demonstrations, product reviews, places and routes. Practitioners warn that videos for topics that do not need them waste budget, and that imprint, about and most home pages need none. [C; S77, S89, S51]

## How Google finds and reads images

- `MED-006` Google finds images only in the `src` of `img` elements, including an `img` inside `picture`. It does not index CSS background images. `srcset` and `picture` need an `img` with a `src` fallback. Put content images in `img` and purely decorative images in CSS. [A; S1, S39]
- `MED-007` Google supports BMP, GIF, JPEG, PNG, WebP, SVG and AVIF in `img src`, wants the file extension to match the file type and accepts inline base64 images, which can make the page much heavier (see PRF-021). Google names no preferred format, so choose the format per image for size and quality. [A; S1]
- `MED-008` Lazy loading must load images once they are in the viewport without scrolling, clicking or typing, with native `loading` or a viewport-aware script. Libraries that keep the real URL only in `data-src` can hide images from Google when the script fails. Check in URL Inspection that every image URL sits in the `src` of the rendered HTML. [A; S7, S42]
- `MED-009` Never lazy-load images that are visible when the page opens (hero, LCP image). It delays the image and can shift the layout when width and height are missing. Lazy-load images below the fold. [A; S7, S41]
- `MED-010` A practitioner's step-by-step tests found that Google indexed the `img` inside `picture` with its alt text and ignored the `source` and `srcset` candidates, that a base64 one-pixel placeholder in `img` with the real files only in `source` hid all product images, and that base64 images were indexed more slowly and without alt text. This matches Google's `src` rule. Flag placeholder `src` values in raw and rendered HTML. [C; S66, S1]
- `MED-011` Google states that robots.txt must not block image URLs you want indexed, and that a `Googlebot-Image` disallow or a `noindex` X-Robots-Tag on the image file keeps an image out. `noimageindex` on a page blocks images only through that page. Check robots.txt rules for image folders and CDN hosts before any image work. [A; S2, S6, S5]
- `MED-012` An image sitemap lists images Google might not find otherwise, for example images loaded by JavaScript or hosted on a CDN domain verified in Search Console. Only `image:image` and `image:loc` (up to 1,000 per URL) still work. `image:caption`, `image:title`, `image:geo_location` and `image:license` have had no effect since 2022-08-06. [A; S2, S3]
- `MED-013` Google staff said in October 2026 that image and video sitemaps remain supported but matter less because Google now recognises media on pages more easily. Use an image sitemap to fix discovery problems, not as a lever for rankings. [A; S46]
- `MED-014` Reference an image used on many pages with one and the same URL, keep image URLs stable and redirect old image URLs with 301 when they must change. Google crawls images less often than pages, so a changed image URL takes long to be picked up. Map image URLs in every site move. [A; S1, S34, S11]
- `MED-015` Do not rename indexed image files for SEO alone. Google staff expect little or no visible effect once alt text and nearby text describe the image, and a site-wide rename can take months, with old images dropping out before the new ones appear. Give descriptive file names to new uploads instead. [A; S31, S1]
- `MED-016` Google states that alt text is the most important image attribute, that it combines alt text with computer vision and the page content, and that captions, image titles, nearby text and the page title give context, while file names give only very light clues. Place an image near text about its subject, on a page about that subject. [A; S1]
- `MED-017` Google asks for useful, information-rich alt text that uses words in context and warns that keyword-stuffed alt attributes can be treated as spam (see SPM-059). On a linked image the alt text works as anchor text. For inline SVG use a `title` element. [A; S1]
- `MED-018` Keep headlines and other important text out of images. Google staff say search engines and some users cannot read text baked into an image. [A; S44]
- `MED-019` Two controlled split tests (e-commerce categories 2021, classifieds categories 2026) found no significant organic traffic effect from adding or rewriting alt text, and a 20-domain experiment found that relevant images did not lift web rankings although they ranked better in image search. Treat alt text as accessibility and image search work, not as a web ranking lever, and do not promise web gains from it. [B; S54, S55, S56]
- `MED-020` Order alt text work by value: start with pages that already earn impressions, find their images without alt text, and leave decorative images with an empty alt. Google staff suggest crossing those two lists, and practitioners see audits that fix every missing alt text on pages nobody searches for waste time. [C; S32, S67]
- `MED-021` Do not rely on `rel=canonical` to pick one version of an image. Google staff said in 2022 that they did not think it is used for images and that Google groups sizes and crops of one image itself. [A; S33]
- `MED-022` The same image on several sites or platforms is treated as a duplicate: Google staff say it may be folded together and that publishing on your own site first does not guarantee it becomes the shown version, and agency cases saw only one site keep image traffic when several used one stock photo. Use own photos for images that should rank. [C; S37, S40, S63, S92]
- `MED-023` A unique photo still has to show what the query asks for. In one agency case a unique replacement image that did not depict the topic lost to a competitor's shared stock photo. [D; S63]
- `MED-024` CDN speed does not decide whether an image appears in image search, Google staff say. Whether the same image is already indexed from another domain matters more. [A; S45]
- `MED-025` Study the images that rank for the target visual query (background, angle, added information, format, process steps) and make own images that answer the same need better. [D; S90]

## Preferred image, previews and Discover images

- `MED-026` Google chooses the preview image automatically. You can name a preferred image with schema.org `primaryImageOfPage`, an `image` on the main entity or `og:image`, and Google uses both schema.org and `og:image`. Pick a relevant, representative, high-resolution image without a logo, without heavy text and without an extreme aspect ratio, and let all three point to the same image (extends TTL-058). [A; S1, S8]
- `MED-027` `max-image-preview` sets the largest preview: `none`, `standard` or `large` (up to the viewport width). It applies to web search, Google Images and Discover. `nosnippet` removes text snippets and video previews but a static thumbnail may still show, and `max-snippet` does not limit image or video previews. [A; S5]
- `MED-028` For large Discover images Google asks for images at least 1200 px wide, more than 300,000 pixels in total, in 16:9, enabled with `max-image-preview:large` or AMP. If you crop yourself, crop for landscape and keep the key detail in the version set as `og:image`. [A; S8]
- `MED-029` Images in Article and Product markup should be crawlable, represent the content and have at least 50,000 pixels (width times height), ideally in 16:9, 4:3 and 1:1. [A; S9, S104]

## Shops and product images

- `MED-030` Merchant listing markup requires `image`. Google prefers images that clearly show the product, for example on a white background, wants crawlable and indexable image URLs that represent the marked-up product, and recommends several high-resolution images in 16:9, 4:3 and 1:1. [A; S9]
- `MED-031` Google states that Product markup can enhance results in Google Images and Google Lens and that markup combined with a Merchant Center feed gives the widest eligibility. Keep page, markup and feed images identical (see SDE-018). [A; S10]
- `MED-032` Google said in 2022 that shoppers respond well to high-quality product images and recommended key product images at least 1,200 pixels wide. When product images do not show in results, check `max-image-preview` and Product markup first. [A; S47]
- `MED-033` On most shop systems the product name feeds the H1, the title and the image alt text at once. Name products with the words people search for and let alt text follow, and generate alt text for large catalogues from product titles, then check it for stuffing (see TTL-060). [C; S91, S69]
- `MED-034` For Lens and other visual search, one panel recommends many high-resolution images from all angles and in use, plus customer photos of the product in use. Keep the white-background image first for listings (MED-030) and add the in-use images after it. [D; S103]
- `MED-035` Google Merchant Center requires AI-generated product images to keep the IPTC `DigitalSourceType` value `TrainedAlgorithmicMedia`. Never strip that metadata in the image pipeline. This is a Shopping rule, not a ranking rule. [A; S28]

## Rights, provenance and AI images

- `MED-036` For the Licensable badge in Google Images give either `ImageObject` structured data (`contentUrl` plus `license`, recommended `acquireLicensePage`, `creator`, `creditText`, `copyrightNotice`) on every page that uses the image, or IPTC fields embedded once in the file (Web Statement of Rights required). When both disagree, Google uses the structured data. [A; S4]
- `MED-037` Google reads IPTC `DigitalSourceType` and C2PA content credentials (version 2.1 or later, signed by a certificate on the C2PA Trust List) to show in "About this image" whether an image was made or edited with AI. Google's documentation describes display only and no ranking effect. Keep creator, credit and copyright fields, because removing them may be illegal in some jurisdictions. [A; S4]
- `MED-038` Images made with an AI image generator or any other AI tool are AI images. Use them for illustrations and concepts, never as photos of the real business, its people, products, premises or results, and label them where a shop or reader would expect it (see CON-045). Google staff accept AI images in general but not as stand-ins for real screenshots, and one agency reports traffic drops on pages with AI images (MED-093). [C; S28, S105, S64, S65]

## Video: watch pages and indexing

- `MED-039` Google indexes a video only on a watch page, a page whose main purpose is one video. Video results, Video mode, key moments and the LIVE badge need it. A page with a supporting video can still appear as a text result or as an image result with a video badge (see PRF-035). [A; S14, S43, S38]
- `MED-040` Google narrowed video results twice: since 2023-04-13 video thumbnails in the main results appear only where the video is the main content, and since 2023-12-04 Video mode does the same. Google described a qualifying page as one with the video above the fold, prominent and the reason to visit. Expect fewer indexed videos on sites with videos inside articles, as one practitioner documented across several sites right after the 2023 change. [A; S18, S19, S58]
- `MED-041` Google gives these as non-watch pages: a blog post reviewing an embedded video, a product page with a 360 video, a category page with several equally prominent videos and a movie review with a trailer. Give each watch page a title and description unique to its video. [A; S14]
- `MED-042` A video is considered only when its watch page is indexed and already performing well in Search, the player loads without a click or swipe, the video is not hidden behind other elements and it has a valid thumbnail. Google indexes one video per page and never a video from a page that is not indexed. [A; S14, S17]
- `MED-043` Read the Video indexing report by reason: "Video isn't on a watch page" (make one video the focus, move the container higher), "Cannot determine video position and size" (a click-to-play image instead of the real player at load), thumbnail errors (missing, blocked, transparent, wrong format or size) and "Video not found on host service". Validation usually takes about two weeks. [A; S17]
- `MED-044` The June 2023 reasons with pixel limits (video outside the viewport, too small, too tall) were folded into "not the main content" in December 2023, and the current help names no pixel thresholds. Do not quote old pixel limits as Google requirements. [A; S19, S17]
- `MED-045` In split tests on one site, fixing VideoObject markup on article pages did not get the videos indexed, and removing the markup from article pages cut organic sessions by an estimated 9.4 %. Keep valid VideoObject markup on article pages with videos, and build watch pages only for videos that deserve their own landing page. [B; S57]
- `MED-046` Practitioners recommend a video library of simple watch pages, one per video, each linking to the matching service or product page, instead of only embedding videos in other pages. This fits Google's watch page rule. [C; S88, S94, S14]

## Video metadata, thumbnails and files

- `MED-047` Google reads video metadata from VideoObject structured data, video sitemaps (or mRSS) and Open Graph. Use the same title, thumbnail URL and video URL in every source, because a different thumbnail in an HTML tag and in the markup can block indexing and Google may mix metadata across URLs. [A; S14, S17]
- `MED-048` VideoObject requires `name`, `thumbnailUrl` and `uploadDate` (ISO 8601, add a time zone or Google assumes Googlebot's). Recommended are `contentUrl` (the file bytes, the most effective way for Google to fetch the video), `embedUrl` when no file URL exists, `description`, `duration`, `creator`, `interactionStatistic`, `regionsAllowed` or `ineligibleRegion`, and `expires` only for videos that really expire. `name`, `description` and `thumbnailUrl` must be unique per video. [A; S15]
- `MED-049` The thumbnail needs one stable, unique URL per video that Googlebot and Googlebot-Image can fetch (no robots.txt block, no login), a supported image format, at least 60 by 30 pixels (larger preferred) and at least 80 % of its pixels nearly opaque (alpha above 250). Quickly expiring CDN URLs can block indexing. [A; S14, S17]
- `MED-050` Previews and key moments need Google to fetch the video file at a stable URL. Do not block the streaming file (for example M3U8) with robots.txt or `noindex`, and make sure both hosts can take the crawl load. You may serve `contentUrl` only to verified Googlebot to keep the file from scrapers. [A; S14]
- `MED-051` Google does not support videos loaded through URL fragments. A video injected by JavaScript must appear in the rendered HTML, and with a media API the player container must still be injected when the API call fails. [A; S14]
- `MED-052` A video sitemap needs `video:thumbnail_loc`, `video:title`, `video:description` (up to 2,048 characters, matching the page) and `video:content_loc` or `video:player_loc` (both different from the page URL). `video:category`, `video:gallery_loc`, `video:price`, `video:tvshow` and the `autoplay` and `allow_embed` attributes are retired. Do not list videos unrelated to the page. [A; S16]
- `MED-053` Key moments: Google detects segments itself but prefers moments you set with Clip markup (all languages) or a SeekToAction URL pattern (12 languages, needs a fetchable file). Both need a URL that deep-links to a time, a video of at least 30 seconds and a page where the video plays. For YouTube videos put timestamps with labels in the description. `nosnippet` turns key moments off. [A; S15, S14]
- `MED-054` For the LIVE badge mark livestreams with `BroadcastEvent` (`isLiveBroadcast`, `startDate`, `endDate`) and call the Indexing API when the stream starts, ends and changes. The Indexing API supports only livestream videos. [A; S15]
- `MED-055` `max-video-preview` limits the moving preview in seconds (0 means at most a static image), the X-Robots-Tag header keeps video files out of the index, and `indexifembedded` together with `noindex` lets embedded content be indexed while the player URL stays out. [A; S5]
- `MED-056` Measure video features with the Video indexing report, the video rich result report and the Videos search appearance in the Performance report, and judge key moments or markup changes with the site's own data before and after. [A; S14]

## YouTube or your own site

- `MED-057` Google may index a YouTube, Vimeo or Facebook video both on your page and on the platform's page, and both can appear in video features if your page is a watch page. Still add VideoObject markup with `embedUrl` on your page and list it in a video sitemap with `video:player_loc`. [A; S14, S16]
- `MED-058` YouTube says viewing in embeds and from outside links predicts little about behaviour on the YouTube home page, so it carries little weight there. Embeds neither hurt nor much help a video's recommendations. Embed for your visitors. [A; S86]
- `MED-059` Practitioners repurpose pages that already earn traffic into YouTube tutorials and embed them back into the page: a large shop system's tutorial channel outgrew its brand channel, and an agency case won the video in AI Overviews, the guide as a source and video packs for several queries. Start with topics where the site already ranks. [C; S84, S83, S82]
- `MED-060` One channel saw YouTube referral traffic drop when its team stopped putting the link to the matching page in the first line of every description and recover when the links returned. Put the page link in the first description line. [D; S81]
- `MED-061` In studied local service verticals YouTube results rarely appeared or got clicks, and a local channel's views came mostly from YouTube itself. For local businesses check the result pages of the target queries before planning video for Google. [D; S93]

## YouTube search and recommendations

- `MED-062` YouTube states that search ranks by relevance (how well title, tags, description and video content match the query), engagement (for example watch time for that query) and quality (channels that show expertise, authority and trust), with weights that vary by search type and no paid placement. [A; S21]
- `MED-063` YouTube states that recommendations are pulled per viewer, that no single metric or fixed weighting decides, and that it measures satisfaction with surveys, likes, dislikes and "not interested" responses, not watch time alone. A new title or thumbnail changes reach only through how viewers respond to it. [A; S22, S85, S87]
- `MED-064` YouTube states that tags play a minimal role, mainly for common misspellings, and that title, thumbnail and description matter more. Excessive tags in a description break its spam policy. [A; S24]
- `MED-065` YouTube chapters need timestamps in the description starting at 00:00, at least three in ascending order and each at least 10 seconds long. Manual chapters override automatic ones, and Google can use the same timestamps as key moments. [A; S23, S15]
- `MED-066` Custom thumbnails need a verified account, 16:9 for videos and 9:16 for Shorts, at least 640 pixels wide for videos. Misleading titles, thumbnails or descriptions that the video does not deliver are malicious clickbait under YouTube's spam policy, and so are mass-produced near-identical AI videos. [A; S25, S26]
- `MED-067` For videos meant for Google and AI answers, practitioners choose topics where YouTube videos already rank in Google's top three, put the plain search term in the title, write the description as a real summary of the video with chapters, and name the topic and the company clearly. [C; S82, S96]
- `MED-068` A retold tool vendor test reports that rewriting YouTube descriptions into detailed, structured text with timestamps raised how often Google's AI features used those videos by 359 %. Only about 15 videos changed, descriptions and timestamps changed together and the original write-up was not found. Test it on a few videos before rolling it out. [D; S80]

## Video and YouTube in AI answers

- `MED-069` Four independent data sets rank YouTube as the most cited domain in Google AI Overviews and AI Mode (Ahrefs most cited in its Brand Radar data, with YouTube URLs outside the top 100 alone at 5.6 % of all citations, BrightEdge 29.5 % citation share, Profound cited in 37 % of AI Overview answers with sources, SE Ranking first in German health queries), while ChatGPT cites YouTube rarely. Video is a route into Google's AI answers, not into ChatGPT (extends AIS-018). [B; S50, S51, S52, S53]
- `MED-070` In Profound's August to October 2026 data, 69 % of videos cited by Google's AI features had under 10,000 views, about 75 % of the citations of videos cited repeatedly by both AI Overviews and AI Mode went to 2025 and 2026 uploads, and the median time to a first citation was 7.8 days in AI Mode. Channel size is no precondition. Small, recent videos on specific questions get cited (matches AIS-062). [B; S52]
- `MED-071` BrightEdge found the highest YouTube citation rates for tutorials, product reviews and comparisons, demonstrations and medical how-to, and low rates for abstract or strategic topics without a visual benefit. Choose video topics accordingly. [B; S51]
- `MED-072` In 50,807 German health queries YouTube was the first cited domain in AI Overviews but only eleventh in organic results, and Google said 24 of the 25 most cited videos came from medical channels. A YMYL brand can earn AI Overview visibility through its own expert channel. [B; S53]
- `MED-073` Google states that its generative AI features can show images and videos and that following its image and video SEO guidance already counts as optimising for them. Verify YouTube and other video channels as platform properties in Search Console to see their clicks and impressions in Search, Discover and AI features. [A; S12, S20]
- `MED-074` One practitioner who tracks AI citations across shop, software and local topics finds that YouTube Shorts are rarely or never cited, while long videos are. Prefer long videos with speech for AI answers. [D; S79]

## Discover

- `MED-075` Google states that indexed content that meets the Discover policies is eligible without special tags or markup, that Discover uses many of the signals of Search for helpful content, that titles, snippets and images must not be clickbait and that Discover traffic is less predictable and supplemental (see SDE-006). [A; S8]
- `MED-076` The February 2026 Discover core update aimed at more locally relevant content, less sensational content and clickbait, and more in-depth, original and timely content from sites with expertise in the topic, judged per topic (see UPD-034). [A; S27]
- `MED-077` For news publishers Discover became the larger Google source: NewzDash data on more than 400 publishers show its share of Google traffic rising from 37 % in 2023 to 68 % in late 2025, and Chartbeat data on about 2,000 sites show 68 % from Discover and 32 % from Search. These are shares, not absolute clicks. [B; S59, S60]
- `MED-078` Treat Discover as a bonus channel. Google calls it supplemental, practitioners see clicks concentrated on the first one or two days after publication and fading after three to four, and a news SEO consultant says a site's traffic should survive without it. Never base a plan or a forecast on Discover alone. [C; S8, S71, S75]
- `MED-079` The visible headline is the main Discover lever, and Discover may show the `og:title` rather than the title tag. Write a descriptive, accurate headline that names the specific entity and keep `og:title` free of internal markers. [C; S97, S98]
- `MED-080` Practitioners see Discover associate a publisher with a few topics and reward depth and frequency in them, which matches Google's per-topic expertise in the February 2026 update. Build depth in the topics the site is known for instead of chasing every trend. [C; S78, S27]
- `MED-081` Practitioners see articles that gain clicks quickly keep growing in Discover and weak starts rarely get impressions. Link new articles from strong pages such as the home page so early engagement can build. [C; S76, S74, S107]
- `MED-082` Clickbait headlines can bring strong early Discover traffic, but one news SEO consultant reports later losses of 30 to 70 % in core updates and recoveries that took about one and a half to two years. Never trade accuracy for early clicks. [D; S73, S75]
- `MED-083` Syndicated copies on large partner sites can take the Discover traffic of the original even with a canonical tag. Where the site syndicates, ask partners to keep their copies out of the index. [D; S99]
- `MED-084` A Search Central Live talk in December 2026 reportedly described a Discover eligibility gate for policy, quality and safety and a link between image size and clicks. It is known only from attendee slides. Watch for documentation before acting on it. [D; S62]

## Measurement

- `MED-085` Search Console reports Image (traffic from the Google Images tab), Video, News, Discover and, since 2026-09-24, Web multimodal (Lens, Circle to Search, image uploads, Chrome image search) separately. Lens traffic is not in Image. Multimodal data has no queries. Segment by these types before judging image or video work (extends MEA-016). Read Image, Video, News and Discover through the search type filter of the performance data. Where the data tool offers no Web multimodal type, ask the human for that report when Lens matters. [A; S29, S13]
- `MED-086` The Discover report shows impressions, clicks and CTR (no position) for 16 months, appears only above a minimum of impressions, attributes data to the canonical URL and counts an impression when a card is scrolled into view. Use `searchType` `discover` for Discover data. [A; S30, S8]
- `MED-087` The multimodal report shows pages, countries and devices but neither queries nor images, so it tells you which pages Lens users reach, not which images or words brought them. [D; S95]

## Moves by site type

- `MED-088` Photographer or portfolio: own photos on a page per service and per series with nearby descriptive text, real `img src` URLs, short descriptive alt text, a representative preferred image, `max-image-preview:large`, stable image URLs and licence metadata where images are licensable, then measure Image and multimodal traffic per page (adds to STR-037). Based on MED-004, MED-006, MED-016, MED-022, MED-026, MED-036, MED-085. [C; S37, S68, S63]
- `MED-089` Online shop: several high-resolution product images per product with a clear first image, Product and Offer markup identical to the feed, alt text from searched product names, no lazy loading of the main image, then measure Image and multimodal traffic of product pages. Video only for products where use or fit needs showing, on a watch page or as marked-up support video. Based on MED-030, MED-031, MED-033, MED-009, MED-045, MED-085. [C; S69, S91, S57]
- `MED-090` Media or news site: a large, representative featured image of at least 1200 px in 16:9 set as `og:image` and in the markup, `max-image-preview:large`, accurate headlines with named entities, depth in a few topics and Discover planned as a bonus. Measure Discover and Search separately. Based on MED-028, MED-076, MED-078, MED-079, MED-080, MED-082, MED-086. [C; S72, S70, S78]
- `MED-091` Video site or a business with many videos: one watch page per video with the player above the fold, unique title and description, VideoObject with a stable thumbnail and `contentUrl`, Clip markup or chapters for long videos, a video sitemap, then fix the Video indexing report reasons. Put question-led long videos on YouTube for Google's AI answers. Based on MED-039, MED-042, MED-047, MED-048, MED-053, MED-069, MED-070. [C; S88, S94, S52]

## Disputes and unsettled questions

- `MED-092` Do EXIF data or geotags help images rank?: some practitioners keep JPEG files to carry EXIF data and treat it as a ranking signal, without tests. Google's Martin Splitt said in 2024 that Google Search does not use EXIF for ranking, as reported by an industry news site, and Google's documentation lists embedded IPTC fields only for credits, licences and AI labels. Verdict: no evidence for a ranking effect. Spend no effort on EXIF or geotags for ranking, keep the rights fields (MED-037). [C; S100, S61, S4]
- `MED-093` Do AI-generated images lose image traffic?: an agency saw image and page traffic fall from February 2025 on client pages with AI images and pointed to another SEO's similar report, while a news site owner saw no effect. Google's documentation sets no ranking rule for AI images and asks only for labels in Shopping. Verdict: no settled truth. Use real photos where an image claims to show the business, label AI images and compare a page group's Image traffic before and after a swap. [D; S64, S65, S28]
- `MED-094` Text on the preferred image for Discover?: Google asks to avoid text-heavy images in `og:image` and markup. A practitioner cites one case where an image with a face and a short text overlay beat a plain one on clicks. Verdict: follow Google for the declared image and test overlays only on a few articles against the site's own Discover CTR. [A; S8, S101]
- `MED-095` Article markup for Discover?: a practitioner recommends Article markup on articles that target Discover, while Google states that no special tags or markup are needed for eligibility. Verdict: Article markup is fine for naming the preferred image and the date, but not an eligibility switch. [A; S8, S72]
- `MED-096` YouTube tags: YouTube's search help lists tags among the relevance inputs, while its tags help and creator FAQ call their role minimal except for misspellings. Verdict: add a few tags for common misspellings only. [A; S21, S24, S106]
- `MED-097` Does Google prefer YouTube-hosted videos in video results?: two practitioners say video results favour YouTube over self-hosted video, without tests. Google states it can index an embedded video on your page and on the platform page and that eligibility depends on the watch page. Verdict: no settled truth. Use YouTube for reach and AI citations (MED-069) and own watch pages when the visit to the site is the goal, and compare Video search appearance data. [C; S102, S89, S14, S50]

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | official | A, C | 2026-03-02 | Google image SEO best practices | Google Search Central | [link](https://developers.google.com/search/docs/appearance/google-images) |
| S2 | official | A | 2025-12-10 | Image sitemaps | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps) |
| S3 | official | A | 2022-05-06 | Spring cleaning: sitemap extensions (Search Central blog) | Google Search Central | [link](https://developers.google.com/search/blog/2022/05/spring-cleaning-sitemap-extensions) |
| S4 | official | A, C | 2025-12-10 | Image metadata in Google Images (licence, credit, digital source type, C2PA) | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata) |
| S5 | official | A | 2026-03-24 | Robots meta tag, data-nosnippet and X-Robots-Tag specifications | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) |
| S6 | official | A | 2025-12-10 | Remove images hosted on your site from search results | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/prevent-images-on-your-page) |
| S7 | official | A | 2025-12-10 | Fix lazy-loaded content | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading) |
| S8 | official | A, C | 2026-12-01 | Google Discover and your website | Google Search Central | [link](https://developers.google.com/search/docs/appearance/google-discover) |
| S9 | official | A | 2026-09-08 | Merchant listing (Product, Offer) structured data | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) |
| S10 | official | A | 2025-12-10 | Introduction to Product structured data | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/product) |
| S11 | official | A | 2026-08-20 | Site moves with URL changes | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) |
| S12 | official | A | 2026-12-02 | Optimizing your website for generative AI features on Google Search | Google Search Central | [link](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| S13 | official | A | 2026-09-24 | Web multimodal search type in Search Console (Search Central blog) | Google Search Central | [link](https://developers.google.com/search/blog/2026/09/web-multimodal-in-sc) |
| S14 | official | A, C | 2025-12-18 | Video SEO best practices | Google Search Central | [link](https://developers.google.com/search/docs/appearance/video) |
| S15 | official | A | 2026-09-24 | Video (VideoObject, Clip, BroadcastEvent, SeekToAction) structured data | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/video) |
| S16 | official | A | 2026-05-20 | Video sitemaps and alternatives | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps) |
| S17 | official | A | 2026-12-12 | Video indexing report (page shows no date, read 2026-12-12) | Search Console Help | [link](https://support.google.com/webmasters/answer/9495631) |
| S18 | official | A | 2023-04-13 | Simplifying video presentation on Google Search results (Search Central blog) | Google Search Central | [link](https://developers.google.com/search/blog/2023/04/simplifying-video) |
| S19 | official | A | 2023-12-04 | Video mode now only shows pages where video is the main content (Search Central blog) | Google Search Central | [link](https://developers.google.com/search/blog/2023/12/video-is-the-main-content) |
| S20 | official | A | 2026-12-01 | Analyze social and video platform content in Search Console | Google Search Central | [link](https://developers.google.com/search/docs/monitor-debug/analyze-social-video-content) |
| S21 | official | A | 2026-12-12 | How YouTube search works (page shows no date, read 2026-12-12) | YouTube Help | [link](https://support.google.com/youtube/answer/16090438) |
| S22 | official | A | 2026-12-12 | How YouTube recommendations work (page shows no date, read 2026-12-12) | YouTube Help | [link](https://support.google.com/youtube/answer/16089387) |
| S23 | official | A | 2026-12-12 | Video chapters (page shows no date, read 2026-12-12) | YouTube Help | [link](https://support.google.com/youtube/answer/9884579) |
| S24 | official | A | 2026-12-12 | Add tags to your videos (page shows no date, read 2026-12-12) | YouTube Help | [link](https://support.google.com/youtube/answer/146402) |
| S25 | official | A | 2026-12-12 | Add custom thumbnails (page shows no date, read 2026-12-12) | YouTube Help | [link](https://support.google.com/youtube/answer/72431) |
| S26 | official | A | 2026-12-12 | Spam policy (page shows no date, read 2026-12-12) | YouTube Help | [link](https://support.google.com/youtube/answer/2801973) |
| S27 | official | A, C | 2026-02-05 | Discover core update (Search Central blog) | Google Search Central | [link](https://developers.google.com/search/blog/2026/02/discover-core-update) |
| S28 | official | A, C, D | 2026-12-12 | AI-generated content (page shows no date, read 2026-12-12) | Google Merchant Center Help | [link](https://support.google.com/merchants/answer/14743464) |
| S29 | official | A | 2026-12-12 | Performance report (Search results) (page shows no date, read 2026-12-12) | Search Console Help | [link](https://support.google.com/webmasters/answer/7576553) |
| S30 | official | A | 2026-12-12 | Performance report (Discover) (page shows no date, read 2026-12-12) | Search Console Help | [link](https://support.google.com/webmasters/answer/9216516) |
| S31 | official | A | 2022-10-06 | Let's talk image SEO (Search Off the Record), renaming images | Google Search Central | [link](https://www.youtube.com/watch?v=TaPhj4-bxkQ&t=1342s) |
| S32 | official | C | 2022-10-06 | Let's talk image SEO (Search Off the Record), where to start alt text work | Google Search Central | [link](https://www.youtube.com/watch?v=TaPhj4-bxkQ&t=676s) |
| S33 | official | A | 2022-10-06 | Let's talk image SEO (Search Off the Record), canonical and image duplicates | Google Search Central | [link](https://www.youtube.com/watch?v=TaPhj4-bxkQ&t=1769s) |
| S34 | official | A | 2021-02-10 | SEO for Google Images (Lightning Talk), stable image URLs | Google Search Central | [link](https://www.youtube.com/watch?v=SfC27XgelgE&t=307s) |
| S35 | official | A | 2021-02-10 | SEO for Google Images (Lightning Talk), decide whether visual search matters | Google Search Central | [link](https://www.youtube.com/watch?v=SfC27XgelgE&t=124s) |
| S36 | official | A | 2022-10-06 | Let's talk image SEO (Search Off the Record), visual queries first | Google Search Central | [link](https://www.youtube.com/watch?v=TaPhj4-bxkQ&t=492s) |
| S37 | official | C | 2025-08-07 | SEO for photographers: websites, social media, and Google Search, duplicate images | Google Search Central | [link](https://www.youtube.com/watch?v=5sJPKghoUeU&t=1273s) |
| S38 | official | A | 2025-08-07 | SEO for photographers: websites, social media, and Google Search, video as the main content | Google Search Central | [link](https://www.youtube.com/watch?v=5sJPKghoUeU&t=1636s) |
| S39 | official | A | 2025-07-24 | How does CSS affect SEO?, background images | Google Search Central | [link](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=1700s) |
| S40 | official | C | 2025-07-24 | How does CSS affect SEO?, stock photos | Google Search Central | [link](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=1885s) |
| S41 | official | A | 2025-08-21 | Lazy loading demystified, images visible on load | Google Search Central | [link](https://www.youtube.com/watch?v=XgkhNF1gDKA&t=367s) |
| S42 | official | A | 2025-08-21 | Lazy loading demystified, custom lazy-loading libraries | Google Search Central | [link](https://www.youtube.com/watch?v=XgkhNF1gDKA&t=609s) |
| S43 | official | A | 2024-06-13 | English Google SEO office-hours from June 2024, pages about individual videos | Google Search Central | [link](https://www.youtube.com/watch?v=MVH7Lk_zdbo&t=854s) |
| S44 | official | A | 2024-04-18 | English Google SEO office-hours from April 2024, text inside images | Google Search Central | [link](https://www.youtube.com/watch?v=byZyonmPTLo&t=612s) |
| S45 | official | A | 2024-08-21 | English Google SEO office-hours from August 2024, CDN and image search | Google Search Central | [link](https://www.youtube.com/watch?v=Fj42gKDQxYI&t=181s) |
| S46 | official | A | 2026-10-01 | Do sitemaps still matter?, image and video sitemaps | Google Search Central | [link](https://www.youtube.com/watch?v=hDva5VoZJsE&t=1460s) |
| S47 | official | A | 2022-07-28 | How to make your ecommerce website stand out in Google Search (6 tips), product images | Google Search Central | [link](https://www.youtube.com/watch?v=MEpiG_AbaxA&t=195s) |
| S48 | official | B | 2026-12-09 | Search in 2026 (Lens query volume) | Google Keyword blog | [link](https://blog.google/products-and-platforms/products/search/search-ai-transformation-2026/) |
| S49 | study | B | 2025-03-04 | How often do Americans search Google, and which search verticals do they use (Datos clickstream) | SparkToro | [link](https://sparktoro.com/blog/new-research-how-often-do-americans-search-google-which-search-verticals-do-they-use/) |
| S50 | study | B, C | 2026-03-02 | Update: 38% of AI Overview citations pull from the top 10 | Ahrefs | [link](https://ahrefs.com/blog/ai-overview-citations-top-10/) |
| S51 | study | B, C | 2025-09-25 | YouTube presence in AI search (AI Overviews, AI Mode, ChatGPT, Perplexity) | BrightEdge | [link](https://brightedge.com/resources/weekly-ai-search-insights/youtube-presence-ai-search) |
| S52 | study | B, C | 2026-11-24 | YouTube is the most cited domain in Google AI Overviews and AI Mode (513,699 YouTube citations) | Profound | [link](https://www.tryprofound.com/blog/youtube-is-the-most-cited-domain-in-google-ai-overviews-and-ai-mode) |
| S53 | study | B | 2026-01-14 | Health AI Overviews: YouTube vs medical sites (50,807 German health queries) | SE Ranking | [link](https://seranking.com/blog/health-ai-overviews-youtube-vs-medical-sites/) |
| S54 | study | B | 2021-11-11 | SEO split test: adding alt text to product images | SearchPilot | [link](https://www.searchpilot.com/resources/case-studies/seo-split-test-lessons-adding-alt-text) |
| S55 | study | B | 2026-06-12 | Does adding descriptive alt text to listing images improve SEO? (split test) | SearchPilot | [link](https://www.searchpilot.com/resources/case-studies/does-adding-descriptive-alt-text-to-listing-images-improve-seo) |
| S56 | study | B | 2021-12-06 | Cats vs dogs: Google image relevancy experiment (20 test domains) | Reboot Online | [link](https://rebootonline.com/blog/cats-vs-dogs-google-image-relevancy-experiment) |
| S57 | study | B, C | 2025-12-05 | The video schema results that surprised SEO experts (split tests) | SearchPilot | [link](https://www.searchpilot.com/resources/case-studies/the-video-schema-results-that-surprised-seo-experts) |
| S58 | practitioner | C | 2023-04-22 | The video thumbnail apocalypse, Glenn Gabe | GSQi | [link](https://www.gsqi.com/marketing-blog/google-video-thumbnail-apocalypse/) |
| S59 | study | B | 2025-12-23 | Google search traffic to news publishers drops (NewzDash data, more than 400 publishers) | Search Engine Roundtable | [link](https://www.seroundtable.com/google-search-traffic-drops-news-publishers-40645.html) |
| S60 | study | B | 2025-08-07 | Google Discover traffic to news websites in 2025 (Chartbeat data, about 2,000 sites) | Press Gazette | [link](https://pressgazette.co.uk/comment-analysis/google-discover-traffic-news-websites-2025/) |
| S61 | practitioner | C | 2024-09-12 | Google's Martin Splitt: We do not use Exif data for ranking | Search Engine Roundtable | [link](https://seroundtable.com/google-exif-data-for-ranking-38057.html) |
| S62 | practitioner | D | 2026-12-04 | Google Discover AI slop and eligibility gate (Search Central Live Zurich slides) | Search Engine Roundtable | [link](https://seroundtable.com/google-discover-ai-slop-eligibility-gate-42689.html) |
| S63 | practitioner | C, D | 2025-03-10 | This photo tanked my local SEO | Sterling Sky | [link](https://www.youtube.com/watch?v=44CGUiCeQFU&t=183s) |
| S64 | practitioner | C, D | 2025-03-19 | SEO in 2025: surviving core updates, AI disruption and Google's changing landscape, AI images segment | Sterling Sky | [link](https://www.youtube.com/watch?v=884IjRG2AMg&t=2121s) |
| S65 | practitioner | C, D | 2025-05-05 | 7 local SEO mistakes costing your business thousands, AI images segment | Sterling Sky | [link](https://www.youtube.com/watch?v=54_JsfQuLx8&t=185s) |
| S66 | practitioner | C | 2025-02-19 | Die Macht des Testens im technischen SEO (SEOPRESSO), picture element tests | SISTRIX | [link](https://www.youtube.com/watch?v=70SCnHnlNAo&t=725s) |
| S67 | practitioner | C | 2025-09-16 | Das ist gut für SEO! NEIN! (Search Camp 388), alt text | Bloofusion | [link](https://www.youtube.com/watch?v=e8KSA1LO3Fc&t=431s) |
| S68 | practitioner | C | 2025-01-07 | Relaunch neu denken (Uwe Roll and Juliana Schmidt), image SEO | OMT | [link](https://www.youtube.com/watch?v=1oE24Dl_eag&t=2425s) |
| S69 | practitioner | C | 2024-09-11 | Top 10 SEO Fehler in Online Shops (Mario Träger), image search for shops | OMT | [link](https://www.youtube.com/watch?v=-HmjIh6cs1E&t=4080s) |
| S70 | practitioner | C | 2025-11-11 | Google Discover: Wie optimiert man dafür? (Search Camp 398), images | Bloofusion | [link](https://www.youtube.com/watch?v=N0l4E6D-o8U&t=670s) |
| S71 | practitioner | C | 2025-11-11 | Google Discover: Wie optimiert man dafür? (Search Camp 398), timing of Discover traffic | Bloofusion | [link](https://www.youtube.com/watch?v=N0l4E6D-o8U&t=1160s) |
| S72 | practitioner | C | 2026-04-01 | Optimising for Google Discover in the age of AI, featured image, Barry Adams | Polemic Digital | [link](https://www.youtube.com/watch?v=ZWL17ThEEYg&t=410s) |
| S73 | practitioner | D | 2026-04-01 | Optimising for Google Discover in the age of AI, clickbait and core updates, Barry Adams | Polemic Digital | [link](https://www.youtube.com/watch?v=ZWL17ThEEYg&t=1230s) |
| S74 | practitioner | C | 2026-04-01 | Optimising for Google Discover in the age of AI, engagement, Barry Adams | Polemic Digital | [link](https://www.youtube.com/watch?v=ZWL17ThEEYg&t=870s) |
| S75 | practitioner | C, D | 2026-02-18 | The power of Google Discover for publishers (Nicola Agius, Reach), Barry Adams on recovery | Beers and SEO | [link](https://www.youtube.com/watch?v=2A-lcQfSJF8&t=3130s) |
| S76 | practitioner | C | 2026-05-04 | SISTRIX SEO Talk round 12, Discover engagement | OMT | [link](https://www.youtube.com/watch?v=B-8uxs5wDsg&t=2146s) |
| S77 | practitioner | C | 2026-05-04 | SISTRIX SEO Talk round 12, video only where the topic needs it | OMT | [link](https://www.youtube.com/watch?v=B-8uxs5wDsg&t=1661s) |
| S78 | practitioner | C | 2024-11-04 | Technical SEO and semantic SEO, Discover topic focus | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=5PAoIhyalsg&t=674s) |
| S79 | practitioner | D | 2026-07-06 | Does YouTube matter for AI SEO? | Nathan Gotch | [link](https://www.youtube.com/watch?v=xo-daGqFFhM&t=365s) |
| S80 | practitioner | D | 2026-11-25 | Google just told us how it ranks businesses in Ask Maps (E56), YouTube description test retold | Whitespark | [link](https://www.youtube.com/watch?v=7dImLFXQ8oM&t=1207s) |
| S81 | practitioner | D | 2025-10-28 | How local businesses can rank on Google with YouTube, description links | Sterling Sky | [link](https://www.youtube.com/watch?v=JXh43m_fNN0&t=5569s) |
| S82 | practitioner | C | 2026-06-17 | Complete AI SEO course for beginners, YouTube search hits | Ahrefs | [link](https://www.youtube.com/watch?v=uza9GX0E2mw&t=3499s) |
| S83 | practitioner | C | 2026-10-21 | Using AI for AI: content strategy for the new search (Beatrice Eiring), repurposing guides as video | OMT | [link](https://www.youtube.com/watch?v=qESCpX_eZSs&t=2616s) |
| S84 | practitioner | C | 2024-12-18 | How Shopify used Google to build a $135B business, tutorial channel | Ahrefs | [link](https://www.youtube.com/watch?v=I2_Rlwr8KB0&t=608s) |
| S85 | official | A | 2026-09-01 | YouTube algorithm 2026 (Todd Beaupré), no single metric | YouTube Insider | [link](https://www.youtube.com/watch?v=rHLjxrbXmmY&t=611s) |
| S86 | official | A | 2026-09-01 | YouTube algorithm 2026 (Todd Beaupré), embeds and outside traffic | YouTube Insider | [link](https://www.youtube.com/watch?v=rHLjxrbXmmY&t=2038s) |
| S87 | official | A | 2022-08-09 | YouTube search and discovery: the algorithm and performance FAQs | YouTube Creators | [link](https://www.youtube.com/watch?v=fApg7tzlLjY&t=126s) |
| S88 | practitioner | C | 2025-04-10 | YouTube keyword research 2.0 (Phil Nottingham) | iPullRank | [link](https://www.youtube.com/watch?v=7cxL36en0iE&t=185s) |
| S89 | practitioner | C | 2024-09-08 | How videos can elevate Google rankings and improve E-E-A-T (Benjamin Szturmaj) | brightonSEO | [link](https://www.youtube.com/watch?v=ruTjvgtm7w0&t=443s) |
| S90 | practitioner | D | 2025-04-28 | Why aren't my images on Google?, competitor images | Seokratie | [link](https://www.youtube.com/watch?v=OJUd8QPLwLA&t=280s) |
| S91 | practitioner | C | 2025-02-04 | Warum Shops jetzt mehr Fokus auf Produktdetailseiten legen müssen | Bloofusion | [link](https://www.youtube.com/watch?v=G-PyZzbodo4&t=243s) |
| S92 | practitioner | C | 2026-06-09 | How to rank Wordpress.com posts in Google (Jesper Nissen), reused images | James Dooley | [link](https://www.youtube.com/watch?v=5OC04qHI1vc&t=242s) |
| S93 | practitioner | D | 2024-09-20 | Category-specific strategies for keyword success (retold Near Media studies), YouTube in local results | Sterling Sky | [link](https://www.youtube.com/watch?v=hRWlrFajo-s&t=2439s) |
| S94 | practitioner | C | 2025-06-25 | SEO for lawyers in 2025, dedicated video pages | Sterling Sky | [link](https://www.youtube.com/watch?v=tVu7Thnaz3Y&t=5826s) |
| S95 | practitioner | D | 2026-10-02 | Multimodal search data in Search Console: what's the point? (Search Camp 473) | Bloofusion | [link](https://www.youtube.com/watch?v=uX1RJde_YxY&t=244s) |
| S96 | practitioner | C | 2026-02-03 | YouTube in AI answers, titles and descriptions | Bloofusion | [link](https://www.youtube.com/watch?v=rZE28WN0H0I&t=183s) |
| S97 | practitioner | C | 2025-11-11 | Google Discover: Wie optimiert man dafür? (Search Camp 398), headline source | Bloofusion | [link](https://www.youtube.com/watch?v=N0l4E6D-o8U&t=608s) |
| S98 | practitioner | C | 2026-04-01 | Optimising for Google Discover in the age of AI, headlines, Barry Adams | Polemic Digital | [link](https://www.youtube.com/watch?v=ZWL17ThEEYg&t=550s) |
| S99 | practitioner | D | 2023-12-01 | What's up with Google Discover and publisher websites?, syndication | Lily Ray | [link](https://www.youtube.com/watch?v=zaFz7nKaIVw&t=602s) |
| S100 | practitioner | C | 2024-10-15 | SEO for health businesses and industries (7 websites case study), image formats and EXIF | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=K5Sx30sRTn4&t=795s) |
| S101 | practitioner | C | 2026-04-01 | Optimising for Google Discover in the age of AI, text overlays, Barry Adams | Polemic Digital | [link](https://www.youtube.com/watch?v=ZWL17ThEEYg&t=820s) |
| S102 | practitioner | C | 2024-11-04 | Technical SEO and semantic SEO, YouTube-hosted video results | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=5PAoIhyalsg&t=1281s) |
| S103 | practitioner | D | 2026-06-01 | SISTRIX SEO Talk round 13, images for visual search | OMT | [link](https://www.youtube.com/watch?v=DvR6StQaoPU&t=2990s) |
| S104 | official | A | 2026-09-08 | Article (Article, NewsArticle, BlogPosting) structured data | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/article) |
| S105 | practitioner | C | 2022-10-08 | Google on using AI images (John Mueller, Search Off the Record) | Search Engine Journal | [link](https://www.searchenginejournal.com/google-on-using-ai-images/467364/) |
| S106 | official | A | 2022-08-09 | YouTube search and discovery: the algorithm and performance FAQs, tags | YouTube Creators | [link](https://www.youtube.com/watch?v=fApg7tzlLjY&t=369s) |
| S107 | practitioner | C | 2025-11-11 | Google Discover: Wie optimiert man dafür? (Search Camp 398), home page links | Bloofusion | [link](https://www.youtube.com/watch?v=N0l4E6D-o8U&t=304s) |
