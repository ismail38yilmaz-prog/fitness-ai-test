#!/bin/bash
# Worker (src/worker.js) için yerel API testi. Kullanım: sh tests/api_testleri.sh
# Yerel D1 ile wrangler dev başlatır; gerçek veritabanına ve canlı siteye dokunmaz.
# Test hesabının şifresi her çalıştırmada rastgele üretilir, hiçbir yere kaydedilmez.
set -u
ROOT=$(cd "$(dirname "$0")/.." && pwd); D=$(mktemp -d); trap 'kill $PID 2>/dev/null; rm -rf "$D"' EXIT
cp -r "$ROOT/src" "$ROOT/public" "$ROOT/schema.sql" "$ROOT/wrangler.toml" "$D/" && cd "$D"
W="npx --yes wrangler@4"; export NO_PROXY=127.0.0.1,localhost WRANGLER_SEND_METRICS=false
$W d1 execute formcoach --local --file=schema.sql >/dev/null 2>&1
$W dev --local --port 8791 --ip 127.0.0.1 > dev.log 2>&1 & PID=$!
for i in $(seq 1 90); do curl -s -o /dev/null http://127.0.0.1:8791/ && break; sleep 1; done
U=http://127.0.0.1:8791; J="$D/cj"; PW="t$(openssl rand -hex 8)A1!"; E="test-$(date +%s)@example.test"; FAIL=0
chk(){ local name=$1 want=$2; shift 2; local got; got=$(curl -s -o "$D/b" -w "%{http_code}" "$@"); if [ "$got" = "$want" ]; then echo "✓ $name ($got)"; else echo "✗ $name: beklenen $want, gelen $got · $(head -c 120 "$D/b")"; FAIL=1; fi; }
H=(-H 'x-fc: 1' -H 'content-type: application/json')
chk "ana sayfa" 200 $U/
chk "SPA alt sayfa" 200 $U/plan
chk "görsel" 200 $U/img/v5/kv-pogo.webp
chk "yarış sayacı" 200 $U/api/races/counts
chk "CSRF başlığı yoksa ret" 403 -X POST $U/api/races/goal -d '{}'
chk "yarış hedefi" 200 -X POST "${H[@]}" $U/api/races/goal -d '{"device":"123e4567-e89b-42d3-a456-426614174000","race":"istmar27","date":"2027-11-07"}'
chk "geçersiz cihaz" 400 -X POST "${H[@]}" $U/api/races/goal -d '{"device":"x","race":"istmar27"}'
chk "kayıt" 201 -c "$J" -X POST "${H[@]}" $U/api/register -d "{\"email\":\"$E\",\"password\":\"$PW\",\"consent\":true}"
chk "oturum" 200 -b "$J" $U/api/me
chk "veri" 200 -b "$J" $U/api/data
chk "çıkış" 200 -b "$J" -c "$J" -X POST -H 'x-fc: 1' $U/api/logout
chk "yanlış şifre" 401 -X POST "${H[@]}" $U/api/login -d "{\"email\":\"$E\",\"password\":\"yanlisSifre1!\"}"
chk "giriş" 200 -c "$J" -X POST "${H[@]}" $U/api/login -d "{\"email\":\"$E\",\"password\":\"$PW\"}"
head -c 2000000 /dev/zero | tr '\0' a > "$D/big"
chk "büyük istek reddi" 413 -X POST "${H[@]}" --data-binary @"$D/big" $U/api/races/goal
[ $FAIL = 0 ] && echo "API TESTLERİ GEÇTİ" || { echo "API TESTLERİNDE HATA"; tail -20 dev.log; exit 1; }
