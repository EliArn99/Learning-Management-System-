#!/bin/sh

python manage.py migrate --noinput

python manage.py collectstatic --noinput

gunicorn mini_lms.wsgi:application
--bind 0.0.0.0:8000
--workers 3
