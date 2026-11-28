# Handover

Baseline: Git archive ef5badf4755492fda1f5844758a24221a75cbea2. Repository https://github.com/georgebusby/palesignal.uk.git; main branch. Static HTML/CSS, assets and netlify.toml. Live domain https://palesignal.uk; Netlify hosting, GoDaddy DNS, Zoho EU email.

Email tested both directions; Gmail showed SPF, DKIM and DMARC PASS. Existing DMARC quarantine policy retained. HTTPS certificate provisioned previously; live browser confirmation outstanding.

This v0.1 package changes headline and contact link, lightly adjusts hero typography, and adds project documentation. Existing logo, favicon, orbit and Netlify configuration retained. No live deployment performed. Square mark, visual review and individual mix integration pending.

Before editing: git pull origin main. Preview locally with python3 -m http.server 8000. Review git diff and git status; commit and push when approved. Never replace .git or change DNS as part of a website copy update.
