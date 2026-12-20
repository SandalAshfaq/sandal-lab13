#!/bin/bash
set -e

echo "Checking NGINX configuration..."
nginx -t

echo "Restarting NGINX server..."
systemctl restart nginx

echo "Deployment completed successfully!"