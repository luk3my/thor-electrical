# Hosting Thor Electrical (Statamic demo)

This site runs on **Statamic Core** with flat-file content. The public site and Control Panel share one Laravel app.

| URL | Purpose |
|-----|---------|
| `/` | Public home page |
| `/cp` | Statamic Control Panel (edit content) |

## devtrak.online (subdomain recommended)

Use a **subdomain** for this demo so it stays separate from anything else on `devtrak.online`:

| Option | URL | Good for |
|--------|-----|----------|
| **Recommended** | `thor.devtrak.online` | Clear, client-friendly demo |
| Alternative | `demo.devtrak.online` | Generic staging/demo slot |

**DNS (DigitalOcean → Networking → Domains, or your registrar):**

| Type | Host | Value |
|------|------|-------|
| A | `thor` | Your droplet IP |
| A | `www.thor` | Optional — only if you want `www.thor.devtrak.online` |

Then set on the server:

```env
APP_URL=https://thor.devtrak.online
BLOCK_SEARCH_ENGINES=true
```

Nginx `server_name`:

```nginx
server_name thor.devtrak.online;
```

SSL:

```bash
sudo certbot --nginx -d thor.devtrak.online
```

Using the **root domain** (`devtrak.online`) works too, but a subdomain keeps the demo isolated if you use the main domain for something else later.

### Keep it off Google

Set in production `.env`:

```env
BLOCK_SEARCH_ENGINES=true
```

That enables three layers:

1. **`robots.txt`** — `Disallow: /` for all crawlers  
2. **`<meta name="robots" content="noindex, nofollow">`** on every page  
3. **`X-Robots-Tag: noindex, nofollow`** HTTP header  

This tells search engines not to index the site. It is not a password — anyone with the URL can still visit. For a private demo, add HTTP basic auth in Nginx (optional; see below).

After changing `.env`:

```bash
php artisan config:cache
```

To allow indexing later (real launch), set `BLOCK_SEARCH_ENGINES=false` and re-cache config.

**Optional: password-protect the whole site** (Nginx):

```nginx
auth_basic "Demo";
auth_basic_user_file /etc/nginx/.htpasswd;
```

Create credentials: `sudo apt install apache2-utils && sudo htpasswd -c /etc/nginx/.htpasswd demo`

## Local demo

```bash
composer install
cp .env.example .env   # if you don't have .env yet
php artisan key:generate
php artisan serve
```

Open **http://127.0.0.1:8000** (site) and **http://127.0.0.1:8000/cp** (admin).

Sign in with your Statamic user. Create one with:

```bash
php please make:user
```

## What you can edit in the CP

- **Pages → Home** — hero, about, services, testimonial, gallery, and CTA sections (tabbed fields).
- **Globals → Business** — company name, phone, email, address, footer copy, header button.
- **Assets** — images in `/public/images` (hero, about, gallery, etc.).

After editing, changes appear on the live site immediately (no rebuild required).

## DigitalOcean droplet (step by step)

These steps assume **Ubuntu 24.04** on a fresh droplet. Replace `your-domain.com` and the repo URL with your values.

### Before you SSH in

1. **Push your code** — the CP-editable blueprints/globals need to be on GitHub before you clone on the server. Merge/push your branch, or deploy from the branch directly:
   ```bash
   git push -u origin cursor/thor-electrical-antlers-site
   ```
2. **DNS** — in DigitalOcean (or your registrar), add an **A record** pointing `your-domain.com` (and optionally `www`) to the droplet’s public IP.
3. **SSH** — use the root password or SSH key from the DO control panel:
   ```bash
   ssh root@YOUR_DROPLET_IP
   ```

### 1. Create a deploy user (recommended)

```bash
adduser deploy
usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy
```

Log in as `deploy` for the rest:

```bash
ssh deploy@YOUR_DROPLET_IP
```

### 2. Install the stack

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx sqlite3 git unzip curl software-properties-common

# PHP 8.3
sudo add-apt-repository ppa:ondrej/php -y
sudo apt update
sudo apt install -y php8.3-fpm php8.3-cli php8.3-sqlite3 php8.3-mbstring php8.3-xml \
  php8.3-curl php8.3-zip php8.3-bcmath php8.3-intl php8.3-gd

# Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
```

### 3. Clone and configure the app

```bash
sudo mkdir -p /var/www
sudo chown deploy:deploy /var/www
cd /var/www
git clone https://github.com/luk3my/thor-electrical.git
cd thor-electrical
git checkout cursor/thor-electrical-antlers-site   # or main after merge

