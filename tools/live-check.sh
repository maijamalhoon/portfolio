#!/bin/bash
# Reads the live site from outside and prints what it finds.
A=https://iamjamal.com
say() { printf '%-58s %s\n' "$1" "$2"; }
hop() { say "$1" "$(curl -s -o /dev/null -m 20 -w '%{http_code} -> %{redirect_url} (%{remote_ip}, %{time_total}s)' "$1")"; }
echo "== addresses"
for u in http://iamjamal.com/ https://iamjamal.com/ http://www.iamjamal.com/cv https://www.iamjamal.com/cv?a=1 http://iamjamal.com/work/shop-pro https://jamal-yaqoob.vercel.app/ https://jamal-yaqoob.vercel.app/work/shop-pro $A/nothing-here $A/robots.txt $A/sitemap.xml $A/sw.js $A/jamal-yaqoob-cv.pdf $A/opengraph-image.jpg $A/icon.svg $A/play/nexrush/; do hop "$u"; done
echo "== headers"; curl -sI -m 20 $A/ | tr -d '\r'
echo "== certificate"; echo | openssl s_client -connect iamjamal.com:443 -servername iamjamal.com 2>/dev/null | openssl x509 -noout -subject -issuer -enddate
echo | openssl s_client -connect www.iamjamal.com:443 -servername www.iamjamal.com 2>/dev/null | openssl x509 -noout -subject -enddate
echo "== pages"
bad=0
for u in $(curl -s $A/sitemap.xml | grep -o '<loc>[^<]*' | cut -c6-); do
  html=$(curl -s -m 20 -w '\n%{http_code} %{time_starttransfer}' "$u"); tail=$(tail -1 <<<"$html")
  c=$(grep -o '<link rel="canonical" href="[^"]*"' <<<"$html" | head -1 | cut -d'"' -f4)
  og=$(grep -o 'property="og:image" content="[^"]*"' <<<"$html" | head -1 | cut -d'"' -f4)
  other=$(grep -oE 'https?://[a-z.-]*(vercel\.app|workers\.dev|test\.iamjamal\.com)[^"\\ <]*' <<<"$html" | grep -v shop-pro-launch | sort -u | tr '\n' ' ')
  [ "${c%/}" = "${u%/}" ] || { bad=1; echo "CANONICAL WRONG"; }
  grep -qi noindex <<<"$html" && { bad=1; echo "NOINDEX"; }
  say "$u" "$tail | og ${og%%\?*} | other: $other"
  grep -oE '(src|srcSet|href)="/[^"]*"' <<<"$html" | sed -E 's/^[a-zA-Z]+="//; s/"$//' | sed 's/&amp;/\&/g' | tr ',' '\n' | sed -E 's/^ +//; s/ [0-9.]+[wx]$//' >> /tmp/links
done
echo "== every file and link the pages use"
sort -u /tmp/links | grep '^/' | cut -d'#' -f1 | grep -v '^$' | sort -u > /tmp/unique; wc -l < /tmp/unique
xargs -P 12 -I{} curl -s -o /dev/null -m 30 -w '%{http_code} %{url}\n' "$A{}" < /tmp/unique | sort > /tmp/results
cut -d' ' -f1 /tmp/results | uniq -c; grep -v '^200' /tmp/results | head -20
echo "== 404 page"; curl -s $A/nothing-here | grep -o '<h1[^>]*>.*</h1>' | sed 's/<[^>]*>//g' | head -2
exit $bad
