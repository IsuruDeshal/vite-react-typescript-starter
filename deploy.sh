#!/bin/bash

# Automated deployment script for Digital Ocean
# No FileZilla needed!

echo "========================================"
echo "Digital Ocean Deployment Script"
echo "========================================"
echo ""

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo "ERROR: dist folder not found!"
    echo "Running build first..."
    npm run build
    if [ $? -ne 0 ]; then
        echo "Build failed! Please fix errors first."
        exit 1
    fi
fi

echo ""
echo "Please enter your Digital Ocean details:"
echo ""

read -p "Enter your Digital Ocean IP address: " DO_HOST
read -p "Enter SSH username (default: root): " DO_USER
DO_USER=${DO_USER:-root}

read -p "Enter target path (e.g., /var/www/html): " DO_PATH
DO_PATH=${DO_PATH:-/var/www/html}

echo ""
echo "========================================"
echo "Deployment Configuration:"
echo "========================================"
echo "Host: $DO_HOST"
echo "User: $DO_USER"
echo "Path: $DO_PATH"
echo "========================================"
echo ""

read -p "Deploy now? (y/n): " CONFIRM
if [ "$CONFIRM" != "y" ] && [ "$CONFIRM" != "Y" ]; then
    echo "Deployment cancelled."
    exit 0
fi

echo ""
echo "Deploying to Digital Ocean..."
echo ""

# Using rsync for efficient deployment
if command -v rsync &> /dev/null; then
    echo "Using rsync (efficient, only uploads changed files)..."
    rsync -avz --delete dist/ $DO_USER@$DO_HOST:$DO_PATH/
elif command -v scp &> /dev/null; then
    echo "Using scp..."
    scp -r dist/* $DO_USER@$DO_HOST:$DO_PATH/
else
    echo "ERROR: Neither rsync nor scp found!"
    echo "Please install openssh-client or rsync"
    exit 1
fi

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo "Deployment completed successfully!"
    echo "========================================"
    echo ""
    echo "Your site should now be live at:"
    echo "http://$DO_HOST"
    echo ""
else
    echo ""
    echo "Deployment failed! Please check your SSH credentials."
    exit 1
fi