composer install --no-dev --optimize-autoloader
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
```

Edit production `.env`:

```bash
nano .env
```

Set at minimum:

```env
APP_NAME="Thor Electrical"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-domain.com

DB_CONNECTION=sqlite
STATAMIC_PRO_ENABLED=false
```

### 4. Permissions

Statamic must write to `content/` when you save in the CP:

```bash
sudo chown -R www-data:www-data storage bootstrap/cache content database
sudo chmod -R 775 storage bootstrap/cache content database
sudo usermod -aG www-data deploy   # so you can deploy/git pull as deploy
```

Log out and back in if you added yourself to `www-data`.

### 5. Nginx site config

```bash
sudo nano /etc/nginx/sites-available/thor-electrical
```

Paste (replace domain):

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name your-domain.com www.your-domain.com;
    root /var/www/thor-electrical/public;

    index index.php;
    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.3-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        fastcgi_hide_header X-Powered-By;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/thor-electrical /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

### 6. HTTPS (Let’s Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

Certbot updates the Nginx config for SSL automatically.

### 7. Laravel / Statamic optimize

```bash
cd /var/www/thor-electrical
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan statamic:stache:warm
```

### 8. Control Panel login

Your repo includes a Statamic user file. Either sign in with that account, or create a fresh production admin:

```bash
php please make:user
```

Then visit **https://your-domain.com/cp**.

### 9. Firewall

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### Updating after changes

```bash
cd /var/www/thor-electrical
git pull
composer install --no-dev --optimize-autoloader
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan statamic:stache:clear
php artisan statamic:stache:warm
```

### Troubleshooting

| Problem | Fix |
|---------|-----|
| 502 Bad Gateway | `sudo systemctl status php8.3-fpm` — restart if needed |
| CP saves don’t stick | Check `content/` is owned by `www-data` and writable |
| Mixed content / wrong URLs | Set `APP_URL` to `https://your-domain.com`, then `php artisan config:cache` |
| Blank page | Temporarily set `APP_DEBUG=true`, check `storage/logs/laravel.log` |

---

## Production deploy (VPS / Forge / Ploi)

Statamic recommends a VPS with **PHP 8.3+**, **Composer**, and **Nginx** or **Apache** pointing at the `public/` directory.

### 1. Server requirements

- PHP 8.3+ with extensions: `bcmath`, `ctype`, `curl`, `dom`, `fileinfo`, `json`, `mbstring`, `openssl`, `pdo`, `tokenizer`, `xml`
- Composer 2
- Nginx (or Apache) + SSL (Let's Encrypt)

SQLite is fine for a demo (`DB_CONNECTION=sqlite`). For a shared host or team, use MySQL/PostgreSQL instead.

### 2. Deploy the code

```bash
git clone <your-repo> /var/www/thor-electrical
cd /var/www/thor-electrical
composer install --no-dev --optimize-autoloader
cp .env.example .env
php artisan key:generate
```

### 3. Environment (`.env`)

```env
APP_NAME="Thor Electrical"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-domain.com

DB_CONNECTION=sqlite
# Ensure database/database.sqlite exists and is writable

STATAMIC_PRO_ENABLED=false
BLOCK_SEARCH_ENGINES=true
```

Set `APP_URL` to your real domain (required for CP assets and links).

### 4. Permissions

```bash
chmod -R 775 storage bootstrap/cache content database
chown -R www-data:www-data storage bootstrap/cache content database
```

The `content/` folder must be writable so CP saves work.

### 5. Optimize

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan statamic:stache:warm
```

### 6. Nginx site block (example)

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;
    root /var/www/thor-electrical/public;

    index index.php;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.3-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }
}
```

### 7. Admin user

```bash
php please make:user
```

Use a strong password. Enable HTTPS before sharing the CP URL.

## Managed hosting options

- **[Laravel Forge](https://forge.laravel.com)** — one-click Statamic/Laravel servers; set web root to `public`.
- **[Ploi](https://ploi.io)** — similar to Forge.
- **[Laravel Cloud](https://cloud.laravel.com)** — managed Laravel hosting (check Statamic compatibility for your plan).

All of these work with this project because it is standard Laravel + Statamic flat files.

## Notes

- **No npm build required** for the demo — CSS/JS are vendored in `public/js/`.
- **No Statamic Pro license** needed for this setup (Antlers templates + CP editing).
- To use **Vite + Tailwind build** later: run `npm install && npm run build` and switch the layout to `@vite` assets.
