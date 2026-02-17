# CoreHR Link Fixer 🔗

A lightweight Chrome Extension that fixes a major usability issue on CoreHR recruitment portals (used by universities like UCC, University of Galway, and others).

## 🚫 The Problem

CoreHR websites use complex, hidden form submissions to navigate.

- The URL in your browser bar never changes when you click on a job.
- If you copy the URL and send it to someone (or bookmark it), it breaks and shows an **XML Error Page**.
- It is impossible to share a direct link to a specific job vacancy.

## ✅ The Solution

This extension automatically detects job listings and adds a **"Copy Link"** button that generates a permanent, working URL for any specific job.

## ✨ Features

- **Search Results Page:** Adds a blue "Copy Link" button next to every job title.
- **Job Detail Page:** Adds a "Copy Shareable Link" button directly to the job header.
- **Smart Detection:** Works even if the website layout changes (e.g., missing titles) by finding the internal Job ID hidden in the page code.
- **Multi-Portal Support:** Automatically detects if you are on UCC, Galway, or other CoreHR systems.

## 📥 How to Install

Since this is a custom tool and not on the Chrome Web Store, you need to install it manually (it takes 30 seconds):

1. **Prepare the Folder:**

- Make sure you have a folder named `corehr-fixer` on your computer.
- Ensure it contains the 3 required files: `manifest.json`, `content.js`, and `styles.css`.

2. **Open Chrome Extensions:**

- Type `chrome://extensions` into your browser address bar and press Enter.
- **Enable Developer Mode** by clicking the toggle switch in the top-right corner.

3. **Load the Extension:**

- Click the **"Load unpacked"** button in the top-left corner.
- Select your `corehr-fixer` folder.

4. **Done!**

- Go to any CoreHR job portal (e.g., UCC or Galway).
- You will now see **Copy Link** buttons appear next to jobs.

## 🛠️ Technical Details

The extension works by extracting the `p_recruitment_id` (Job ID) and the `p_company` (Company ID) from the page source and constructing a standard GET request URL that the server accepts, bypassing the need for temporary session cookies.

**Standard generated link format:**

```
https://my.corehr.com/pls/[PORTAL]/erq_jobspec_version_4.display_form?p_company=[ID]&p_internal_external=E&p_recruitment_id=[JOB_ID]&p_display_apply_ind=Y&p_refresh_search=Y

```
