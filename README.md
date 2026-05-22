# Personal Website - Visual Storyteller & Designer

A minimal and elegant personal website built with pure HTML and CSS. Perfect for showcasing your visual work and creative projects.

## Folder Structure

```
my-site/
├── index.html              # Homepage
├── assets/
│   └── images/             # Place your images here
├── pages/
│   ├── about.html          # About page
│   └── contact.html        # Contact page
└── README.md               # This file
```

## Getting Started

1. **Open the website** - Simply open `index.html` in your web browser
2. **Customize content** - Replace placeholder text with your actual information:
   - Change "Your Name" throughout all files
   - Update email address and phone number
   - Add your social media links
   - Personalize the descriptions and about sections

## Key Customization Points

### Homepage (index.html)
- **Hero Section**: Update the main headline and description
- **Navigation**: Change "Your Name" to your actual name
- **Featured Work**: Replace placeholder work items with your projects
  - Add titles and categories
  - Update emoji icons or add image paths
- **About Section**: Write your professional bio
- **Contact Links**: Add your real email and social media URLs

### About Page (pages/about.html)
- Add a professional photo by replacing the `.about-image` div with an `<img>` tag
- Update your bio and expertise sections
- Modify the four expertise items to match your actual skills

### Contact Page (pages/contact.html)
- Update email address and phone number
- Add your real social media links
- The contact form is a template - to make it functional, you'll need to:
  - Connect it to an email service (like Formspree, EmailJS, or your own backend)
  - Or use a service like Netlify Forms

## Adding Images

1. Place images in the `assets/images/` folder
2. Reference them in HTML like: `<img src="../assets/images/your-image.jpg" alt="Description">`

### For Featured Work Items
Replace the emoji placeholder with actual images:
```html
<!-- Instead of this: -->
<div class="work-item-image">📸</div>

<!-- Do this: -->
<div class="work-item-image">
    <img src="../assets/images/project1.jpg" alt="Project Title">
</div>
```

Then add this CSS to your style tag:
```css
.work-item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

## Color Scheme

The current design uses an elegant minimal palette:
- **Primary**: #2c2c2c (dark charcoal)
- **Background**: #ffffff (white)
- **Accents**: #f9f9f9 (light gray)

To change colors, search and replace in the CSS sections.

## Typography

The site uses system fonts for fast loading:
- Clean, modern sans-serif stack
- Optimal line-height and letter-spacing for readability
- Carefully sized hierarchy

## Responsive Design

The website is fully responsive and works beautifully on:
- Desktop browsers
- Tablets
- Mobile phones

## Browser Support

Works in all modern browsers:
- Chrome/Edge
- Firefox
- Safari

## Tips for Success

1. **Keep it minimal** - The strength is in simplicity. Don't overcomplicate
2. **Update metadata** - Change the page titles and descriptions in `<title>` and add meta tags
3. **Use high-quality images** - Professional imagery is essential for a design portfolio
4. **Mobile test** - Always check how your content looks on phones
5. **Keep contact info current** - Make sure people can reach you
6. **Add personality** - Customize the copy to reflect your voice and style

## Enhancement Ideas

- Add a dark mode toggle using CSS media queries
- Implement smooth scroll animations
- Add an image gallery with lightbox effect
- Create a blog section
- Add filtering to the work grid
- Implement lazy loading for images

## No Dependencies

This website uses **pure HTML and CSS only** - no frameworks, build tools, or external dependencies needed. Just open the files in a browser!

---

Happy building! Customize to make it truly yours. 🎨
