#!/bin/sh

if [ "$DATABASE" = "postgres" ]; then
	echo "Waiting for postgres..."

	while ! nc -z db 5432; do
		sleep 0.1
	done

	echo "PostgresSQL started"
fi

python runner.py

exec "$@"
