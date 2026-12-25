#!/bin/sh
# kaynak/ → public/index.html (tek dosya). Çalıştır: sh tools/build.sh
set -e
cd "$(dirname "$0")/.."
python3 - <<'PY'
import re
K='kaynak/'
s=open(K+'index.html',encoding='utf-8').read()
for f in ['figures.js','sync.js','live.js','data.js','engine.js','analysis.js','body.js','coach.js','app.js']:
    tag=f'<script src="{f}"></script>'
    if tag in s:
        code=open(K+f,encoding='utf-8').read(); assert '</script' not in code.lower(), f
        s=s.replace(tag, f'<script>/* {f} */\n{code}\n</script>')
css=open(K+'theme.css',encoding='utf-8').read()
s=re.sub(r'<style id="theme">.*?</style>', lambda m:'<style id="theme">'+css+'</style>', s, flags=re.S)
import datetime, subprocess
try: sha=subprocess.check_output(['git','rev-parse','--short','HEAD'],text=True).strip()
except Exception: sha=''
stamp=(datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)+datetime.timedelta(hours=3)).strftime('%d.%m.%Y %H:%M')
s=re.sub(r'<meta name="build"[^>]*>','',s)
s=s.replace('<head>', f'<head>\n<meta name="build" content="{stamp}">',1)  # yalnız saat: kayıt kodu yayından önce basıldığı için yanıltıyordu
open('public/index.html','w',encoding='utf-8').write(s)
PY
for f in figures.js sync.js live.js data.js engine.js analysis.js body.js coach.js app.js; do node -e "new Function(require('fs').readFileSync('kaynak/$f','utf8'))"; done
echo "derlendi: public/index.html"
