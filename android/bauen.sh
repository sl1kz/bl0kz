#!/bin/bash
# Baut die Android-App (nur das Spiel „Drive around the bl0kz“). Braucht: aapt dalvik-exchange zipalign apksigner libandroid-23-java javac python3 (Debian/Ubuntu-Pakete)
# Aufruf: bauen.sh Ausgabe.apk Schlüsseldatei Passwortdatei Versionsname Versionsnummer. Der Schlüssel gehört NIE ins Repository.
set -e; AUS=$(realpath -m "$1"); KEY=$(realpath "$2"); PW=$(realpath "$3"); cd "$(dirname "$0")"; V=$4; N=$5; J=/usr/lib/android-sdk/platforms/android-23/android.jar; T=$(mktemp -d); mkdir -p $T/a/assets/www/{ton,fonts} $T/res/drawable-xxhdpi $T/k
python3 -I - "$PWD/../src" "$PWD/www/index.html" "$T/a/assets/www" <<'PY'
import sys,base64,re
S,I,Z=sys.argv[1:]; r=lambda n:open(S+'/'+n,encoding='utf-8').read()
def eins(s,a,b): assert s.count(a)==1,a; return s.replace(a,b)
x=r('index.html'); m=x[x.index('window.bl0kzSkyMake = function'):x.index('// Logo und Farbverlauf')]
m=re.sub(r"new Worker\(.*?'himmel\.js\?v=dev'\)","new Worker(window.stadtUrl)",m); assert 'stadtUrl' in m
open(Z+'/index.html','w',encoding='utf-8').write(eins(eins(open(I,encoding='utf-8').read(),'/*SZENE*/',m),'img/drive.svg','data:image/svg+xml;base64,'+base64.b64encode(open(S+'/img/drive.svg','rb').read()).decode())); open(Z+'/spiel.js','w',encoding='utf-8').write(r('spiel.js'))
s=r('stadt.js'); s=eins(s,"(self.BASIS || '') + 'img/tafel.jpg'","'data:image/jpeg;base64,"+base64.b64encode(open(S+'/img/tafel.jpg','rb').read()).decode()+"'")
z=[l for l in s.split('\n') if l.startswith("try { importScripts('stadtspiel.js'")]; assert len(z)==1; open(Z+'/stadt.js','w',encoding='utf-8').write(eins(s,z[0],r('stadtspiel.js')))
PY
cp ../src/ton/*.ogg ../src/ton/QUELLEN.md $T/a/assets/www/ton/; cp ../src/fonts/{Inter.ttf,RussoOne.ttf,Caprasimo.woff2} $T/a/assets/www/fonts/; cp ../src/fonts/OFL* $T/a/assets/www/fonts/ 2>/dev/null || true
cp -r res/* $T/res/; cp ../src-tauri/icons/128x128@2x.png $T/res/drawable-xxhdpi/symbol.png
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath $J -d $T/k $(find java -name '*.java') 2>&1 | grep -v "warning\|JAVA_TOOL" || true
dalvik-exchange --dex --min-sdk-version=24 --output=$T/a/classes.dex $T/k
aapt package -f -M AndroidManifest.xml -S $T/res -A $T/a/assets -I $J --min-sdk-version 24 --target-sdk-version 34 --version-name "$V" --version-code "$N" -0 arsc -0 ogg -F $T/roh.apk
(cd $T/a && aapt add $T/roh.apk classes.dex >/dev/null); zipalign -f -p 4 $T/roh.apk $T/al.apk
apksigner sign --ks "$KEY" --ks-pass file:"$PW" --min-sdk-version 24 --out "$AUS" $T/al.apk; rm -rf $T; apksigner verify --verbose --min-sdk-version 24 "$AUS" | head -5
