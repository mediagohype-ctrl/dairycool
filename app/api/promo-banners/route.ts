import { NextResponse } from "next/server";
import type { PromoBanner } from "@/lib/promo-banners";

/**
 * Returns the homepage promo banners managed in WordPress
 * (via the "Dairy Cool Farm Promo Banners" plugin in /wordpress).
 * Cached for 60s so edits in wp-admin show up within a minute.
 */

const WP_URL = (process.env.NEXT_PUBLIC_WORDPRESS_URL || "https://dairycoolfarm.com").replace(/\/$/, "");

export const revalidate = 60;

type WpImage = { url: string; width: number; height: number } | null;

type WpBannerPost = {
  id: number;
  banner?: {
    title: string;
    image: WpImage;
    mobileImage: WpImage;
    linkUrl: string;
    openInNewTab: boolean;
    order: number;
  };
};

export async function GET() {
  try {
    const res = await fetch(
      `${WP_URL}/wp-json/wp/v2/promo_banner?per_page=20&orderby=menu_order&order=asc&_fields=id,banner`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) {
      // 404 = plugin not installed yet; frontend falls back to the default banner.
      return NextResponse.json({ banners: [] });
    }

    const posts: WpBannerPost[] = await res.json();

    const banners: PromoBanner[] = (Array.isArray(posts) ? posts : [])
      .filter((p) => p.banner?.image?.url)
      .map((p) => ({
        id: p.id,
        title: p.banner!.title || "Dairy Cool Farm Offer",
        image: p.banner!.image!,
        mobileImage: p.banner!.mobileImage,
        linkUrl: p.banner!.linkUrl || "",
        openInNewTab: !!p.banner!.openInNewTab,
      }));

    return NextResponse.json({ banners });
  } catch (err) {
    console.error("Failed to fetch promo banners:", err);
    return NextResponse.json({ banners: [] });
  }
}
