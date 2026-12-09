"""워크시트 .docx -> 줄 목록 (표는 'T:' + 셀을 ' | '로 연결)"""
import sys, re, zipfile, html, json
def lines(path):
    x = zipfile.ZipFile(path).read('word/document.xml').decode('utf8')
    body = re.search(r'<w:body>(.*)</w:body>', x, re.S).group(1)
    out = []
    def ptext(p):
        p = re.sub(r'<w:tab/>', '<w:t>\t</w:t>', p)
        return html.unescape(''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', p)))
    pos = 0
    for m in re.finditer(r'<w:tbl>.*?</w:tbl>|<w:p[ >].*?</w:p>|<w:p/>', body, re.S):
        blk = m.group(0)
        if blk.startswith('<w:tbl>'):
            for row in re.findall(r'<w:tr[ >].*?</w:tr>', blk, re.S):
                cells = [' '.join(ptext(p).strip() for p in re.findall(r'<w:p[ >].*?</w:p>', c, re.S)).strip()
                         for c in re.findall(r'<w:tc>.*?</w:tc>', row, re.S)]
                if len(cells) == 1:
                    for p in re.findall(r'<w:p[ >].*?</w:p>', row, re.S):
                        t = ptext(p).strip()
                        if t: out.append(t)
                else:
                    out.append('T:' + ' | '.join(cells))
        else:
            t = ptext(blk).strip()
            if t: out.append(t)
    return out
if __name__ == '__main__':
    print(json.dumps(lines(sys.argv[1]), ensure_ascii=False, indent=0))
