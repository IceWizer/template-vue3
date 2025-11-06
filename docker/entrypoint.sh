#!/bin/sh

if [ "$1" != "" ]; then
	exec "$@"
	echo "Hey, I'm here!"
	exit 0
fi

npm ci
npm run dev -- --host 0.0.0.0