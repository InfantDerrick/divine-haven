#!/bin/bash

# Backup the original config
sudo cp /etc/nginx/sites-available/divine-haven.com /etc/nginx/sites-available/divine-haven.com.backup

# Create the new location block
sudo tee -a /tmp/nginx-location-block.txt > /dev/null << 'EOF'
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
EOF

# Replace lines 59-61 with the new location block
sudo sed -i '59,61d' /etc/nginx/sites-available/divine-haven.com
sudo sed -i '58r /tmp/nginx-location-block.txt' /etc/nginx/sites-available/divine-haven.com
sudo rm /tmp/nginx-location-block.txt

# Test and reload nginx
sudo nginx -t && sudo systemctl reload nginx && echo "✅ Nginx updated successfully!" || echo "❌ Nginx config test failed!"
