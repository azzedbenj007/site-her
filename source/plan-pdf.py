# Fabrique documents/plan-patient.pdf (A3 paysage, bilingue) à partir de source/plan.mjs. Usage : python3 source/plan-pdf.py [image.png]
import pathlib,subprocess,json,sys
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent
d=json.loads(subprocess.run(['node','--input-type=module','-e',f"import {{plan,lieux}} from '{R}/source/plan.mjs';console.log(JSON.stringify([plan(0),lieux]))"],capture_output=True,text=True,check=True).stdout)
svg=d[0].replace('>Entrée<','>Entrée  المدخل<').replace('x="1109" y="104" width="290"','x="1054" y="104" width="400"')
li=''.join(f'<li><b class="pn {o["k"]}">{o["n"]}</b><span>{o["nom"][0]}</span><span lang="ar" dir="rtl">{o["nom"][1]}</span></li>' for o in d[1])
css=(R/'assets/style.css').read_text().replace('url(fonts/',f'url({(R/"assets/fonts").as_uri()}/')
h=f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Plan patient</title><style>{css}
@page{{size:A3 landscape;margin:0}}html,body{{width:420mm;height:296.5mm;overflow:hidden;font-size:15pt;print-color-adjust:exact;-webkit-print-color-adjust:exact}}body{{padding:9mm 11mm;display:grid;grid-template:auto 1fr auto/278mm 1fr;gap:5mm 8mm}}
header{{all:unset;grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:10mm}}header img{{height:21mm}}header div:first-of-type{{margin-inline-end:auto}}h1{{font-size:29pt}}header h1+p{{margin:0;font-size:14pt}}.plan{{width:278mm;align-self:start}}
.lieux li{{display:grid;grid-template-columns:36px 1fr auto;gap:10px;align-items:center;padding:1.52mm 0;font-weight:500;line-height:1.2;font-size:13.5pt}}.lieux li:last-child{{border:0}}.lieux [dir]{{text-align:right;max-width:38mm}}
footer{{all:unset;grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:8mm;font-size:12pt}}footer .tel{{background:#c21f30;color:#fff;border-radius:8px;padding:2mm 6mm;font:700 20pt var(--t);white-space:nowrap}}footer p{{margin:0;max-width:none}}</style>
<header><img src="{(R/'assets/logo.png').as_uri() if (R/'assets/logo.png').exists() else next((R/'assets').glob('logo*')).as_uri()}" alt=""><div><h1>Où aller dans l’hôpital ?</h1><p>Hôpital d’Enfants de Rabat, GST-RSK</p></div><div lang="ar" dir="rtl"><h1>إلى أين تتوجهون داخل المستشفى؟</h1><p>مستشفى الأطفال بالرباط</p></div></header>
{svg}<ol class="lieux">{li}</ol>
<footer><span class="tel">Urgence 141 مستعجلات</span><p>Projet, à valider par l’hôpital. Schéma sans échelle. Pointillés : chemin possible vers les urgences (rouge) et vers les consultations (bleu).</p><p lang="ar" dir="rtl">مشروع في انتظار مصادقة المستشفى. رسم بدون سلم. النقط: مسار ممكن نحو المستعجلات (أحمر) ونحو الاستشارات (أزرق).</p></footer></html>'''
f=R/'documents/_plan.html';f.write_text(h,encoding='utf8')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);q=b.new_page(viewport={'width':1587,'height':1122},device_scale_factor=2);q.goto(f.as_uri());q.wait_for_timeout(400)
    print(q.evaluate("[document.body.scrollHeight,document.body.clientHeight,document.querySelector('footer').getBoundingClientRect().bottom,document.querySelector('.lieux').getBoundingClientRect().bottom]"))
    q.pdf(path=str(R/'documents/plan-patient.pdf'),prefer_css_page_size=True,print_background=True)
    if len(sys.argv)>1:q.screenshot(path=sys.argv[1])
    b.close()
f.unlink()
