// PREMIERS GESTES. Textes fixes, volontairement hors du Google Sheet. À FAIRE VALIDER PAR UN PÉDIATRE. [français, arabe]
// Sources : ERC / Resuscitation Council UK 2025 (étouffement, saignement), NHS et ILCOR 2025 (brûlures).
// e = étapes, non = à ne pas faire, apres = quand consulter
const appel=['Faites appeler le 141. Si vous êtes seul, appelez en haut-parleur et commencez tout de suite.','اطلبوا من شخص الاتصال بالرقم 141. إذا كنتم وحدكم، اتصلوا بمكبر الصوت وابدؤوا فوراً.'];
const inconscient=['S’il ne réagit plus, posez-le sur une surface dure et prévenez le 141. Si vous savez le faire, commencez la réanimation : 5 insufflations, puis le massage cardiaque.','إذا لم يعد يستجيب، ضعوه على سطح صلب وأخبروا 141. إذا كنتم تعرفون ذلك، ابدؤوا الإنعاش: 5 نفخات ثم تدليك القلب.'];
const doigt=['Ne cherchez pas l’objet avec le doigt si vous ne le voyez pas.','لا تبحثوا عن الجسم بالإصبع إذا كنتم لا ترونه.'];
const toux=['S’il tousse fort, pleure ou parle, ne le tapez pas : laissez-le tousser et surveillez-le. Agissez s’il n’arrive plus à tousser, à crier ou à respirer.','إذا كان يسعل بقوة أو يبكي أو يتكلم، لا تضربوه على ظهره: اتركوه يسعل وراقبوه. تدخلوا إذا لم يعد قادراً على السعال أو الصراخ أو التنفس.'];
export const gestes=[
{id:'etouffement-bebe',n:['Bébé de moins de 1 an qui s’étouffe','رضيع أقل من سنة يختنق'],i:toux,
 e:[appel,['Couchez-le à plat ventre sur votre avant-bras, posé sur votre cuisse. Tenez sa tête, plus basse que sa poitrine.','ضعوه على بطنه فوق ساعدكم المسنود على فخذكم. أمسكوا رأسه بحيث يكون أخفض من صدره.'],
 ['Donnez jusqu’à 5 claques nettes entre les omoplates.','أعطوه حتى 5 ضربات قوية بين لوحي الكتفين.'],
 ['Si rien ne sort, retournez-le sur le dos, sur vos genoux. Entourez sa poitrine de vos mains et appuyez d’un coup sec avec les deux pouces, au milieu, sur le bas du sternum, jusqu’à 5 fois.','إذا لم يخرج شيء، اقلبوه على ظهره فوق ركبتيكم. أحيطوا صدره بيديكم واضغطوا بقوة وسرعة بالإبهامين وسط الصدر، على أسفل عظم القص، حتى 5 مرات.'],
 ['Recommencez : 5 claques, 5 compressions. Arrêtez dès qu’il tousse, pleure ou respire.','أعيدوا: 5 ضربات ثم 5 ضغطات. توقفوا بمجرد أن يسعل أو يبكي أو يتنفس.'],inconscient],
 non:[['N’appuyez jamais sur le ventre d’un bébé.','لا تضغطوا أبداً على بطن الرضيع.'],doigt],
 apres:['Même si l’objet est sorti, faites examiner l’enfant.','حتى لو خرج الجسم، اعرضوا الطفل على الطبيب.']},
{id:'etouffement-enfant',n:['Enfant de plus de 1 an qui s’étouffe','طفل أكبر من سنة يختنق'],i:toux,
 e:[appel,['Penchez-le en avant et donnez jusqu’à 5 claques nettes entre les omoplates.','اجعلوه ينحني إلى الأمام وأعطوه حتى 5 ضربات قوية بين لوحي الكتفين.'],
 ['Si rien ne sort, placez-vous derrière lui. Mettez un poing entre le nombril et le bas du sternum, et l’autre main par-dessus.','إذا لم يخرج شيء، قفوا خلفه. ضعوا قبضة يدكم بين السرة وأسفل عظم القص، واليد الأخرى فوقها.'],
 ['Tirez d’un coup sec vers vous et vers le haut, jusqu’à 5 fois.','اسحبوا بقوة وسرعة نحوكم وإلى الأعلى، حتى 5 مرات.'],
 ['Recommencez : 5 claques, 5 pressions. Arrêtez dès qu’il tousse, crie ou respire.','أعيدوا: 5 ضربات ثم 5 ضغطات. توقفوا بمجرد أن يسعل أو يصرخ أو يتنفس.'],inconscient],
 non:[doigt],apres:['Après des pressions sur le ventre, l’enfant doit toujours être examiné, même s’il va bien.','بعد الضغط على البطن، يجب دائماً أن يفحص الطبيب الطفل، حتى لو بدا بخير.']},
{id:'brulure',n:['Brûlure','حرق'],
 i:['Électricité : coupez le courant avant de toucher l’enfant. Produit chimique : enlevez les vêtements touchés, rincez longtemps à l’eau et appelez le 141.','الكهرباء: اقطعوا التيار قبل لمس الطفل. مادة كيميائية: انزعوا الملابس الملوثة، اشطفوا طويلاً بالماء واتصلوا بالرقم 141.'],
 e:[['Éloignez l’enfant de la chaleur.','أبعدوا الطفل عن مصدر الحرارة.'],
 ['Faites couler de l’eau fraîche, pas glacée, sur la brûlure pendant 20 minutes.','ضعوا الحرق تحت ماء الصنبور البارد، غير المثلج، لمدة 20 دقيقة.'],
 ['Enlevez les vêtements, la couche et les bijoux autour de la brûlure. Laissez ce qui colle à la peau.','انزعوا الملابس والحفاض والحلي حول الحرق. اتركوا ما هو ملتصق بالجلد.'],
 ['Gardez le reste du corps au chaud : un petit enfant se refroidit vite.','حافظوا على دفء باقي الجسم: الطفل الصغير يبرد بسرعة.'],
 ['Posez dessus un film alimentaire propre, sans l’enrouler, ou un linge propre et sec.','ضعوا فوقه غلافاً بلاستيكياً غذائياً نظيفاً دون لفه، أو قماشاً نظيفاً وجافاً.']],
 non:[['Ni dentifrice, ni beurre, ni huile, ni miel, ni crème, ni glace.','لا معجون أسنان ولا زبدة ولا زيت ولا عسل ولا مرهم ولا ثلج.'],['Ne percez pas les cloques.','لا تفقؤوا الفقاعات.']],
 apres:['Allez aux urgences si c’est un bébé ou un petit enfant, si la brûlure est plus grande que sa main, blanche ou noire, sur le visage, les mains, les pieds, une articulation, les fesses ou les parties intimes, ou due à l’électricité ou à un produit chimique. Appelez le 141 si elle est très étendue ou s’il respire mal.','توجهوا إلى المستعجلات إذا كان رضيعاً أو طفلاً صغيراً، أو إذا كان الحرق أكبر من كف يده، أو أبيض أو أسود، أو على الوجه أو اليدين أو القدمين أو مفصل أو المؤخرة أو الأعضاء التناسلية، أو بسبب الكهرباء أو مادة كيميائية. اتصلوا بالرقم 141 إذا كان واسعاً جداً أو كان يتنفس بصعوبة.']},
{id:'saignement',n:['Saignement abondant','نزيف قوي'],
 i:['Le sang coule beaucoup ou ne s’arrête pas : agissez tout de suite.','الدم يسيل بكثرة أو لا يتوقف: تدخلوا فوراً.'],
 e:[['Appuyez fort sur la plaie avec un linge propre, ou avec la main si vous n’avez rien.','اضغطوا بقوة على الجرح بقماش نظيف، أو باليد إذا لم يتوفر شيء.'],
 ['Faites appeler le 141, ou appelez en haut-parleur sans arrêter d’appuyer.','اطلبوا من شخص الاتصال بالرقم 141، أو اتصلوا بمكبر الصوت دون التوقف عن الضغط.'],
 ['Allongez l’enfant et couvrez-le.','مددوا الطفل وغطوه.'],
 ['Si le linge est plein de sang, ajoutez-en un autre par-dessus et continuez.','إذا امتلأ القماش بالدم، أضيفوا قماشاً آخر فوقه وواصلوا الضغط.'],
 ['Si un bras ou une jambe saigne toujours malgré l’appui, dites-le au 141 : un garrot peut être nécessaire.','إذا استمر نزيف الذراع أو الساق رغم الضغط، أخبروا 141: قد يلزم وضع رباط ضاغط (عاصبة).']],
 non:[['N’enlevez pas le premier linge pour regarder.','لا تنزعوا القماش الأول للنظر إلى الجرح.'],['N’enlevez pas un objet planté : appuyez autour, pas dessus.','لا تنزعوا جسماً مغروساً: اضغطوا حوله لا عليه.']],
 apres:['Une plaie profonde, ouverte ou qui ressaigne doit être vue aux urgences.','الجرح العميق أو المفتوح أو الذي يعود للنزيف يجب فحصه بالمستعجلات.']},
];
export const sources=[['Conseil de réanimation du Royaume-Uni et ERC, 2025','المجلس البريطاني للإنعاش والمجلس الأوروبي للإنعاش، 2025','https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines'],['NHS, brûlures','الخدمة الصحية البريطانية، الحروق','https://www.nhs.uk/conditions/burns-and-scalds/']];
