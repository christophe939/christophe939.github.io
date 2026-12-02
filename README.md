# Site de Click by Chris

Site des clients de **Click by Chris** : dépannage informatique à domicile dans l'Oise (60) et à distance partout en France.

**En ligne :** https://christophe939.github.io

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Page d'accueil : services, tarifs, outil gratuit, formulaire de demande d'aide, contact |
| `mentions-legales.html` | Mentions légales et données personnelles |
| `404.html` | Page affichée pour une adresse qui n'existe pas |
| `assets/site.css` | Polices, animations et effets au survol (la mise en page est dans chaque élément) |
| `assets/site.js` | Envoi du formulaire au relais et bouton « Copier » |
| `assets/` | Logo, icône et capture de l'outil |

## Formulaire de demande d'aide

Le formulaire envoie la demande au relais `https://relais.clickbychris.workers.dev` (code dans le dépôt [ClickByChris-Tools](https://github.com/christophe939/ClickByChris-Tools/tree/main/relais)), qui la poste dans le salon privé des demandes d'aide sur Discord. Le relais n'accepte que l'adresse `https://christophe939.github.io` : si le site change d'adresse, il faut modifier `SITE_ORIGIN` dans le relais.

## Modifier le site

Le site est fait de fichiers HTML simples, sans outil à installer. Après une modification sur la branche `main`, GitHub Pages met le site à jour en une ou deux minutes.

## Respect de la vie privée

Aucun cookie, aucune mesure d'audience, aucune police ni aucun script chargé depuis un autre site.
