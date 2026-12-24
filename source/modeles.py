# Fabrique les modèles PDF (documents/). Usage : python3 source/modeles.py  (nécessite playwright et Chrome)
import pathlib
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent
L='<i class="l"></i>'
def ch(*a): return ''.join(f'<div class="c"><span>{x}</span>{L}</div>' for x in a)
def cb(*a): return '<ul>'+''.join(f'<li><b></b>{x}</li>' for x in a)+'</ul>'
def z(t,n): return f'<h2>{t}</h2>'+f'<div class="z">{L*n}</div>'
D={
'fiche-enfant':[('Fiche de l’enfant pour les urgences','Remplissez-la à l’avance et gardez-la avec le carnet de santé.',
 '<h2>L’enfant</h2>'+ch('Nom et prénom','Date de naissance','Poids (kg) et date de la pesée')+'<h2>Personnes à prévenir</h2>'+ch('Parent 1, téléphone','Parent 2, téléphone')+'<h2>Santé</h2>'+ch('Allergies','Maladies connues','Opérations passées','Groupe sanguin, si connu','Médecin traitant, téléphone')+cb('Vaccins à jour (carnet de santé joint)')+z('Médicaments en cours : nom, dose, heure',3)+z('Que se passe-t-il ? Depuis quand ?',3)),
 ('بطاقة معلومات الطفل للمستعجلات','املؤوها مسبقاً واحتفظوا بها مع الدفتر الصحي.',
 '<h2>الطفل</h2>'+ch('الاسم العائلي والشخصي','تاريخ الازدياد','الوزن (كلغ) وتاريخ القياس')+'<h2>الأشخاص الواجب إخبارهم</h2>'+ch('أحد الوالدين، الهاتف','الوالد الآخر، الهاتف')+'<h2>الصحة</h2>'+ch('الحساسية','الأمراض المعروفة','العمليات السابقة','فصيلة الدم إن كانت معروفة','الطبيب المعالج، الهاتف')+cb('التلقيحات محينة (الدفتر الصحي مرفق)')+z('الأدوية الحالية: الاسم والجرعة والوقت',3)+z('ماذا يحدث؟ منذ متى؟',3))],
'liste-hospitalisation':[('Liste pour préparer l’hospitalisation','Cochez au fur et à mesure.',
 '<h2>Papiers</h2>'+cb('Ordonnance d’admission ou convocation','Pièce d’identité du parent ou du représentant légal','Document d’état civil de l’enfant','Carte ou attestation d’assurance maladie','Carnet de santé','Analyses, radios et ordonnances')+'<h2>Affaires de l’enfant</h2>'+cb('Pyjama, sous-vêtements, chaussons','Brosse à dents, savon, serviette','Couches et biberon pour un bébé','Jouet préféré, propre','Médicaments en cours')+'<h2>À demander</h2>'+cb('Heure d’arrivée et consignes de jeûne','Présence d’un parent la nuit','Heures de visite')+ch('Date et heure de l’admission','Service et téléphone')+z('Mes questions au médecin',4)),
 ('لائحة التحضير للاستشفاء','ضعوا علامة أمام كل عنصر جاهز.',
 '<h2>الوثائق</h2>'+cb('وصفة القبول أو الاستدعاء','بطاقة هوية الوالد أو الممثل القانوني','وثيقة الحالة المدنية للطفل','بطاقة أو شهادة التأمين الصحي','الدفتر الصحي','التحاليل وصور الأشعة والوصفات')+'<h2>أغراض الطفل</h2>'+cb('بيجاما وملابس داخلية وخف','فرشاة أسنان وصابون ومنشفة','حفاضات ورضّاعة للرضيع','لعبته المفضلة، نظيفة','الأدوية الحالية')+'<h2>أسئلة يجب طرحها</h2>'+cb('ساعة الوصول وتعليمات الصيام','بقاء أحد الوالدين ليلاً','أوقات الزيارة')+ch('تاريخ وساعة القبول','المصلحة والهاتف')+z('أسئلتي للطبيب',4))],
'autorisation-sortie':[('Autorisation de venir chercher l’enfant','À remettre au service, avec une copie des deux pièces d’identité.',
 '<h2>Je soussigné(e), père, mère ou représentant légal</h2>'+ch('Nom et prénom','N° de pièce d’identité','Lien avec l’enfant','Téléphone')+'<h2>Autorise</h2>'+ch('Nom et prénom','N° de pièce d’identité','Lien avec l’enfant','Téléphone')+'<h2>À accompagner mon enfant à sa sortie de l’hôpital</h2>'+ch('Nom et prénom de l’enfant','Date de naissance','Service','Date de sortie prévue')+ch('Fait à, le')+'<div class="s">Signature</div>'),
 ('ترخيص لشخص آخر بأخذ الطفل','يُسلم للمصلحة مع نسخة من بطاقتي الهوية.',
 '<h2>أنا الموقع أسفله، الأب أو الأم أو الممثل القانوني</h2>'+ch('الاسم العائلي والشخصي','رقم بطاقة الهوية','العلاقة بالطفل','الهاتف')+'<h2>أرخص للسيد(ة)</h2>'+ch('الاسم العائلي والشخصي','رقم بطاقة الهوية','العلاقة بالطفل','الهاتف')+'<h2>بمرافقة طفلي عند خروجه من المستشفى</h2>'+ch('اسم الطفل الكامل','تاريخ الازدياد','المصلحة','تاريخ الخروج المتوقع')+ch('حرر بـ، بتاريخ')+'<div class="s">التوقيع</div>')],
'demande-dossier':[('Demande de dossier médical ou de certificat','À l’attention de la direction de l’Hôpital d’Enfants de Rabat.',
 '<h2>Demandeur : père, mère ou représentant légal</h2>'+ch('Nom et prénom','N° de pièce d’identité','Lien avec l’enfant','Téléphone')+'<h2>Enfant</h2>'+ch('Nom et prénom','Date de naissance','Service','Dates du séjour ou de la consultation','N° de dossier, si connu')+'<h2>Je demande</h2>'+cb('un résumé du dossier médical','une copie du dossier médical','un compte rendu d’hospitalisation ou d’opération','un certificat (préciser l’usage ci-dessous)')+z('Précisions',2)+'<h2>Pièces jointes</h2>'+cb('Copie de ma pièce d’identité','Document prouvant le lien avec l’enfant')+ch('Fait à, le')+'<div class="s">Signature</div>'),
 ('طلب الملف الطبي أو شهادة','إلى إدارة مستشفى الأطفال بالرباط.',
 '<h2>صاحب الطلب: الأب أو الأم أو الممثل القانوني</h2>'+ch('الاسم العائلي والشخصي','رقم بطاقة الهوية','العلاقة بالطفل','الهاتف')+'<h2>الطفل</h2>'+ch('الاسم العائلي والشخصي','تاريخ الازدياد','المصلحة','تواريخ الإقامة أو الاستشارة','رقم الملف إن كان معروفاً')+'<h2>أطلب</h2>'+cb('ملخصاً للملف الطبي','نسخة من الملف الطبي','تقرير الاستشفاء أو العملية','شهادة (يرجى تحديد الغرض أسفله)')+z('توضيحات',2)+'<h2>الوثائق المرفقة</h2>'+cb('نسخة من بطاقة هويتي','وثيقة تثبت العلاقة بالطفل')+ch('حرر بـ، بتاريخ')+'<div class="s">التوقيع</div>')],
}
F=(R/'assets/fonts').as_uri()
CSS=''.join(f"@font-face{{font-family:R;src:url({F}/readex-pro-{a}-wght-normal.woff2);font-weight:160 700;unicode-range:{u}}}" for a,u in(('arabic','U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFC'),('latin','U+0000-00FF,U+0152-0153,U+2000-206F')))+'''
@page{size:A4;margin:15mm 17mm}*{box-sizing:border-box}body{font:300 11pt/1.4 R;color:#113d52;margin:0}h1{font-size:19pt;font-weight:600;line-height:1.3;margin:0}h2{font-size:12pt;font-weight:600;margin:13px 0 4px;border-bottom:1.5px solid #187a5c;padding-bottom:3px}
.p{margin:3px 0 4px}.c{display:flex;align-items:flex-end;gap:10px;min-height:32px}.c span{white-space:nowrap}.l{flex:1;border-bottom:1px dotted #456472;height:20px;display:block}.z .l{height:30px}
ul{list-style:none;padding:0;margin:5px 0}li{display:flex;gap:10px;align-items:center;padding:3.5px 0}li b{width:14px;height:14px;border:1.5px solid #113d52;border-radius:2px;flex:none}.s{margin-top:12px;min-height:60px;margin-inline-start:55%}footer{border-top:1px solid #cde0d9;margin-top:12px;padding-top:6px;font-size:9pt}'''
if __name__=='__main__':
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',args=['--no-sandbox'])
        for k,v in D.items():
            for (h,i,c),l in zip(v,('fr','ar')):
                n={'fr':'Modèle d’aide, non officiel. L’hôpital peut demander son propre formulaire. Ne l’envoyez pas par internet. Urgence : 141.','ar':'نموذج للمساعدة، غير رسمي. قد يطلب المستشفى مطبوعه الخاص. لا ترسلوه عبر الإنترنت. المستعجلات: 141.'}[l]
                f=R/f'documents/_{k}.html';f.write_text(f'<!doctype html><html lang="{l}" dir="{"rtl" if l=="ar" else "ltr"}"><meta charset="utf-8"><title>{h}</title><style>{CSS}</style><h1>{h}</h1><p class="p">{i}</p>{c}<footer>{n}</footer></html>',encoding='utf8')
                q=b.new_page();q.goto(f.as_uri());q.evaluate('document.fonts.ready');q.pdf(path=str(R/f'documents/{k}-{l}.pdf'),prefer_css_page_size=True,print_background=True,tagged=True);q.close();f.unlink()
        b.close()
