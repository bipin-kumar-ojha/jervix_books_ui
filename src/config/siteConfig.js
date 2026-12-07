/**
 * Central site configuration for Jervix Publications.
 * Update `amazonUrl` with the verified Amazon book listing URL once published.
 */
export const SITE_CONFIG = {
  brandName: 'Jervix Publications',
  motto: 'Knowledge That Moves You Forward.',
  logoSrc: '/jervix_publications_logo.png',
  contactEmail: 'info@jervix.com',
  books: {
    resumeThatGetsNoticed: {
      title: 'The Resume That Gets Noticed',
      tagline: 'Your Skills Deserve to Be Noticed.',
      coverImage: '/resume-front.png',
      featuredImage: '/resume-featured.png',
      amazonUrl: 'https://www.amazon.com/s?k=The+Resume+That+Gets+Noticed',
      currencySymbol: '₹',
      regularPrice: 149,
      offerPrice: 49,
      offerLabel: 'Limited-Time Launch Offer',
      formatOnlyLabel: 'eBook Only',
    },
  },
};
