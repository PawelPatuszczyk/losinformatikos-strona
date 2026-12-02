# Los Informatikos — strona statyczna (HTML + CSS + JS)

Brak kroku budowania. Cloudflare Pages serwuje pliki bezpośrednio.

## 1. Repozytorium GitHub
1. Na github.com kliknij **New repository** → nazwa np. `los-informatikos` → **Create**.
2. W folderze projektu:
```bash
git init && git add . && git commit -m "Pierwsza wersja strony"
git branch -M main
git remote add origin https://github.com/TWOJ_LOGIN/los-informatikos.git
git push -u origin main
```

## 2. Cloudflare Pages
1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → wybierz repozytorium.
2. Production branch: `main`. **Build command:** puste. **Build output directory:** `/` (lub puste — katalog główny).
3. **Save and Deploy.** Każdy push do `main` wdraża stronę, inne gałęzie dostają adresy podglądowe `*.pages.dev`.
4. `404.html` i nagłówki z `_headers` Cloudflare stosuje automatycznie.

## 3. Domena losinformatikos.pl i HTTPS
1. Projekt Pages → **Custom domains** → **Set up a custom domain** → `losinformatikos.pl` (potem tak samo `www.losinformatikos.pl`).
2. Najprościej: dodaj domenę do Cloudflare (**Add a site**) i u rejestratora zmień serwery nazw (NS) na wskazane przez Cloudflare. Rekordy DNS zostaną utworzone automatycznie.
3. Bez przeniesienia NS działa tylko subdomena: rekord `CNAME  www → NAZWA-PROJEKTU.pages.dev`. Domena główna (apex) wymaga DNS w Cloudflare.
4. Certyfikat SSL/TLS wystawia się automatycznie (zwykle kilka minut). W **SSL/TLS → Edge Certificates** włącz **Always Use HTTPS**.

## 4. Formularz kontaktowy (Formspree)
1. Załóż konto na formspree.io → **New Form** → podaj `kontakt@losinformatikos.pl` jako adres odbiorczy i potwierdź go z maila.
2. Skopiuj adres formularza (`https://formspree.io/f/xxxxxxxx`).
3. W pliku `js/main.js` podmień stałą `FORM_ENDPOINT`. To publiczny identyfikator, nie klucz prywatny — żadnych sekretów w repozytorium nie ma.
4. W ustawieniach Formspree dodaj domenę `losinformatikos.pl` do dozwolonych. Ochrona przed spamem: pole honeypot (`_gotcha`) oraz filtry Formspree.
Dopóki `TWOJ_ID_FORMULARZA` nie zostanie podmienione, formularz pokaże komunikat o braku konfiguracji.

## 5. Aktualizacje
Edytuj pliki → `git add . && git commit -m "opis zmiany" && git push` → Cloudflare wdroży zmiany automatycznie. Ceny i treści cennika są w `js/main.js` (obiekt `D`).

## Struktura
`index.html` · `404.html` · `robots.txt` · `sitemap.xml` · `_headers` · `css/style.css` · `js/main.js` · `assets/images/`
