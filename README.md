# Portfolio Ayoub Achmaoui — 20/20

**Build. Secure. Deliver.** — Dossier de preuves professionnelles d'Ayoub Achmaoui,
étudiant Bachelor CSTC (Cybersécurité & Technologies Cloud), EST Sidi Bennour, El Jadida.

> Construire des systèmes qui marchent. Puis les sécuriser.

- Site : https://portfolio-ayoub-20.vercel.app
- Stage PFE : 3 mois dès le 1er avril 2027 (Maroc ou remote)
- Contact : ayoubachmaoui0@gmail.com

## Projets documentés

1. **OmniPay Zero-Trust** — Lead CI/CD & Release, pipeline Jenkins 11 étapes configurées, build #23 vert, 158 tests.
2. **AGDAL IT** — projet entrepreneurial en pré-création (aucun client revendiqué).
3. **Ziryab Tec** — stage mai–juin 2026, 2 sites publiés.
4. **HYDRAUMAC** — stage juin–juillet 2026, système stock/parc machines en production.
5. **WA Perfumes** — e-commerce mobile-first en ligne.
6. **COSUMAR Sidi Bennour** — stage août 2025, pointage QR.

Chaque fiche distingue présentation, rôle exact, architecture, preuves,
résultats **et limites**, accès. Rien de configuré n'est présenté comme exécuté.

## Technique

Site statique sans dépendances (HTML/CSS/JS), déployé sur Vercel.
En-têtes de sécurité via `vercel.json` (CSP, HSTS, nosniff, Referrer-Policy,
Permissions-Policy). CI GitHub Actions : scan de secrets Gitleaks,
contrôle des liens locaux, budget de poids.

## Lancer en local

```bash
python3 -m http.server 8000
# http://localhost:8000
```
