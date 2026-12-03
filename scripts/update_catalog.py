import re,json,hashlib,urllib.request,xml.etree.ElementTree as ET, pathlib,datetime
root=pathlib.Path(__file__).resolve().parents[1]
docs=root/'docs'
def get(url):
    req=urllib.request.Request(url,headers={'User-Agent':'EmojiRank-catalog/1.0'})
    with urllib.request.urlopen(req,timeout=45) as r:return r.read()
def sha(b):return hashlib.sha256(b).hexdigest()
emojiurl='https://www.unicode.org/Public/emoji/latest/emoji-test.txt'
releaseurl='https://cldr.unicode.org/index/downloads'
raw=get(emojiurl); txt=raw.decode()
version=re.search(r'^# Version: ([\d.]+)',txt,re.M).group(1)
tags=set(re.findall(r'\brelease-\d+(?:-\d+)*\b',get(releaseurl).decode()))
tag=max(tags,key=lambda s:tuple(map(int,s.split('-')[1:])))
cldr='.'.join(tag.split('-')[1:])
meta_path=docs/'catalog-meta.json'
old=json.loads(meta_path.read_text()) if meta_path.exists() else {}
if old.get('emojiVersion')==version and old.get('cldrVersion')==cldr and old.get('emojiSourceSha256')==sha(raw) and (docs/'official.mjs').exists() and old.get('catalogSha256')==sha((docs/'official.mjs').read_bytes()):
    print('Sem mudança oficial:',version,cldr);raise SystemExit
sources={emojiurl:sha(raw)}
def annotations(lang):
    out={}
    for folder in ['annotations','annotationsDerived']:
        url=f'https://raw.githubusercontent.com/unicode-org/cldr/{tag}/common/{folder}/{lang}.xml'
        b=get(url);sources[url]=sha(b)
        for el in ET.fromstring(b).iter('annotation'):
            if el.get('alt') or not el.text or el.text.strip() in ('↑↑↑','∅∅∅'):continue
            k=el.get('cp');e=out.setdefault(k,{'keywords':[]})
            if el.get('type')=='tts':e['name']=el.text.strip()
            else:e['keywords']+= [x.strip() for x in el.text.split('|') if x.strip()]
    return out
pt=annotations('pt');en=annotations('en')
group=sub=''; rows=[]; components=[]
for line in txt.splitlines():
    if line.startswith('# group: '):group=line[9:];continue
    if line.startswith('# subgroup: '):sub=line[12:];continue
    m=re.match(r'^([0-9A-F ]+)\s*;\s*(fully-qualified|component)\s*#\s*\S+\s+E([\d.]+)\s+(.+)$',line)
    if not m:continue
    codes,status,ver,name=m.groups(); cps=[int(c,16) for c in codes.split()]; emoji=''.join(map(chr,cps)); key=emoji.replace('\ufe0f','')
    a=pt.get(key,{}); b=en.get(key,{})
    ident='-'.join(format(c,'x') for c in cps)
    family='-'.join(format(c,'x') for c in cps if not 0x1f3fb<=c<=0x1f3ff)
    row={'emoji':emoji,'id':ident,'name':a.get('name',b.get('name',name)),'officialName':name,'aliases':list(dict.fromkeys(a.get('keywords',[]))),'meaning':[],'context':[],'color':'','shape':'','secondary':[],'category':group,'subcategory':sub,'emojiVersion':ver,'status':status,'family':family,'skinTones':[format(c,'x') for c in cps if 0x1f3fb<=c<=0x1f3ff],'visualStatus':'não revisado Apple','source':'Unicode/CLDR','language':'pt' if a.get('name') else 'en'}
    (components if status=='component' else rows).append(row)
assert len(rows)>3500 and len(set(r['id'] for r in rows))==len(rows)
# Reject accidental removals, unless deliberate migration reviewed.
if old and len(rows)<old.get('count',0):raise RuntimeError('Catálogo oficial diminuiu; revisão necessária')
payload=('// Dados Unicode/CLDR; ver UNICODE-LICENSE.txt.\nexport const official='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\nexport const components='+json.dumps(components,ensure_ascii=False,separators=(',',':'))+';\n').encode()
licenseurl='https://www.unicode.org/license.txt';license_data=get(licenseurl);sources[licenseurl]=sha(license_data)
meta={'emojiVersion':version,'cldrVersion':cldr,'count':len(rows),'components':len(components),'ptNames':sum(r['language']=='pt' for r in rows),'updated':datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),'emojiSourceSha256':sha(raw),'catalogSha256':sha(payload),'sources':sources}
(docs/'official.mjs').write_bytes(payload);(docs/'UNICODE-LICENSE.txt').write_bytes(license_data);meta_path.write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
(docs/'catalog-meta.mjs').write_text('export const catalogMeta='+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+';\n')
sw=docs/'sw.js'
s=sw.read_text();s=re.sub(r"const CACHE='[^']+'","const CACHE='emojirank-015-"+sha(payload)[:12]+"'",s);sw.write_text(s)
print(json.dumps(meta,ensure_ascii=False))
