# Ayoub Achmaoui — Atlas Noir 2.0 Portfolio

**Build. Secure. Deliver.** Junior Cloud & DevSecOps Engineer | Full-Stack
Developer, based in El Jadida, Morocco, working globally.

- Live: https://portfolio-ayoub-20.vercel.app (EN) · /fr (Français)
- Open to: freelance projects + 3-month PFE internship from 1 April 2027
- Contact: ayoubachmaoui0@gmail.com

## Selected work (proof, with limits)

OmniPay Zero-Trust (Lead CI/CD & Release, 11 configured Jenkins stages,
green build #23, 158 tests) · HYDRAUMAC (business system in production) ·
WA Perfumes (live e-commerce) · COSUMAR (QR attendance) · Ziryab Tec
(2 published sites) · AGDAL IT (pre-creation venture, no clients claimed).

Configured is never presented as executed; pre-creation is never presented
as operating.

## Engineering

Dependency-free static site (HTML/CSS/JS), EN + FR, deployed on Vercel from
GitHub. Security headers via `vercel.json` (CSP, HSTS, nosniff,
Referrer-Policy, Permissions-Policy). GitHub Actions CI: Gitleaks secret
scan, local-link checks, weight budget. WCAG AA target,
`prefers-reduced-motion` respected, existing photo/video assets reused.

## Run locally

```bash
python3 -m http.server 8000
```
