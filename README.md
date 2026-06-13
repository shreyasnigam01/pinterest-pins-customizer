# Pinterest Pins Customizer & Showcase

A lightweight, premium, interactive web application designed to showcase, edit, and download high-resolution Pinterest Pins. Built in strict accordance with Pinterest design principles and Simple Pin Media guidelines.

This application includes a custom-coded replica of the cream, gold, and dark-green geometric design template, featuring dynamic shapes, overlapping cards, and inset image layouts.

---

## 🚀 Key Features

*   **Dynamic Board Manager:** Add new custom pin templates or delete existing pins in real-time. Create as many pins as you need!
*   **Ideas Library:** A built-in repository of click-to-apply title and caption suggestions categorized under Travel, Career, and Lifestyle niches to jumpstart design creativity.
*   **Preset Color Themes:** Instantly apply designer-made palettes like *Forest Green & Gold*, *Terracotta & Sand*, *Charcoal & Crimson*, or *Dusty Plum & Lavender* with a single click.
*   **Pinterest-Optimized Dimensions:** Previews templates in a strict **2:3 aspect ratio** (320x480px) and exports them in high-definition (**1000 x 1500 pixels**).
*   **Live Customizer Console:**
    *   **Content Editor:** Customize the top title (default `ASSIGNMENT`), main headings, handwriting script subtitles, descriptions, and handles.
    *   **Image Uploader:** Upload custom image files directly from your device to replace the default main photos and left/right inset squares.
    *   **Custom Colors:** Change primary (shapes/cards), secondary (accents/script), and canvas background colors dynamically.
    *   **Typography:** Choose Google Fonts (Outfit, Playfair, Inter, Dancing Script, Caveat, Sacramento) and adjust sizes.
*   **Safe Zone Layout:** Forces labels and branding away from the bottom-right corner to protect designs from Pinterest Lens button occlusion.
*   **Sequential Batch Exports:** Download all pins at once with built-in sequential browser download triggers.

---

## 📂 Project Structure

```
PINS/
├── index.html       # Application interface and customization console
├── style.css        # Responsive layouts, geometric shapes, and 3.125x export rules
├── app.js           # Live data binding, state management, and high-res export engine
├── assets/          # Generated high-resolution background and inset images
│   ├── college_aftermath_bg.png
│   ├── rajasthan_jaipur_bg.png
│   ├── rajasthan_jaisalmer_bg.png
│   ├── college_inset_1.png
│   ├── college_inset_2.png
│   └── jaipur_inset_1.png
└── README.md        # Project documentation
```

---

## ⚙️ Running the Project Locally

Because browser security policies block local image rendering on canvas elements (`file://` protocols), **this application must be run on a local HTTP server**.

### Option 1: Python HTTP Server (Easiest)
If you have Python installed, open your terminal in the project directory and run:
```bash
python3 -m http.server 8080
```
Then, open your browser and navigate to:
`http://localhost:8080`

### Option 2: Node.js http-server
If you prefer Node.js, install and run `http-server` globally or via `npx`:
```bash
npx http-server -p 8080
```
Then, open your browser and navigate to:
`http://localhost:8080`

---

## 🎨 How to Use

1.  **Select a Pin:** Click **"Edit Content"** on any pin in the grid or select it from the dropdown in the sidebar.
2.  **Edit Content:** Type your desired title, script subtitle, descriptive paragraph, and handle.
3.  **Adjust Design:** Navigate to the **"Theme & Design"** tab to tweak primary/secondary colors, background, and fonts.
4.  **Export:**
    *   Click **"Download Selected"** (or **"Download PNG"** on the card) to export a single pin.
    *   Click **"Download All 3 Pins"** to save all templates in one go.

---

## 🛠️ Built With

*   **HTML5 & CSS3** - Custom geometric layouts, flexboxes, and variables.
*   **Vanilla JavaScript (ES6)** - Client-side state tracking and input binding.
*   **html2canvas** - Client-side vector scaling and image export.
*   **Google Fonts** - *Outfit* (Modern Sans), *Playfair Display* (Editorial Serif), *Dancing Script* & *Caveat* (Accent Cursives).
*   **FontAwesome Icons** - Vector action symbols.
