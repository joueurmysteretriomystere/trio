"""Collecte (31 clubs) les joueurs passés par au moins deux des 31 clubs : Wikidata + catégories de Wikipédia (anglais et français)."""
import json, time, urllib.parse, urllib.request, collections
UA = {'User-Agent': 'TrioMystereBot/1.0 (https://github.com/joueurmysteretriomystere/trio)'}
CLUBS = [  # code, article anglais, catégorie anglaise, catégorie française
 ('psg','Paris Saint-Germain FC','Paris Saint-Germain FC players','Joueur du Paris Saint-Germain'),
 ('om','Olympique de Marseille','Olympique de Marseille players',"Joueur de l'Olympique de Marseille"),
 ('ol','Olympique Lyonnais','Olympique Lyonnais players',"Joueur de l'Olympique lyonnais"),
 ('asm','AS Monaco FC','AS Monaco FC players',"Joueur de l'AS Monaco"),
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
 ('bvb','Borussia Dortmund','Borussia Dortmund players','Joueur du Borussia Dortmund'),
 ('lil','Lille OSC','Lille OSC players','Joueur du LOSC Lille'),
 ('len','RC Lens','RC Lens players','Joueur du RC Lens'),
 ('nap','SSC Napoli','SSC Napoli players','Joueur du SSC Naples'),
 ('rom','AS Roma','AS Roma players',"Joueur de l'AS Rome"),
 ('sev','Sevilla FC','Sevilla FC players','Joueur du Séville FC'),
 ('lev','Bayer 04 Leverkusen','Bayer 04 Leverkusen players','Joueur du Bayer Leverkusen'),
 ('ren','Stade Rennais FC','Stade Rennais FC players','Joueur du Stade rennais'),
 ('nan','FC Nantes','FC Nantes players','Joueur du FC Nantes'),
 ('ste','AS Saint-Étienne','AS Saint-Étienne players',"Joueur de l'AS Saint-Étienne"),
 ('nic','OGC Nice','OGC Nice players',"Joueur de l'OGC Nice"),
 ('bor','FC Girondins de Bordeaux','FC Girondins de Bordeaux players','Joueur des Girondins de Bordeaux'),
 ('str','RC Strasbourg Alsace','RC Strasbourg Alsace players','Joueur du Racing Club de Strasbourg'),
 ('mon','Montpellier HSC','Montpellier HSC players','Joueur du Montpellier HSC')]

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

def categorie(lang, nom):
    q = set()
    for r in api(lang, action='query', generator='categorymembers', gcmtitle='Category:' + nom, gcmlimit=50, gcmnamespace=0, prop='pageprops', ppprop='wikibase_item'):
        for pg in r.get('query', {}).get('pages', []):
            w = pg.get('pageprops', {}).get('wikibase_item')
            if w: q.add(w)
    return q

src = collections.defaultdict(lambda: collections.defaultdict(str)); bilan = {}
for code, art, cen, cfr in CLUBS:
    r = next(api('en', action='query', titles=art, redirects=1, prop='pageprops', ppprop='wikibase_item'))
    qid = r['query']['pages'][0]['pageprops']['wikibase_item']
    s = 'SELECT ?p ?m WHERE { ?p p:P54 ?s . ?s ps:P54 wd:%s . OPTIONAL { ?s pq:P1350 ?m } ?p wdt:P31 wd:Q5 . }' % qid
    r = get('https://query.wikidata.org/sparql?format=json', {'query': s}); wd = collections.defaultdict(list)
    for b in r['results']['bindings']:
        wd[b['p']['value'].rsplit('/', 1)[1]].append(b.get('m', {}).get('value'))
    zero = lambda x: x is not None and x.replace('+', '').replace('.', '').isdigit() and float(x) == 0
    W = {q for q, m in wd.items() if not all(zero(x) for x in m)}
    E, F = categorie('en', cen), categorie('fr', cfr)
    for l, S in (('w', W), ('e', E), ('f', F)):
        for q in S: src[q][code] += l
    bilan[code] = [qid, len(W), len(E), len(F), len(W | E | F)]; print(code, bilan[code], flush=True); time.sleep(2)

deux = [q for q, c in src.items() if len(c) >= 2]; print('au moins deux clubs :', len(deux), flush=True)
out = []
for i in range(0, len(deux), 50):
    for r in api('wd', action='wbgetentities', ids='|'.join(deux[i:i + 50]), props='labels|aliases|sitelinks|claims', languages='fr|en|es|it|de|mul'):
        for q, e in r['entities'].items():
            cl = e.get('claims') or {}
            val = lambda p: [x['mainsnak'].get('datavalue', {}).get('value', {}) for x in cl.get(p, [])]
            if not any(v.get('id') == 'Q5' for v in val('P31')) or any(v.get('id') == 'Q6581072' for v in val('P21')): continue
            lab = {l: v['value'] for l, v in (e.get('labels') or {}).items()}
            al = sorted({x['value'] for l in ('fr', 'en', 'mul') for x in (e.get('aliases') or {}).get(l, [])})
            nais = [v.get('time', '')[1:5] for v in val('P569')]
            out.append({'q': q, 'n': lab, 'a': al, 's': len(e.get('sitelinks') or {}), 'an': nais[0] if nais else '', 'c': dict(src[q])})
    if i % 500 == 0: print(i, flush=True)
out.sort(key=lambda x: (-x['s'], x['q']))
json.dump({'bilan': bilan, 'joueurs': out}, open('donnees/collecte.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('joueurs :', len(out))
