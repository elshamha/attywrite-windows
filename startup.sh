#!/bin/bash

# Azure App Service startup script
cd /home/site/wwwroot

# Install dependencies if not already installed
pip install -r requirements.txt

# Run Django commands
python manage.py collectstatic --noinput
python manage.py migrate --noinput

# Start gunicorn
gunicorn --bind=0.0.0.0:8000 --timeout 600 atticus_writer.wsgi