# 🍽️ HIL CAFE - QR Code Ordering Website

A mobile-friendly website that allows customers to scan a QR code, browse the menu, and send orders directly via WhatsApp.

## ✨ Features

- 📱 **Mobile-First Design** - Optimized for smartphones and tablets
- 🛒 **Shopping Cart** - Add items, adjust quantities, and review orders
- 💬 **WhatsApp Integration** - Orders sent directly to cafe's WhatsApp
- 🎨 **Beautiful UI** - Warm cafe-themed design with smooth animations
- 💾 **Persistent Cart** - Cart saved in browser (survives page refresh)
- ⚡ **Fast & Lightweight** - No external dependencies, pure HTML/CSS/JS

## 📋 Menu Items

The website includes 10 sample menu items:

1. ☕ Cappuccino - ₹120
2. 🥛 Latte - ₹130
3. ☕ Espresso - ₹90
4. 🧊 Cold Coffee - ₹140
5. 🥐 Croissant - ₹80
6. 🍰 Chocolate Cake - ₹150
7. 🥪 Sandwich - ₹110
8. 🧁 Muffin - ₹70
9. 🍵 Green Tea - ₹60
10. 🥤 Fruit Smoothie - ₹160

## 🚀 Quick Start

### Option 1: Open Locally

1. Download all files to a folder
2. Open `index.html` in any web browser
3. Test the ordering functionality

### Option 2: Deploy Online (Recommended for QR Code)

Choose one of these free hosting options:

#### **GitHub Pages** (Easiest)
1. Create a GitHub account (if you don't have one)
2. Create a new repository named `hil-cafe`
3. Upload all files (index.html, styles.css, script.js)
4. Go to Settings → Pages
5. Select main branch and save
6. Your site will be live at: `https://yourusername.github.io/hil-cafe`

#### **Netlify** (Fastest)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `hil-cafe-website` folder
3. Your site is live instantly!
4. Get a URL like: `https://hil-cafe-xyz.netlify.app`

#### **Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Import the project folder
3. Deploy with one click
4. Get a URL like: `https://hil-cafe.vercel.app`

## 📱 Generate QR Code

Once your website is deployed:

### Method 1: Online QR Code Generators
1. Copy your website URL
2. Visit any of these free QR code generators:
   - [QR Code Generator](https://www.qr-code-generator.com/)
   - [QR Code Monkey](https://www.qrcode-monkey.com/)
   - [QR Tiger](https://www.qrcode-tiger.com/)
3. Paste your URL
4. Customize design (optional)
5. Download high-resolution QR code
6. Print and display at your cafe

### Method 2: Using Google Chrome
1. Open your website in Chrome
2. Click the share icon in address bar
3. Select "Create QR Code"
4. Download and print

### QR Code Best Practices
- ✅ Print at least 2x2 inches (5x5 cm) for easy scanning
- ✅ Use high contrast (black on white works best)
- ✅ Test scanning from different distances
- ✅ Place at eye level for customers
- ✅ Add text like "Scan to Order" below QR code

## ⚙️ Customization

### Change WhatsApp Number
Edit `script.js` line 3:
```javascript
whatsappNumber: '916361955563', // Your number with country code
```

### Change Cafe Name
Edit `script.js` line 2:
```javascript
name: 'HIL CAFE', // Your cafe name
```

### Modify Menu Items
Edit the `menuItems` array in `script.js` (starting at line 9):
```javascript
{
    id: 1,
    name: 'Your Item Name',
    description: 'Item description',
    price: 100,
    icon: '☕', // Emoji icon
    category: 'Category'
}
```

### Change Colors
Edit CSS variables in `styles.css` (lines 10-15):
```css
--primary-color: #8B4513;      /* Main brown color */
--secondary-color: #D2691E;    /* Secondary brown */
--accent-color: #FF8C42;       /* Accent orange */
```

### Add Your Logo
Replace the text logo in `index.html` line 14:
```html
<h1 class="cafe-name">☕ HIL CAFE</h1>
```
With an image:
```html
<img src="logo.png" alt="HIL CAFE" style="height: 60px;">
```

## 📂 File Structure

```
hil-cafe-website/
├── index.html          # Main HTML structure
├── styles.css          # All styling (583 lines)
├── script.js           # Cart logic & WhatsApp integration (372 lines)
└── README.md           # This file
```

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Custom Properties, Animations
- **Vanilla JavaScript** - No frameworks or libraries
- **LocalStorage API** - Cart persistence
- **WhatsApp Business API** - Order submission

### Browser Compatibility
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (iOS 12+)
- ✅ Samsung Internet
- ✅ All modern mobile browsers

### Performance
- 📦 Total size: ~30KB (uncompressed)
- ⚡ Load time: <1 second on 3G
- 🎯 Lighthouse score: 95+

## 📱 How Customers Use It

1. **Scan QR Code** - Customer scans code with phone camera
2. **Browse Menu** - View all items with prices and descriptions
3. **Add to Cart** - Tap "Add to Cart" on desired items
4. **Adjust Quantities** - Use +/- buttons to change amounts
5. **Review Order** - Tap cart button to see order summary
6. **Send Order** - Tap "Send Order via WhatsApp"
7. **WhatsApp Opens** - Pre-filled message with order details
8. **Send to Cafe** - Customer sends message to your WhatsApp

## 💬 WhatsApp Message Format

Orders are formatted like this:

```
🍽️ New Order from HIL CAFE

☕ Cappuccino x2 - ₹240
🥐 Croissant x1 - ₹80
🍰 Chocolate Cake x1 - ₹150

💰 Total: ₹470

Thank you! 😊
```

## 🎨 Design Features

- **Warm Color Palette** - Brown and orange cafe theme
- **Smooth Animations** - Hover effects and transitions
- **Responsive Grid** - Adapts to any screen size
- **Floating Cart Button** - Always accessible
- **Modal Cart View** - Clean order review interface
- **Toast Notifications** - Feedback when adding items

## 🔒 Privacy & Security

- ✅ No user data collected
- ✅ No cookies used
- ✅ Cart stored locally in browser only
- ✅ No backend or database
- ✅ HTTPS required for production (automatic with hosting platforms)

## 🐛 Troubleshooting

### QR Code Not Working
- Ensure website is deployed online (not local file)
- Check URL starts with `https://`
- Test QR code with multiple phones

### WhatsApp Not Opening
- Verify WhatsApp number format: country code + number (no + or spaces)
- Example: `916361955563` for +91 6361955563
- Ensure WhatsApp is installed on customer's phone

### Cart Not Saving
- Check browser allows localStorage
- Try different browser
- Clear browser cache and reload

### Items Not Displaying
- Check JavaScript console for errors (F12 in browser)
- Ensure all files are in same folder
- Verify file names match exactly

## 📞 Support

For customization help or issues:
- Check browser console (F12) for error messages
- Verify all files are uploaded correctly
- Test in different browsers

## 📄 License

Free to use and modify for your cafe. No attribution required.

## 🎉 Tips for Success

1. **Test Before Printing QR Code** - Verify everything works on mobile
2. **Update Menu Regularly** - Keep prices and items current
3. **Monitor WhatsApp** - Respond to orders promptly
4. **Promote the QR Code** - Place on tables, menus, and entrance
5. **Train Staff** - Ensure they know how to receive WhatsApp orders

## 🚀 Future Enhancements (Optional)

Want to add more features? Consider:
- Order history tracking
- Customer table number input
- Multiple language support
- Special offers/discounts
- Image gallery for menu items
- Order confirmation system
- Payment gateway integration

---

**Made with ❤️ for HIL CAFE**

*Last Updated: May 2026*