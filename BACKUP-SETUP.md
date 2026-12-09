# Set up the register passcode and online backup (about 5 minutes)

The Art Sale Register is locked with a passcode, and it sends every sale to a Google Sheet as it happens. You only need to set this up once.

## 1. Make the sheet
1. Go to sheets.google.com and create a blank spreadsheet. Name it something like **Art Sale – Sales Backup**.

## 2. Add the script
1. In that sheet, open **Extensions → Apps Script**.
2. Delete everything in the editor, then paste in the full contents of [`Code.gs`](Code.gs).
3. Near the top, change `const PASSCODE = 'change-this-code';` to your own passcode, for example `const PASSCODE = 'sunflower2026';`. Keep the quote marks.
4. Click the **Save** icon.

## 3. Deploy it as a web app
1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**. The register needs this to reach the script, but the script rejects anything sent without your passcode. It can only add sales rows to this one sheet, and nobody can read the sheet through it.
5. Click **Deploy**. Google will ask you to authorize: choose your account, click **Advanced → Go to (project name)**, then **Allow**.
6. Copy the **Web app URL**. It starts with `https://script.google.com/macros/s/` and ends with `/exec`.

## 4. Unlock the register
1. Open the register. On a new device, it asks for the web app URL and the passcode. Paste the URL, type the passcode and tap **Unlock**.
2. Go to **Setup**, give this device a name such as **Register 1**, then tap **Send test row**. A test row should appear in a new **Sales** tab in your sheet. Delete it.

## How the lock works
- A device stays unlocked for 12 hours, or until someone taps **Lock** at the top.
- With no internet, a device can still unlock using the passcode it last unlocked with. Sales wait and send once it's back online.
- **To change the passcode:** edit `PASSCODE` in the script, save, then **Deploy → Manage deployments → Edit → New version**. Each register asks for the new passcode the next time it sends a sale, and nothing is lost.
- **Only share the passcode with people running the register.** Your Google Sheet stays private either way: only people you share it with in Google can open it.

The top of the register now shows **☁ Backed up**, or **☁ 2 waiting to back up** while it's offline. Waiting sales send themselves when the internet comes back.

## Notes
- **The catalog:** the register reads the **Catalog** tab of this same sheet (SKU, Title / description, Artist, Short Center role, Asking price and so on). Fill in Item #, Type and Medium, and the SKU column builds itself.
- **Updating the script:** after pasting a newer Code.gs, save, then **Deploy → Manage deployments → Edit → Version: New version → Deploy**. The URL stays the same.
- **More than one device:** use the same URL on each, with a different register name on each.
- **Voids:** a voided sale adds rows marked **Voided**. Restoring it adds rows marked **Restored**. The original rows stay, so you have a full history.
- **Sales from before you set this up:** tap **Send all past sales**. Sales already in the sheet are skipped.
- **Changing the script later:** use **Deploy → Manage deployments → Edit → New version**, so the URL stays the same.
- **Where it works:** backup works in the GitHub Pages version of the register, not inside Claude.
