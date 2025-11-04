#!/usr/bin/env bash
zip -r infinite-saas-starter.zip . -x "**/node_modules/*" ".env" ".git/*"
echo "Zip created: infinite-saas-starter.zip"
