# Website photographs

The public website expects one JPEG per slot in this folder (hero.jpg, about.jpg, study-phone.jpg, trainer.jpg,
group-study.jpg, cta.jpg, login.jpg, prog-business.jpg, prog-marketing.jpg, prog-accounting.jpg, prog-office.jpg,
banner-admissions.jpg, banner-support.jpg). Until a file exists, that spot shows a plain green-blue panel.

Rules for every photo: a real photograph (never AI-generated), showing Black people (the college is in Kenya),
an open licence, and photographer credit recorded in credits.json (the site footer shows it under "Photo credits").

Get them with scripts/fetch_site_photos.py (see the top of that file), or drop your own JPEGs here
(about 2000px wide for hero/cta/banners, 1000-1400px for the rest) and add credits to credits.json.
The `_candidates/` folder is scratch space and is git-ignored.
