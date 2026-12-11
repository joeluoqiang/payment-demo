#!/bin/sh
# Preview only: the default embedded DNS (127.0.0.11) fails to resolve external hosts
# such as sandbox.evonetonline.com. The backend never needs to resolve other compose
# services, so prefer public resolvers and keep the original ones as fallback.
if [ -w /etc/resolv.conf ]; then
  orig=$(grep -v '^nameserver' /etc/resolv.conf; grep '^nameserver' /etc/resolv.conf)
  {
    echo "nameserver 223.5.5.5"
    echo "nameserver 8.8.8.8"
    echo "$orig"
  } > /tmp/resolv.conf && cat /tmp/resolv.conf > /etc/resolv.conf
  echo "[entrypoint] resolv.conf:"; cat /etc/resolv.conf
else
  echo "[entrypoint] /etc/resolv.conf not writable, using default DNS"
fi
exec /app/server
