# transitHR

HTTP Basic Auth-tal védett demó HTML kiszolgálás.

## Mi változott

- Hozzáadva egy minimál Node.js szerver, ami Basic Auth-tal védi az oldalt.
- A védett oldal alapértelmezetten: `transitplus-berkalk-demo.html`.

## Indítás lokálisan

1. Függőségek telepítése:

	npm install

2. Környezeti változók beállítása (példa):

	export BASIC_AUTH_USER="admin"
	export BASIC_AUTH_PASS="eros-jelszo"
	export PORT="8080"

3. Szerver indítása:

	npm start

4. Megnyitás:

	http://localhost:8080

## Opcionális

- Használhatsz `.env.example` fájlt mintának.
- Másik HTML fájlt is beállíthatsz a `HTML_FILE` változóval.

## Fontos megjegyzés

Ha a repository publikus, maga a HTML forráskód továbbra is elérhető a repository-n keresztül. A Basic Auth a futó web endpoint védelmét adja.
