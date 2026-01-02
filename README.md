# Vela Detailing - E-Commerce Website

A modern, minimalist e-commerce website for Vela Detailing, a premium car detailing business.

## Features

- **Modern Design**: Clean, minimalist interface with dark gray, black, and white color palette
- **Responsive Layout**: Fully responsive design that works on desktop, tablet, and mobile devices
- **Product Store**: Browse and shop from a curated selection of premium car detailing products
- **Shopping Cart**: Add products to cart, update quantities, and checkout (demo functionality)
- **Services Section**: Learn about available detailing services
- **Contact Form**: Get in touch with the business
- **Smooth Animations**: Elegant hover effects and transitions throughout

## Sections

1. **Hero Section**: Eye-catching introduction with call-to-action buttons
2. **Online Store**: Product grid with 12 premium car detailing products
3. **Services**: Four main services (Exterior Wash, Interior Detailing, Full Detail, Paint Protection)
4. **About**: Information about Vela Detailing's passion and commitment
5. **Contact**: Contact form and business information
6. **Footer**: Quick links and additional information

## Getting Started

Simply open `index.html` in a web browser. No build process or dependencies required!

### Files Structure

```
vela-detailing/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # JavaScript functionality (cart, modals, etc.)
└── README.md       # This file
```

## Features in Detail

### Shopping Cart
- Add products to cart
- Update quantities
- Remove items
- View total price
- Cart persists in browser localStorage
- Sidebar cart interface

### Product Modal
- Click any product card to view detailed information
- Large product image and description
- Add to cart directly from modal

### Responsive Design
- Mobile-friendly navigation with hamburger menu
- Responsive product grid
- Optimized layouts for all screen sizes

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --color-accent: #3b82f6;  /* Change accent color */
    --color-dark: #1a1a1a;     /* Change dark color */
    /* ... */
}
```

### Products
Edit the `products` array in `script.js` to add, remove, or modify products.

### Services
Edit the services section in `index.html` to update service offerings.

## Browser Support

Works in all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Notes

- This is a demo website. The checkout process shows an alert message.
- Contact form submission is simulated with an alert.
- Product images use emoji placeholders. Replace with actual images for production use.
- Cart data is stored in browser localStorage.

## Future Enhancements

Potential additions for a production site:
- Payment integration (Stripe, PayPal, etc.)
- Backend API for order processing
- User accounts and order history
- Product image uploads
- Email notifications
- Admin dashboard
- SEO optimization

---

Built with ❤️ for Vela Detailing



