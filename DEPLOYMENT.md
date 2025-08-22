# 🚀 Deployment Guide

This guide will walk you through deploying your City Map Guide to the web so people can access it by scanning your QR code.

## 🌐 Option 1: GitHub Pages (Recommended - Free)

### Step 1: Create a GitHub Account
If you don't have one, go to [github.com](https://github.com) and sign up.

### Step 2: Create a New Repository
1. Click the "+" icon in the top right corner
2. Select "New repository"
3. Name it something like `city-map-guide` or `my-city-tour`
4. Make it **Public** (required for free hosting)
5. Don't initialize with README (we already have one)
6. Click "Create repository"

### Step 3: Upload Your Files
1. In your new repository, click "uploading an existing file"
2. Drag and drop these files from your computer:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
   - Your `images/`, `audio/`, and `videos/` folders
3. Add a commit message like "Initial upload of city map guide"
4. Click "Commit changes"

### Step 4: Enable GitHub Pages
1. Go to your repository's **Settings** tab
2. Scroll down to **Pages** section (on the left sidebar)
3. Under **Source**, select "Deploy from a branch"
4. Choose **main** branch
5. Click **Save**

### Step 5: Get Your URL
Your site will be available at:
```
https://yourusername.github.io/repository-name
```

For example: `https://johnsmith.github.io/city-map-guide`

**Note**: It may take a few minutes for your site to become available.

---

## 🌐 Option 2: Netlify (Free, Drag & Drop)

### Step 1: Go to Netlify
Visit [netlify.com](https://netlify.com) and sign up (you can use your GitHub account).

### Step 2: Deploy Your Site
1. Click "New site from Git" or "Add new site"
2. Choose "Deploy manually"
3. Drag your entire project folder to the deployment area
4. Wait for upload to complete

### Step 3: Get Your URL
Netlify will give you a random URL like `https://amazing-name-123.netlify.app`
You can customize this in the site settings.

---

## 🌐 Option 3: Vercel (Free, GitHub Integration)

### Step 1: Connect to Vercel
1. Go to [vercel.com](vercel.com)
2. Sign up with your GitHub account
3. Click "New Project"

### Step 2: Import Your Repository
1. Select your GitHub repository
2. Vercel will automatically detect it's a static site
3. Click "Deploy"

### Step 3: Get Your URL
Vercel will give you a URL like `https://your-project.vercel.app`

---

## 📱 Setting Up Your QR Code

### Step 1: Generate QR Code
1. Go to [qr-code-generator.com](https://www.qr-code-generator.com/)
2. Enter your website URL (e.g., `https://yourusername.github.io/city-map-guide`)
3. Download the QR code image

### Step 2: Add to Your Map
1. Print the QR code (recommended size: 2-3 inches)
2. Glue or tape it to your hand-drawn map
3. Make sure it's clearly visible and not covered

### Step 3: Test Everything
1. Scan the QR code with your phone
2. Make sure it opens your website
3. Test clicking on different markers
4. Verify all your media files load correctly

---

## 🔄 Updating Your Site

### GitHub Pages
1. Edit your files locally
2. Upload the updated files to GitHub
3. Your site updates automatically within a few minutes

### Netlify
1. Edit your files locally
2. Drag the updated folder to Netlify again
3. Or connect your GitHub for automatic updates

### Vercel
1. Edit your files locally
2. Push changes to GitHub
3. Vercel automatically redeploys

---

## 🚨 Common Issues & Solutions

### Site Not Loading
- **Problem**: GitHub Pages shows 404 error
- **Solution**: Make sure your repository is public and you've enabled Pages in settings

### Images Not Showing
- **Problem**: Broken image links
- **Solution**: Check that image files are in the correct folders and paths match exactly

### QR Code Not Working
- **Problem**: QR code scans but doesn't open the right page
- **Solution**: Verify the URL in your QR code generator matches your actual site URL

### Slow Loading
- **Problem**: Site takes a long time to load
- **Solution**: Optimize your images (compress them) and keep video files under 10MB

---

## ✅ Final Checklist

Before sharing your map:

- [ ] Website loads correctly
- [ ] All 12 markers are clickable
- [ ] Content displays for each marker
- [ ] Images load properly
- [ ] Audio/video files play
- [ ] External links work
- [ ] QR code scans and opens the site
- [ ] Site works on both desktop and mobile
- [ ] Test with different browsers

---

## 🎉 You're Live!

Your City Map Guide is now accessible to anyone who scans the QR code on your hand-drawn map. They can explore each location with rich multimedia content, making your map come alive in the digital world!

**Pro Tip**: Consider adding a small note near your QR code that says "Scan to explore locations" to make it clear what visitors should do.
