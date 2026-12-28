"""Relève les clubs professionnels et le nombre de matchs dans la fiche Wikipédia (anglais) de chaque joueur collecté."""
import json, re, time, urllib.parse, urllib.request
UA = {'User-Agent': 'TrioMystereBot/1.0 (https://github.com/joueurmysteretriomystere/trio)'}
def get(host, **p):
    p.update(format='json', formatversion=2, maxlag=5)
    for n in range(25):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(f'https://{host}/w/api.php', data=urllib.parse.urlencode(p).encode(), headers=UA), timeout=120))
            if 'error' in r: raise RuntimeError(r['error'])
            return r
        except Exception as e: print('nouvel essai', repr(e)[:160], flush=True); time.sleep(min(60, 10 * (n + 1)))
    raise SystemExit('échec')
J = json.load(open('donnees/collecte.json'))['joueurs']; titre = {}; out = {}
for i in range(0, len(J), 50):
    r = get('www.wikidata.org', action='wbgetentities', ids='|'.join(j['q'] for j in J[i:i + 50]), props='sitelinks', sitefilter='enwiki')
    for q, e in r['entities'].items():
        t = (e.get('sitelinks') or {}).get('enwiki', {}).get('title')
        if t: titre[t] = q
T = list(titre); print('fiches', len(T), flush=True)
def champ(tx, nom, n):
    m = re.search(r'\|\s*%s%s\s*=[ \t]*(.*?)(?=\n\s*\||\n\s*\}\}|\|\s*(?:years|caps|goals|clubs|totalcaps)\d*\s*=)' % (nom, n), tx, re.S); return m.group(1).strip() if m else ''
for i in range(0, len(T), 25):
    r = get('en.wikipedia.org', action='query', prop='revisions', rvprop='content', rvslots='main', titles='|'.join(T[i:i + 25]))
    for pg in r['query']['pages']:
        if 'revisions' not in pg: continue
        tx = re.sub(r'<!--.*?-->|<ref[^>/]*/>|<ref.*?</ref>', '', pg['revisions'][0]['slots']['main']['content'], flags=re.S); l = []
        for n in range(1, 41):
            c = champ(tx, 'clubs', n)
            if c:
                m = re.search(r'\[\[([^\]|#]+)', c); l.append([(m.group(1) if m else c)[:60].strip(), champ(tx, 'caps', n)[:12], champ(tx, 'years', n)[:20]])
        out[titre[pg['title']]] = l
    if i % 500 == 0: print(i, flush=True)
    time.sleep(.3)
json.dump(out, open('donnees/fiches.json', 'w'), ensure_ascii=False, separators=(',', ':')); print('lues', len(out), 'avec clubs', sum(1 for v in out.values() if v))
