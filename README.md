# Tech.Care Patient Dashboard

This is a small front-end project built for the Coalition Technologies skills test. It recreates the patient dashboard layout from the provided design and loads patient data from the Coalition Technologies Patient Data API.

## What It Does

- Fetches patient data from the API using Basic Auth
- Shows only Jessica Taylor’s information
- Renders the diagnosis history chart with Chart.js
- Displays the diagnostic list and lab results
- Keeps the layout responsive for desktop and smaller screens

## Files

- `index.html` - main page structure
- `styles.css` - layout and visual styling
- `script.js` - API fetch logic and UI rendering

## How To Run It Locally

You need to serve the folder through a local web server. Do not open `index.html` directly in the browser.

From the `test` folder:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

## What To Check

- The page loads without errors
- Jessica Taylor is shown as the selected patient
- The blood pressure chart renders
- The profile, diagnosis list, and lab results populate from the API

## Notes

- The API credentials are set in the front-end request as requested for this test.
- If the data does not appear, check the browser console and network tab first.
- The project is intentionally kept simple so it can be reviewed easily as a single-page submission.
