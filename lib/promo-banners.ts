export type PromoBannerImage = { url: string; width: number; height: number };

export type PromoBanner = {
  id: number;
  title: string;
  image: PromoBannerImage;
  mobileImage: PromoBannerImage | null;
  linkUrl: string;
  openInNewTab: boolean;
};
