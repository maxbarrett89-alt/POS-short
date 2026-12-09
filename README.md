# POS Short: Art Sale Register

A passcode-locked checkout app for Short Center art sales. Live at **https://maxbarrett89-alt.github.io/POS-short/**

## What it does
- **Scans** labels with a USB or Bluetooth barcode scanner, or with the phone or tablet camera (tap **Camera** and allow access).
- **Fills in** the artist, Short Center role and price from the Catalog tab of your Google Sheet. Pieces with no label can be added by typing the artist and price.
- **Warns** if a piece is already in the sale or was already sold.
- **Takes payment** by cash (with change), card, Venmo, Zelle, Cash App or other.
- **Customer receipts:** print (80 mm receipt printers or regular paper), email, text or copy. Past receipts can be reopened from the Sales tab.
- **Artist totals:** pieces sold, sales and payout per artist, with an optional percentage the organization keeps.
- **Exports** every piece sold (CSV), artist payouts (CSV) and a full backup.
- **Automatic online backup** to a private Google Sheet. Sales wait on the device when offline and send when the internet returns.
- **Passcode lock.** The passcode is set only in the Google Apps Script, never in this repo.

## Setup
1. **Backup and passcode:** follow [BACKUP-SETUP.md](BACKUP-SETUP.md).
2. **Catalog:** add your pieces to the **Catalog** tab of the backup Google Sheet. The register loads it automatically each time it unlocks; tap **Setup → Load catalog from Google** to refresh during a sale. Loading a CSV file still works too.
3. **Sale settings:** in **Setup**, fill in the sale name, tax, and receipt header and footer.

## Files
- `index.html`: the register
- `Code.gs`: Google Apps Script for the online backup and passcode check
- `BACKUP-SETUP.md`: setup steps

Labels and barcodes are made with the companion app, [Art Label Studio](https://maxbarrett89-alt.github.io/art-label-studio/).
