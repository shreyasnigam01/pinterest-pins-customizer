# Installation and Setup Guide

This guide explains how to install and run the Pinterest Pins Studio application locally on your computer.

---

## 📋 Prerequisites

To run this application, you only need one of the following:

1.  **Python 3** (pre-installed on macOS and Linux, available for Windows).
    *or*
2.  **Node.js** (npm).

*Note: You do NOT need a web server host, databases, or complex configurations. The app runs fully on the client side.*

---

## 🚀 Step-by-Step Setup

### Step 1: Download/Clone the Files
Open your terminal (macOS/Linux) or Command Prompt (Windows) and run:
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```
*(Alternatively, download the ZIP archive from GitHub and extract it to a folder.)*

### Step 2: Start the Local HTTP Server

> [!IMPORTANT]
> **Why is a local server required?**
> Browsers block rendering local images onto canvas elements when opening files directly from the hard drive (e.g. double-clicking `index.html` resulting in a `file://` URL). This security restriction (canvas-tainting) causes downloaded pin images to be blank. Serving the app over `http://localhost` resolves this.

Choose **one** of the options below to run the server:

#### Option A: Using Python (Recommended)
Open your terminal in the project directory and run:
```bash
python3 -m http.server 8080
```

#### Option B: Using Node.js (http-server)
Open your terminal in the project directory and run:
```bash
npx http-server -p 8080
```

---

## 💻 Accessing the Application

1.  Open your web browser (Chrome, Safari, Edge, or Firefox).
2.  Navigate to:
    ```text
    http://localhost:8080
    ```
3.  The interactive board editor will open!

---

## 🎨 How to Use the Studio

1.  **Add a Template:** Click **"Add New Pin"** in the top action header.
2.  **Select Caption Ideas:** Click the **"Ideas Library"** tab in the sidebar and choose a suggested headline (Travel, Career, Lifestyle) to copy the text layout.
3.  **Upload Images:** Go to the **"Content"** tab, click **"Choose File"** under the image slots, and upload your own photos.
4.  **Tweak the Design:** Go to **"Design & Presets"** to select a color theme (like *Terracotta & Sand*) or set custom colors and adjust fonts.
5.  **Export PNG:** Click **"Download"** on the card to export the pin at a high-resolution **`1000px x 1500px`** PNG.
