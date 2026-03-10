# Mobifix Tech Hub Website

A modern, responsive website for Mobifix Tech Hub, a mobile phone repair and sales business located in Nairobi CBD.

## Project Structure

```
mobifix-tech-hub/
│
├── index.html              # Home page
├── categories.html         # Categories directory page
├── services.html           # Repair services page
├── shop.html               # Product shop page
├── cart.html               # Shopping cart page
│
├── css/
│   └── styles.css          # Main stylesheet
│
├── js/
│   ├── script.js           # General JavaScript functionality
│   ├── cart.js             # Shopping cart functionality
│   └── products.js         # Product data and display functions
│
└── assets/
    ├── logo/               # Logo images
    ├── icons/              # Icon files (SVG/PNG)
    ├── products/           # Product images
    └── banners/            # Banner and hero images
```

## Features

- **Responsive Design**: Mobile-first approach, optimized for all devices
- **Modern UI**: Clean card-based design with smooth animations
- **Interactive Navigation**: Sticky navbar with dropdown categories menu
- **Product Shop**: Filterable product catalog with search functionality
- **Shopping Cart**: Persistent cart using localStorage
- **WhatsApp Integration**: Direct booking and ordering via WhatsApp
- **SEO Optimized**: Proper meta tags and semantic HTML

## Business Information

- **Name**: Mobifix Tech Hub
- **Tagline**: Your One-Stop Tech Shop
- **Location**: Nairobi CBD, Tom Mboya Street, opposite National Archives, Rural-Urban Building Shop C2
- **Phone/WhatsApp**: +254 727 416 640
- **Rating**: 5.0 stars

## Services Offered

- Screen Replacement
- Battery Replacement
- Charging Port Repair
- Software Repair
- Phone Unlocking
- Diagnostics
- Accessories Sales
- Gadget Sales

## Setup Instructions

1. **Download Assets**: Place the following files in the `assets/` folder:
   - Logo image: `assets/logo/logo.png`
   - Icons: `assets/icons/` (whatsapp.svg, facebook.svg, twitter.svg, instagram.svg, etc.)
   - Product images: `assets/products/` (one image per product, e.g., iphone13.jpg)
   - Banner images: `assets/banners/hero-banner.jpg`

2. **Host the Website**: Upload all files to your web hosting service.

3. **Customize Content**: Edit the HTML files to update business information, products, or services as needed.

## Technologies Used

- HTML5
- CSS3 (Vanilla)
- JavaScript (Vanilla)
- Google Fonts (Poppins)
- Google Maps Embed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Customization

### Adding New Products

Edit `js/products.js` and add new objects to the `products` array:

```javascript
{
    id: 17,
    name: "New Product",
    price: 1000,
    category: "Category",
    image: "assets/products/new-product.jpg"
}
```

### Modifying Services

Edit `services.html` to add or modify repair services.

### Social Media Slideshow

The homepage features a dynamic slideshow with social media embeds. You can easily switch between TikTok, Instagram, and YouTube videos by changing simple data attributes in `index.html`.

#### Supported Platforms

- **TikTok**: Video ID (numbers after `/embed/` in URL)
- **Instagram**: Full post URL or post ID
- **YouTube**: Video ID (part after `v=` in URL)

#### How to Switch Platforms

1. **Locate the social embed div** in `index.html`:
   ```html
   <div class="slide fade social-embed" data-platform="tiktok" data-url="7578938682212633864">
   ```

2. **Change the platform** by updating the `data-platform` attribute:
   - `data-platform="tiktok"` (current)
   - `data-platform="instagram"`
   - `data-platform="youtube"`

3. **Update the URL/ID** in the `data-url` attribute:

   **For TikTok:**
   ```html
   data-platform="tiktok" data-url="VIDEO_ID_HERE"
   ```

   **For Instagram:**
   ```html
   data-platform="instagram" data-url="https://www.instagram.com/p/POST_ID/"
   ```
   or just the post ID:
   ```html
   data-platform="instagram" data-url="POST_ID"
   ```

   **For YouTube:**
   ```html
   data-platform="youtube" data-url="VIDEO_ID_HERE"
   ```

#### Examples

**Switch to Instagram:**
```html
<div class="slide fade social-embed" data-platform="instagram" data-url="https://www.instagram.com/p/CxYzAbCdEf/">
```

**Switch to YouTube:**
```html
<div class="slide fade social-embed" data-platform="youtube" data-url="dQw4w9WgXcQ">
```

The JavaScript automatically generates the correct embed code for each platform - no HTML structure changes needed!

### Styling Changes

Modify `css/styles.css` to change colors, fonts, or layout.

### Color Scheme

- Primary: Tech Blue (#007bff)
- Secondary: Dark Gray (#333)
- Accent: Neon Green (#28a745)

## Contact

For support or customization requests, contact via WhatsApp: +254 727 416 640