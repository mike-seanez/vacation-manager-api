#!/bin/sh
set -e

host="${1:-mysql}"
db_pass="${2:-rootpassword}"
user="${3:-root}"
max_tries=40
count=0

echo "🔍 Waiting for MySQL server at '$host' as '$user'..."

until mysqladmin ping -h"$host" -u"$user" -p"$db_pass" --silent; do
  count=$((count+1))
  if [ $count -ge $max_tries ]; then
    echo "❌ MySQL did not respond after $max_tries attempts. Exiting..."
    exit 1
  fi
  echo "⏳ Attempt $count/$max_tries: still waiting for MySQL..."
  sleep 3
done

echo "✅ MySQL is alive and ready!"
exec "$@"
