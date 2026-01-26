# Nginx Configuration for Divine Haven

To proxy `divine-haven.com` to the Next.js container, update `/etc/nginx/sites-available/divine-haven.com`:

## Update the root location block

Replace the existing `location /` block with:

```nginx
location / {
    proxy_pass http://localhost:3001;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_cache_bypass $http_upgrade;
}
```

## Apply changes

```bash
sudo nano /etc/nginx/sites-available/divine-haven.com
# Make the changes above, then:

sudo nginx -t  # Test configuration
sudo systemctl reload nginx  # Reload nginx
```

The `/nextcloud/` location block should remain unchanged so Nextcloud continues to work.
