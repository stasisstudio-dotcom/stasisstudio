# STASIS STUDIO website

A responsive static website for STASIS STUDIO. It is built with HTML, CSS and vanilla JavaScript; there is no paid website builder or monthly software dependency in the code.

## Files
- `index.html` — website, service packages, pricing, enquiry form
- `styles.css` — responsive visual design
- `script.js` — navigation, pricing tabs, package-to-enquiry selection
- `thank-you.html` — form confirmation page
- `assets/` — selected work images extracted from your supplied portfolio PDF
- `netlify.toml` — Netlify publish configuration

## Before publishing

### 1. Check your public contact details
The website currently displays `satakshi2@gmail.com` and the LinkedIn URL taken from the resume you supplied. Change these in `index.html` if you want different business contact details.

### 2. Activate the enquiry form
The project enquiry form is configured for Netlify Forms (`data-netlify="true"`). To activate it:
1. Create a free account at https://www.netlify.com/
2. Open **Add new site → Deploy manually** (or drag and drop the unzipped website folder into Netlify's deploy area).
3. After deployment, open the site dashboard and check **Forms**. Submit a test enquiry from the live website and confirm it appears in Forms.
4. Configure form email notifications in the Netlify site settings so you receive an alert when a new enquiry arrives.

Netlify's free plan has usage limits. Check the current plan and form usage before relying on it for high-volume enquiries.

### 3. Activate consultation bookings (optional)
The website has a consultation button, but it is not connected to a calendar yet. This is intentional: no booking account has been created or authorised on your behalf.
1. Create a free individual account at https://cal.com/
2. Connect the calendar(s) you actually use (Google Calendar, Outlook, Apple Calendar, etc.).
3. Create an event type such as **15-minute Project Introduction** and set your available hours, buffers and minimum notice.
4. Copy its public booking URL.
5. Open `script.js` and replace the empty value in `const CALCOM_URL = '';` with your URL, e.g. `const CALCOM_URL = 'https://cal.com/your-handle/intro-call';`
6. Re-upload/redeploy the folder.

Cal.com can check connected calendars for conflicts. This consultation calendar prevents overlapping consultation bookings; it does not reserve your project production dates. Confirm production dates yourself only after approving the scope and receiving the agreed advance.

## Publish for free
- Netlify: https://www.netlify.com/
- GitHub Pages: https://pages.github.com/ (requires a public repository for free use on GitHub Free)

A free Netlify subdomain is provided. A custom `.com` domain is optional and is usually an annual purchase, not a monthly website-builder fee.

## Editing
You do not need to edit code to use the website once published. If you want to change wording, prices, links or deliverables later, ask for the change and the relevant files can be updated. For self-editing, use any plain text editor; edit `index.html` for content and `styles.css` for appearance.

## Business notes
- All listed prices are indicative starting prices in INR.
- Monthly social plans are recurring monthly design retainers, not social media management.
- Submitting an enquiry does not confirm a project or reserve a date.
- A project slot is confirmed only after scope approval and the agreed advance payment.
- Printing, fabrication, paid assets, copywriting, posting and other out-of-scope services are separate unless written into a quote.
