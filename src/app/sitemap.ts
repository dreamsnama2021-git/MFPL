import type { MetadataRoute } from "next";
import { getPublishedProducts, slugify } from "./products/utils";

const BASE_URL = "https://www.medicosmoformulations.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticEntries: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${BASE_URL}/about-us`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/products`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/products/skin-care`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/products/hair-care`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/products/body-and-face-cleanser`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/products/mens-grooming-products`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/products/baby-care-products`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/contact-us`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/privacy-policy`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.3,
        },
    ];

    const seenUrls = new Set<string>(staticEntries.map((e) => e.url));
    const productEntries: MetadataRoute.Sitemap = [];

    const products = getPublishedProducts();
    for (const product of products) {
        const slug = product.slug || slugify(product.name);
        if (!slug) continue;

        const productUrl = `${BASE_URL}/products/${slug}`;
        if (!seenUrls.has(productUrl)) {
            seenUrls.add(productUrl);
            productEntries.push({
                url: productUrl,
                lastModified: new Date(),
                changeFrequency: "weekly",
                priority: 0.7,
            });
        }
    }

    return [...staticEntries, ...productEntries];
}