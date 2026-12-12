CAST BY PRISITA WEBSITE
=======================

FILES
- index.html: page structure and website content
- style.css: colours, layout and responsive design
- script.js: products, filters, shopping bag and WhatsApp order messages

RUN IT ON YOUR COMPUTER
1. Extract this ZIP file.
2. Open the folder.
3. Double-click index.html. It should open in your browser.
   For a better local development workflow, open the folder in Visual Studio Code
   and use the "Live Server" extension.

FIRST REQUIRED EDIT: YOUR WHATSAPP NUMBER
1. Open script.js in a text editor.
2. At the top, find:
   const WHATSAPP_NUMBER = "91XXXXXXXXXX";
3. Replace it with your number in international format, without + or spaces.
   Example format for India: 919876543210
4. Save the file.

ADD YOUR REAL PRODUCTS
In script.js, edit the products array. Each product has:
- id: a unique number
- name: product name
- category: Candles, Wax Melts, or Home Decor
- price: price in rupees (number only)
- tag: short label
- description: short product description
- image: direct image URL

The current products, prices and photos are placeholders. Replace them before launch.
Use product photos you own or have permission to use. For best results, upload
optimised product photos to your website hosting and use their image URLs.

EDIT BRAND CONTENT
Open index.html to update the About section, delivery/custom-order wording,
Instagram link and contact details. Search for "Cast By Prisita".

PUBLISHING
A simple static website like this can be hosted on Netlify or GitHub Pages.
You can connect a domain you purchase from a domain registrar. A custom domain
usually has a yearly renewal fee; hosting can be free on suitable plans.
You will need to follow the hosting provider's domain/DNS instructions.

IMPORTANT LIMITATIONS
- This first version sends the order details to WhatsApp. It does not collect
  online payments or store orders in a database.
- The customer must send the WhatsApp message to complete the enquiry/order.
- Delivery charges, availability and final confirmation are handled by you.
- Before launch, test the website on a phone and place a test WhatsApp enquiry.
