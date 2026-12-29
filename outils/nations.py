"""Collecte pour « 2 clubs, 1 pays » : joueurs passés par au moins un des 16 clubs, avec leur nationalité sportive (Wikidata et Wikipédia)."""
import json, re, time, urllib.parse, urllib.request, collections
UA = {'User-Agent': 'TrioMystereBot/1.0 (https://github.com/joueurmysteretriomystere/trio)'}
CLUBS = [
 ('psg','Paris Saint-Germain FC','Paris Saint-Germain FC players','Joueur du Paris Saint-Germain'),
 ('om','Olympique de Marseille','Olympique de Marseille players',"Joueur de l'Olympique de Marseille"),
 ('rma','Real Madrid CF','Real Madrid CF players','Joueur du Real Madrid'),
 ('fcb','FC Barcelona','FC Barcelona players','Joueur du FC Barcelone'),
 ('atm','Atlético Madrid','Atlético Madrid footballers',"Joueur de l'Atlético de Madrid"),
 ('mun','Manchester United F.C.','Manchester United F.C. players','Joueur du Manchester United FC'),
 ('mci','Manchester City F.C.','Manchester City F.C. players','Joueur du Manchester City FC'),
 ('che','Chelsea F.C.','Chelsea F.C. players','Joueur du Chelsea FC'),
 ('ars','Arsenal F.C.','Arsenal F.C. players',"Joueur de l'Arsenal FC"),
 ('liv','Liverpool F.C.','Liverpool F.C. players','Joueur du Liverpool FC'),
 ('tot','Tottenham Hotspur F.C.','Tottenham Hotspur F.C. players','Joueur du Tottenham Hotspur FC'),
 ('juv','Juventus FC','Juventus FC players','Joueur de la Juventus FC'),
 ('mil','AC Milan','AC Milan players',"Joueur de l'AC Milan"),
 ('int','Inter Milan','Inter Milan players',"Joueur de l'Inter Milan"),
 ('bay','FC Bayern Munich','FC Bayern Munich footballers','Joueur du Bayern Munich'),
 ('rom','AS Roma','AS Roma players',"Joueur de l'AS Rome")]

def get(url, data=None):
    for n in range(25):
        try:
            req = urllib.request.Request(url, data=urllib.parse.urlencode(data).encode() if data else None, headers=UA)
            r = json.load(urllib.request.urlopen(req, timeout=120))
            if 'error' in r: raise RuntimeError(r['error'])
            return r
        except Exception as e:
            print('  nouvel essai', n + 1, repr(e)[:160], flush=True); time.sleep(min(60, 10 * (n + 1)))
    raise SystemExit('échec : ' + url[:120])

def api(lang, **p):
    host = 'www.wikidata.org' if lang == 'wd' else lang + '.wikipedia.org'
    p.update(format='json', formatversion=2, maxlag=5); cont = {}
    while True:
        r = get(f'https://{host}/w/api.php?' + urllib.parse.urlencode({**p, **cont})); yield r
        if 'continue' not in r: return
        cont = r['continue']; time.sleep(.2)

titre = {}
def categorie(lang, nom):
    q = set()
    for r in api(lang, action='query', generator='categorymembers', gcmtitle='Category:' + nom, gcmlimit=50, gcmnamespace=0, prop='pageprops', ppprop='wikibase_item'):
        for pg in r.get('query', {}).get('pages', []):
            w = pg.get('pageprops', {}).get('wikibase_item')
            if w:
                q.add(w)
                if lang == 'en': titre[pg['title']] = w
    return q


src = collections.defaultdict(lambda: collections.defaultdict(str)); bilan = {}
for code, art, cen, cfr in CLUBS:
    r = next(api('en', action='query', titles=art, redirects=1, prop='pageprops', ppprop='wikibase_item'))
    qid = r['query']['pages'][0]['pageprops']['wikibase_item']
    s = 'SELECT ?p ?m WHERE { ?p p:P54 ?s . ?s ps:P54 wd:%s . OPTIONAL { ?s pq:P1350 ?m } ?p wdt:P31 wd:Q5 . }' % qid
    r = get('https://query.wikidata.org/sparql?format=json', {'query': s}); wd = collections.defaultdict(list)
    for b in r['results']['bindings']: wd[b['p']['value'].rsplit('/', 1)[1]].append(b.get('m', {}).get('value'))
    zero = lambda x: x is not None and x.replace('+', '').replace('.', '').isdigit() and float(x) == 0
    W = {q for q, m in wd.items() if not all(zero(x) for x in m)}
    E, F = categorie('en', cen), categorie('fr', cfr)
    for l, S in (('w', W), ('e', E), ('f', F)):
        for q in S: src[q][code] += l
    bilan[code] = [qid, len(W), len(E), len(F), len(W | E | F)]; print(code, bilan[code], flush=True); time.sleep(2)

