import { defineQuery } from "next-sanity";
export const SITE_CONTENT_QUERY = defineQuery(`{
  "home": *[_type == "homePage" && _id == "homePage"][0]{
    heroSlides[]{_key,"id":_key,label,eyebrow,title,description,action,href,theme,layout,eventDate,eventLocation,eventStatus,mediaType,backgroundStyle,image{asset,crop,hotspot},mobileImage{asset,crop,hotspot},imageAlt,previewSrc,"uploadedPreview":previewVideo.asset->url,fullSrc,fullEmbedSrc},
    heroMedia{previewSrc,fullSrc,fullEmbedSrc,"poster":poster.asset->url},
    summit{eyebrow,theme,heading,introduction,description,priorities[]{_key,title,description},note,status},
    partners{eyebrow,heading,description,note,partners[]{_key,name,descriptor,symbol}},
    invitation{eyebrow,heading,description,primary{label,href},secondary{label,href}}
  },
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    footerGroups[]{_key,title,links[]{_key,label,href}},socialChannels[]{_key,label,href}
  }
}`);
