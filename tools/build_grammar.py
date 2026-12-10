"""문법 파트 만들기
  python3 tools/build_grammar.py concept 워크시트.docx grammar/verbals1_concept.json   (워크시트에서 개념 정리 뽑기)
  python3 tools/build_grammar.py build                                                (grammar/*.json + *_questions.txt -> index.html)
"""
import sys, re, json, os, glob
sys.path.insert(0, os.path.dirname(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def concept(docx, out):
    from docx_lines import lines
    L = lines(docx)
    title = L[0].split('  ')[0].strip()
    lessons, cur, inq = [], None, False
    for ln in L:
        m = re.match(r'^(\d+)\. (\S.*)$', ln)
        if m and ('빈출' in ln or '★' in ln or '정리' in ln or '실전' in ln or '수능' in ln) and '  ' in ln:
            tags = (['중등'] if '중등 빈출' in ln else []) + (['고등'] if '고등 빈출' in ln else [])
            t = re.sub(r'\s+(중등 빈출|고등 빈출)', '', m.group(2)).strip()
            cur = {'no': int(m.group(1)), 'title': t, 'tags': tags, 'c': []}
            lessons.append(cur); inq = False; continue
        if not cur: continue
        if ln.startswith('['):
            if re.match(r'^\[\d+-\d+\]', ln): inq = True; continue
        if inq:
            if '빈출' in ln and not ln.startswith('•'): inq = False
            else: continue
        cur['c'].append(ln)
    json.dump({'title': title, 'lessons': lessons}, open(out, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(out, len(lessons), 'lessons')

def parse_q(path):
    Q, no, pr = {}, None, False
    for raw in open(path, encoding='utf8'):
        ln = raw.rstrip('\n')
        if not ln.strip() or ln.startswith('#'): continue
        if ln.startswith('@'):
            pr = ln.strip() == '@print'; continue
        if ln.startswith('=='):
            no = int(ln[2:]); Q.setdefault(no, []); continue
        f = [x.strip() for x in ln.split(' | ')]
        t, lv = f[0], int(f[1])
        q = {'t': t, 'lv': lv}
        if t == 'ch':
            opts = [o.strip() for o in f[3].split(';;')]
            ans = [i for i, o in enumerate(opts) if o.startswith('*')]
            assert len(ans) == 1, ln
            q.update(q_=f[2], o=[o.lstrip('*') for o in opts], a=ans, e=f[4])
        elif t == 'mc':
            q.update(q_=f[2], o=[o.strip() for o in f[3].split(';;')], a=[int(x) - 1 for x in f[4].split(',')], e=f[5])
            assert all(0 <= a < len(q['o']) for a in q['a']), ln
        elif t == 'fx':
            q.update(q_=f[2], w=f[3], r=[x.strip() for x in f[4].split('##')], full=[x.strip() for x in f[5].split('##')], e=f[6])
        elif t == 'tx':
            q.update(q_=f[2], a=[x.strip() for x in f[3].split('##')], e=f[4])
        elif t == 'mx':
            q.update(q_=f[2], a=[[y.strip() for y in x.split('##')] for x in f[3].split(';;')], e=f[4])
        else:
            raise ValueError(ln)
        assert len(f) == {'ch': 5, 'mc': 6, 'fx': 7, 'tx': 5, 'mx': 5}[t], (len(f), ln)
        q['q'] = q.pop('q_')
        if pr: q['p'] = 1
        Q[no].append(q)
    return Q

def build():
    parts = []
    for cj in sorted(glob.glob(os.path.join(ROOT, 'grammar', '*_concept.json'))):
        pid = os.path.basename(cj)[:-len('_concept.json')]
        C = json.load(open(cj, encoding='utf8'))
        Q = parse_q(os.path.join(ROOT, 'grammar', pid + '_questions.txt'))
        meta = json.load(open(os.path.join(ROOT, 'grammar', pid + '_meta.json'), encoding='utf8'))
        BL = json.load(open(os.path.join(ROOT, 'grammar', pid + '_blanks.json'), encoding='utf8')) if os.path.exists(os.path.join(ROOT, 'grammar', pid + '_blanks.json')) else {}
        les = []
        for l in C['lessons']:
            c = list(l['c'])
            for li, pat in BL.get(str(l['no']), []):
                plain = re.sub(r'\[\[(.+?)\]\]', lambda m: m.group(1).split('|')[0], pat)
                assert plain in c[li], (l['no'], li, pat, c[li])
                c[li] = c[li].replace(plain, re.sub(r'\[\[(.+?)\]\]', r'{{\1}}', pat), 1)
            l = dict(l, c=c)
            qs = Q.get(l['no'], [])
            for i, q in enumerate(qs): q['id'] = '%s-%d-%d' % (pid, l['no'], i + 1)
            les.append({'id': '%s_%02d' % (pid, l['no']), 'no': l['no'], 'title': meta.get('short', {}).get(str(l['no']), l['title']),
                        'full': l['title'], 'tags': l['tags'], 'c': l['c'], 'qs': qs, 'photo': str(l['no']) in meta.get('photo', [])})
        nf = os.path.join(ROOT, 'grammar', pid + '_note.txt')
        note = [x.rstrip('\n') for x in open(nf, encoding='utf8') if x.strip()] if os.path.exists(nf) else []
        parts.append({'id': pid, 'title': meta['title'], 'sub': meta.get('sub', ''), 'div': meta.get('div', 'mid'), 'lessons': les, 'note': note})
        print(pid, sum(len(l['qs']) for l in les), 'questions', [len(l['qs']) for l in les])
    js = 'const GRP=' + json.dumps(parts, ensure_ascii=False, separators=(',', ':')) + ';'
    P = os.path.join(ROOT, 'index.html')
    s = open(P, encoding='utf8').read()
    code = open(os.path.join(ROOT, 'grammar', 'gr_module.js'), encoding='utf8').read()
    code = code.replace('/*GR-DATA*//*GR-DATA-END*/', js)
    a, b = s.index('/*GR-CODE*/'), s.index('/*GR-CODE-END*/')
    s = s[:a] + '/*GR-CODE*/\n' + code + s[b:]
    open(P, 'w', encoding='utf8').write(s)
    print('index.html updated')

if __name__ == '__main__':
    if sys.argv[1] == 'concept': concept(sys.argv[2], sys.argv[3])
    else: build()