# Un nom vu seulement dans Wikidata, sans aucune page Wikipédia de catégorie, est gardé : le tri se fait ensuite.
ids = sorted(src, key=lambda q: int(q[1:])); print('joueurs à lire :', len(ids), flush=True); out = []
for i in range(0, len(ids), 50):
    for r in api('wd', action='wbgetentities', ids='|'.join(ids[i:i + 50]), props='labels|aliases|sitelinks|claims', languages='fr|en|es|it|de|pt|mul'):
        for q, e in r['entities'].items():
            cl = e.get('claims') or {}
            val = lambda p: [x['mainsnak'].get('datavalue', {}).get('value', {}) for x in cl.get(p, []) if x.get('rank') != 'deprecated']
            if not any(v.get('id') == 'Q5' for v in val('P31')) or any(v.get('id') == 'Q6581072' for v in val('P21')): continue
            nais = [v.get('time', '')[1:5] for v in val('P569')]
            out.append({'q': q, 'n': {l: v['value'] for l, v in (e.get('labels') or {}).items()},
                        'a': sorted({x['value'] for l in ('fr', 'en', 'mul') for x in (e.get('aliases') or {}).get(l, [])}),
                        's': len(e.get('sitelinks') or {}), 'an': nais[0] if nais else '', 'c': dict(src[q]),
                        'p': [v['id'] for v in val('P27') if 'id' in v], 'ps': [v['id'] for v in val('P1532') if 'id' in v]})
    if i % 1000 == 0: print(i, flush=True)
out.sort(key=lambda x: (-x['s'], x['q']))
json.dump({'bilan': bilan, 'joueurs': out}, open('donnees/nations.json', 'w'), ensure_ascii=False, separators=(',', ':')); print('joueurs :', len(out), flush=True)

# Fiches Wikipédia : clubs, matchs, sélections et catégories de nationalité
Q = {j['q'] for j in out}; T = [t for t, q in titre.items() if q in Q]; fi = {}; print('fiches', len(T), flush=True)
def champ(tx, nom, n):
    m = re.search(r'\|\s*%s%s\s*=[ \t]*(.*?)(?=\n\s*\||\n\s*\}\}|\|\s*(?:years|caps|goals|clubs|totalcaps|nationalyears|nationalcaps|nationalgoals|nationalteam)\d*\s*=)' % (nom, n), tx, re.S); return m.group(1).strip() if m else ''
def nom(c):
    m = re.search(r'\[\[([^\]|#]+)', c); return (m.group(1) if m else c)[:70].strip()
for i in range(0, len(T), 25):
    r = get('https://en.wikipedia.org/w/api.php', dict(action='query', prop='revisions', rvprop='content', rvslots='main', titles='|'.join(T[i:i + 25]), format='json', formatversion=2, maxlag=5))
    for pg in r['query']['pages']:
        if 'revisions' not in pg: continue
        brut = pg['revisions'][0]['slots']['main']['content']; tx = re.sub(r'<!--.*?-->|<ref[^>/]*/>|<ref.*?</ref>', '', brut, flags=re.S)
        cl = [[nom(champ(tx, 'clubs', n)), champ(tx, 'caps', n)[:12], champ(tx, 'years', n)[:20]] for n in range(1, 41) if champ(tx, 'clubs', n)]
        se = [[nom(champ(tx, 'nationalteam', n)), champ(tx, 'nationalcaps', n)[:8]] for n in range(1, 13) if champ(tx, 'nationalteam', n)]
        ca = [c.strip() for c in re.findall(r'\[\[Category:([^\]|]+)', brut) if re.search(r'footballers\s*$', c)][:25]
        fi[titre[pg['title']]] = [cl, se, ca]
    if i % 1000 == 0: print(i, flush=True)
    time.sleep(.2)
json.dump(fi, open('donnees/nations-fiches.json', 'w'), ensure_ascii=False, separators=(',', ':')); print('lues', len(fi), 'avec clubs', sum(1 for v in fi.values() if v[0]), 'avec sélection', sum(1 for v in fi.values() if v[1]), 'avec catégorie', sum(1 for v in fi.values() if v[2]))
