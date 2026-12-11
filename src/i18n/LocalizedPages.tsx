import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useContent, type Content } from '../store/ContentContext';
import type { Article } from '../data/articles';
import { Arrow, CTABand, FaqList, Label, SectionTop } from '../components/UI';
import { useLanguage } from './Language';

const images = ['/images/articles/legal-office.jpg', '/images/articles/law-book.jpg', '/images/articles/courthouse.jpg', '/images/articles/justice-scales.jpg'];

const articleText = {
  en: {
    'separation-comprendre-vos-droits': ['Separation: understand your rights before deciding', 'Questions to ask, documents to gather and steps to anticipate when separation changes family life.', 'Family law'],
    'contrat-commercial-clauses-protectrices': ['Commercial contracts: clauses that protect your business', 'Payment, termination and liability: key points that turn a contract into a practical safeguard.', 'Business law'],
    'succession-etapes-cles': ['Inheritance: key steps for planning with confidence', 'Inventory, relatives’ rights and distribution: a methodical approach to inheritance matters.', 'Family law'],
    'litige-civil-premiers-reflexes': ['Civil dispute: what to do from the first day', 'What you say, write and retain can affect the outcome. Practical steps to preserve your rights.', 'Civil law'],
    'divorce-mediation-ou-procedure': ['Divorce: mediation or court proceedings?', 'Understand the difference between a negotiated agreement and a court decision.', 'Family law'],
    'creer-son-entreprise-fondamentaux': ['Starting a business: the legal essentials', 'Make sound founding decisions and build on secure legal foundations.', 'Business law'],
  },
  ar: {
    'separation-comprendre-vos-droits': ['الانفصال: افهموا حقوقكم قبل اتخاذ القرار', 'الأسئلة والوثائق والخطوات التي ينبغي توقعها عندما يغيّر الانفصال التوازن الأسري.', 'قانون الأسرة'],
    'contrat-commercial-clauses-protectrices': ['العقد التجاري: بنود تحمي نشاطكم', 'الدفع والفسخ والمسؤولية: نقاط أساسية تجعل العقد أداة فعلية للحماية.', 'قانون الأعمال'],
    'succession-etapes-cles': ['الميراث: خطوات أساسية للتخطيط باطمئنان', 'الجرد وحقوق الأقارب والقسمة: معالجة مسائل الميراث بمنهجية ودون تسرع.', 'قانون الأسرة'],
    'litige-civil-premiers-reflexes': ['نزاع مدني: ما ينبغي فعله منذ اليوم الأول', 'خطوات عملية للمحافظة على حقوقكم منذ بداية النزاع.', 'القانون المدني'],
    'divorce-mediation-ou-procedure': ['الطلاق: وساطة أم إجراءات قضائية؟', 'تعرّفوا إلى الفرق بين اتفاق تفاوضي وحكم قضائي.', 'قانون الأسرة'],
    'creer-son-entreprise-fondamentaux': ['تأسيس شركة: الأساسيات القانونية', 'قرارات تأسيسية سليمة لبناء النشاط على أسس قانونية آمنة.', 'قانون الأعمال'],
  },
} as const;

const copy = {
  en: {
    home: 'Home', firm: 'THE FIRM', firmTitle: ['A fair defence.', 'A complete commitment.'], firmAside: 'A conviction and a commitment.', firmLead: 'Behind every case is a story that deserves to be heard.', firmP1: 'Hanen Sayari provides legal support founded on listening, rigour and trust. Every situation is unique, and the legal response should be too.', firmP2: 'From the first conversation to the resolution of your matter, the firm keeps your interests at the heart of its work.', discover: 'Discover the firm', portraitCaption: 'Lawyer Hanen Sayari — attentive to every case.',
    heroKicker: 'LAW FIRM · ADVICE & REPRESENTATION', heroTitle: 'LAWYER', heroScript: ['The strength of the law,', 'with a human touch.'], heroDescription: 'By your side to defend your rights with clarity, rigour and commitment.', appointment: 'Book an appointment', scroll: 'SCROLL',
    practices: 'PRACTICE AREAS', practicesAside: 'Expertise dedicated to protecting your rights.', practicesTitle: ['For every situation,', 'a tailored response.'], practicesIntro: 'Advice, support and representation focused on clear, practical solutions.', allPractices: 'All practice areas',
    approach: 'OUR APPROACH', approachAside: 'A relationship built on trust.', approachTitle: ['By your side,', 'at every stage.'], approachIntro: 'A clear and attentive method to help you understand your options and make informed decisions.', methodLink: 'Understand our approach',
    journal: 'INSIGHTS', journalAside: 'Clear guidance to help you understand.', journalTitle: ['Understand the law', 'to decide with confidence.'], journalIntro: 'Accessible articles on the legal questions facing individuals and businesses.', allArticles: 'All articles',
    questions: 'FREQUENTLY ASKED QUESTIONS', questionsTitle: ['Your questions,', 'our answers.'], questionsIntro: 'Helpful guidance so you can begin with confidence.', allQuestions: 'View all questions',
    contact: 'CONTACT THE FIRM', contactTitle: ['Let’s discuss', 'your situation.'], contactIntro: 'Do you need advice or have a legal step to take? Write to the firm to begin a confidential conversation.', contactPage: 'Go to the contact page',
    services: [
      { slug: 'family-law', title: 'Family law', short: 'Separation, parentage, inheritance and protection of your loved ones.', description: 'Attentive legal support through important family matters, helping you understand your rights and protect what matters most.', topics: ['Divorce & separation', 'Children & maintenance', 'Parentage', 'Inheritance', 'Protection of persons'] },
      { slug: 'civil-law', title: 'Civil law', short: 'Contracts, liability and compensation for harm.', description: 'Advice and representation in contractual disputes, civil liability, property matters and compensation claims.', topics: ['Contracts', 'Civil liability', 'Loss & compensation', 'Property', 'Enforcement'] },
      { slug: 'business-law', title: 'Business law', short: 'Protect your activity, contracts and commercial relationships.', description: 'Clear legal solutions for entrepreneurs, from prevention and contract review to commercial disputes.', topics: ['Business formation', 'Commercial contracts', 'Shareholder relations', 'Debt recovery', 'Business difficulties'] },
      { slug: 'litigation', title: 'Litigation & representation', short: 'A carefully prepared defence at every stage.', description: 'A rigorous strategy from initial assessment through negotiation, proceedings and enforcement.', topics: ['Civil litigation', 'Commercial litigation', 'Appeals', 'Negotiation & mediation', 'Enforcement of judgments'] },
    ],
    steps: [
      { title: 'Listen', text: 'A confidential first conversation to understand your situation and priorities.', detail: 'We begin with your account, identify the key facts and documents, and clarify the questions that need to be examined.' },
      { title: 'Analyse', text: 'A careful review of the facts, documents and applicable law.', detail: 'The available options are presented with their benefits, limits and expected timescales.' },
      { title: 'Act', text: 'A clear strategy, shared priorities and determined action.', detail: 'Negotiation, correspondence, mediation or proceedings: each action follows the strategy agreed with you.' },
      { title: 'Support', text: 'Regular updates and continued availability until the matter is resolved.', detail: 'The firm remains available through implementation and keeps you informed of important developments.' },
    ],
    values: [
      { title: 'Listening', text: 'Your story matters as much as your file. The first conversation makes room for your questions and priorities.' },
      { title: 'Rigour', text: 'Documents and applicable law are reviewed carefully so that advice rests on serious analysis.' },
      { title: 'Confidentiality', text: 'Professional secrecy protects every conversation and document shared with the firm.' },
      { title: 'Commitment', text: 'Attentive follow-up and clear information throughout your matter.' },
    ],
    faqs: [
      { question: 'What happens at a first appointment?', answer: 'We discuss your situation, review useful documents and consider the next steps in complete confidence.' },
      { question: 'What documents should I prepare?', answer: 'Bring relevant correspondence, contracts, decisions and supporting documents. A specific list can be provided.' },
      { question: 'Can I request advice remotely?', answer: 'Initial contact can be made by email. Remote appointment arrangements depend on the nature of your matter.' },
      { question: 'How will my case be followed up?', answer: 'The firm keeps you informed of important steps, documents and deadlines.' },
      { question: 'Is my information confidential?', answer: 'Yes. Lawyer-client communications are protected by professional secrecy.' },
      { question: 'How can I contact the firm?', answer: 'You can contact the firm by email or through the contact form.' },
    ],
    quote: 'A legal decision can only be made with confidence. That confidence is built through listening and clear explanations.',
    role: 'LAWYER', confidential: 'A confidential first conversation', next: 'TAKE THE NEXT STEP',
  },
  ar: {
    home: 'الرئيسية', firm: 'المكتب', firmTitle: ['دفاع عادل.', 'والتزام كامل.'], firmAside: 'قناعة والتزام.', firmLead: 'وراء كل ملف حكاية تستحق أن تُسمع.', firmP1: 'ترافق الأستاذة حنان السياري موكليها وفق نهج يقوم على الإنصات والجدية والثقة. فلكل وضع خصوصيته ولكل قضية جوابها القانوني المناسب.', firmP2: 'من اللقاء الأول إلى تسوية القضية، يضع المكتب مصالحكم في صميم عمله ويساعدكم على التقدم باطمئنان.', discover: 'اكتشفوا المكتب', portraitCaption: 'الأستاذة حنان السياري — عناية خاصة بكل ملف.',
    heroKicker: 'مكتب محاماة · استشارة ودفاع', heroTitle: 'الأستاذة', heroScript: ['قوة القانون،', 'مع حسن الإنصات.'], heroDescription: 'إلى جانبكم للدفاع عن حقوقكم بكل وضوح وجدية والتزام.', appointment: 'حجز موعد', scroll: 'اكتشفوا المزيد',
    practices: 'مجالات التدخل', practicesAside: 'خبرة قانونية في خدمة حقوقكم.', practicesTitle: ['لكل وضع،', 'حل قانوني مناسب.'], practicesIntro: 'استشارة ومرافقة ودفاع تتجه نحو حلول واضحة وعملية.', allPractices: 'كل مجالات التدخل',
    approach: 'منهجيتنا', approachAside: 'علاقة تقوم أولاً على الثقة.', approachTitle: ['إلى جانبكم،', 'في كل مرحلة.'], approachIntro: 'منهجية واضحة ومتأنية تساعدكم على فهم الخيارات واتخاذ القرار المناسب.', methodLink: 'تعرّفوا إلى منهجيتنا',
    journal: 'المقالات', journalAside: 'معلومات تساعدكم على فهم أفضل.', journalTitle: ['فهم القانون', 'لاتخاذ القرار بثقة.'], journalIntro: 'مقالات واضحة حول المسائل القانونية التي تهم الأفراد والمؤسسات.', allArticles: 'كل المقالات',
    questions: 'الأسئلة الشائعة', questionsTitle: ['أسئلتكم،', 'وإجاباتنا.'], questionsIntro: 'معلومات أساسية لبدء إجراءاتكم بكل ثقة.', allQuestions: 'كل الأسئلة',
    contact: 'الاتصال بالمكتب', contactTitle: ['لنتحدث عن', 'وضعكم.'], contactIntro: 'هل لديكم سؤال أو تحتاجون إلى استشارة؟ راسلوا المكتب لبدء تواصل أول في إطار من السرية.', contactPage: 'الانتقال إلى صفحة الاتصال',
    services: [
      { slug: 'family-law', title: 'قانون الأسرة', short: 'الطلاق والنسب والميراث وحماية الأسرة.', description: 'مرافقة قانونية متأنية في مسائل الأسرة لمساعدتكم على فهم حقوقكم وحماية مصالحكم ومصالح أبنائكم.', topics: ['الطلاق والانفصال', 'الحضانة والنفقة', 'النسب', 'الميراث', 'حماية الأشخاص'] },
      { slug: 'civil-law', title: 'القانون المدني', short: 'العقود والمسؤولية والتعويض عن الأضرار.', description: 'استشارة ودفاع في النزاعات التعاقدية والمسؤولية المدنية والملكية وطلبات التعويض.', topics: ['العقود', 'المسؤولية المدنية', 'الأضرار والتعويض', 'الملكية', 'تنفيذ الالتزامات'] },
      { slug: 'business-law', title: 'قانون الأعمال', short: 'حماية النشاط والعقود والعلاقات التجارية.', description: 'حلول قانونية واضحة لأصحاب المشاريع، من الوقاية وصياغة العقود إلى النزاعات التجارية.', topics: ['تأسيس الشركات', 'العقود التجارية', 'علاقات الشركاء', 'استخلاص الديون', 'صعوبات المؤسسات'] },
      { slug: 'litigation', title: 'النزاعات والدفاع', short: 'دفاع مدروس ومُعدّ في كل مرحلة.', description: 'استراتيجية دقيقة من دراسة الملف الأولى إلى التفاوض والتقاضي وتنفيذ الأحكام.', topics: ['النزاعات المدنية', 'النزاعات التجارية', 'الاستئناف', 'التفاوض والوساطة', 'تنفيذ الأحكام'] },
    ],
    steps: [
      { title: 'الإنصات', text: 'تواصل أول وسري لفهم وضعكم وأولوياتكم.', detail: 'نبدأ بالاستماع إليكم وتحديد الوقائع والوثائق والمسائل القانونية التي تستوجب الدراسة.' },
      { title: 'التحليل', text: 'دراسة دقيقة للوقائع والوثائق والقانون المعمول به.', detail: 'نعرض الخيارات المتاحة ومزاياها وحدودها والآجال التي ينبغي توقعها.' },
      { title: 'العمل', text: 'استراتيجية واضحة وأولويات متفق عليها وإجراءات حازمة.', detail: 'التفاوض أو المراسلات أو الوساطة أو التقاضي: كل إجراء يندرج ضمن الاستراتيجية المتفق عليها.' },
      { title: 'المرافقة', text: 'متابعة وإعلام منتظم إلى حين تسوية القضية.', detail: 'يبقى المكتب إلى جانبكم ويطلعكم على كل تطور مهم في الملف.' },
    ],
    values: [
      { title: 'الإنصات', text: 'حكايتكم لا تقل أهمية عن ملفكم، لذلك نخصص الوقت لأسئلتكم وأولوياتكم.' },
      { title: 'الجدية', text: 'تتم دراسة الوثائق والنصوص بعناية حتى تستند المشورة إلى تحليل قانوني متين.' },
      { title: 'السرية', text: 'تحمي السرية المهنية كل المحادثات والوثائق التي تشاركونها مع المكتب.' },
      { title: 'الالتزام', text: 'متابعة متأنية ومعلومات واضحة طوال مراحل الملف.' },
    ],
    faqs: [
      { question: 'كيف يتم اللقاء الأول؟', answer: 'نناقش وضعكم ونراجع الوثائق المفيدة ونحدد الخطوات المقبلة في إطار من السرية.' },
      { question: 'ما الوثائق التي ينبغي إعدادها؟', answer: 'اجمعوا المراسلات والعقود والأحكام والوثائق ذات الصلة، ويمكن للمكتب تقديم قائمة دقيقة.' },
      { question: 'هل يمكن طلب استشارة عن بعد؟', answer: 'يمكن بدء التواصل بالبريد الإلكتروني، وتُحدد إمكانية اللقاء عن بعد بحسب القضية.' },
      { question: 'كيف تتم متابعة ملفي؟', answer: 'يطلعكم المكتب على المراحل المهمة والوثائق المطلوبة والآجال.' },
      { question: 'هل تبقى معلوماتي سرية؟', answer: 'نعم، تحمي السرية المهنية المراسلات بين المحامي وموكله.' },
      { question: 'كيف أتواصل مع المكتب؟', answer: 'يمكنكم التواصل بالبريد الإلكتروني أو عبر نموذج الاتصال.' },
    ],
    quote: 'لا يمكن اتخاذ قرار قانوني بثقة إلا من خلال حسن الإنصات والشرح الواضح.',
    role: 'محامية', confidential: 'تواصل أول في إطار من السرية', next: 'الخطوة التالية',
  },
} as const;

type LocalCopy = typeof copy.en | typeof copy.ar;
function translatedArticles(content: Content, language: 'en' | 'ar'): Article[] {
  const translations = articleText[language];
  return content.articles.filter(article => article.status !== 'draft').map(article => {
    const translated = translations[article.slug as keyof typeof translations];
    return translated ? { ...article, title: translated[0], excerpt: translated[1], category: translated[2], date: new Intl.DateTimeFormat(language === 'ar' ? 'ar-TN' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(article.dateISO)), readTime: language === 'ar' ? '٦ دقائق' : '6 min', imageAlt: translated[0] } : article;
  });
}

function LocalHero({ label, title, intro, aside, home }: { label: string; title: ReactNode; intro: string; aside?: ReactNode; home: string }) {
  return <section className="page-hero"><div className="page-hero-glow" /><div className="container"><div className="page-crumb"><Link to="/">{home}</Link><span>/</span><span>{label}</span></div><div className="page-hero-grid"><div className="reveal"><Label number="01">{label}</Label><h1>{title}</h1></div><div className="page-hero-aside reveal"><p>{intro}</p>{aside}</div></div><div className="page-hero-rule" /></div></section>;
}

function LocalArticleCard({ article, language }: { article: Article; language: 'en' | 'ar' }) {
  const read = language === 'ar' ? 'قراءة المقال' : 'Read article';
  const reading = language === 'ar' ? 'للقراءة' : 'read';
  return <article className="article-card"><Link to={`/articles/${article.slug}`} className="article-card-image" aria-label={`${read}: ${article.title}`}><img src={article.cover} alt={article.imageAlt} loading="lazy" /><span className="article-category">{article.category}</span></Link><div className="article-card-body"><p className="article-meta"><span>{article.date}</span><span>·</span><span>{article.readTime} {reading}</span></p><h3><Link to={`/articles/${article.slug}`}>{article.title}</Link></h3><p className="article-excerpt">{article.excerpt}</p><Link className="article-read" to={`/articles/${article.slug}`}>{read} <Arrow diagonal /></Link></div></article>;
}

function LocalContactForm({ c, defaultDomain }: { c: LocalCopy; defaultDomain?: string }) {
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);
  const { addMessage } = useContent();
  const language = useLanguage().language as 'en' | 'ar';
  const modes = language === 'ar' ? ['في المكتب', 'عن بعد (فيديو)', 'هاتفياً'] : ['In person', 'Video call', 'Phone'];
  const [mode, setMode] = useState(modes[0]);
  const text = language === 'ar'
    ? { name: 'الاسم', email: 'البريد الإلكتروني', phone: 'رقم الهاتف (اختياري)', subject: 'موضوع الطلب', modeLabel: 'صيغة اللقاء المفضلة', message: 'رسالتكم', send: 'إرسال الرسالة', sending: 'جارٍ الإرسال…', success: 'تم إرسال رسالتكم إلى المكتب بنجاح.', error: 'تعذر إرسال الرسالة. يرجى المحاولة مجدداً.', warning: 'رد سري خلال 24 إلى 48 ساعة عمل. يرجى عدم إرسال وثائق حساسة.' }
    : { name: 'Your name', email: 'Email address', phone: 'Phone (optional)', subject: 'Nature of your enquiry', modeLabel: 'Preferred format', message: 'Your message', send: 'Send message', sending: 'Sending…', success: 'Your message has been sent to the firm. We aim to reply within 24–48 business hours.', error: 'Unable to send your message. Please try again.', warning: 'Confidential reply within 24–48 business hours. Do not submit sensitive documents.' };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setIsError(false);
    setStatus(text.sending);
    try {
      await addMessage({
        name: String(data.get('name')),
        email: String(data.get('email')),
        phone: String(data.get('phone') || ''),
        domain: String(data.get('domain')),
        message: `[${text.modeLabel}: ${mode}]\n\n${String(data.get('message')).trim()}`,
      });
      form.reset();
      setMode(modes[0]);
      setStatus(text.success);
    } catch {
      setIsError(true);
      setStatus(text.error);
    }
  };
  if (import.meta.env.VITE_PREVIEW_MODE === 'true') return <p className="localized-preview-form">{language === 'ar' ? 'نموذج الاتصال معطل في نسخة المعاينة.' : 'The contact form is disabled in this preview.'}</p>;
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label>{text.name}<input name="name" required autoComplete="name" /></label><label>{text.email}<input name="email" type="email" required autoComplete="email" /></label></div>
    <div className="form-row"><label>{text.phone}<input name="phone" type="tel" autoComplete="tel" /></label><label>{text.subject}<select name="domain" defaultValue={defaultDomain || c.services[0]?.title}>{c.services.map(item => <option key={item.slug}>{item.title}</option>)}</select></label></div>
    <div className="form-mode-group" role="group" aria-label={text.modeLabel}><span className="form-mode-label">{text.modeLabel}</span><div className="form-mode-options">{modes.map(item => <button key={item} type="button" className={`form-mode-pill ${mode === item ? 'is-active' : ''}`} aria-pressed={mode === item} onClick={() => setMode(item)}>{item}</button>)}</div></div>
    <label>{text.message}<textarea name="message" required rows={4} /></label>
    <div className="form-bottom"><p>{text.warning}</p><button className="button button-gold" type="submit">{text.send} <Arrow /></button></div>
    {status && <p className={`form-status ${isError ? 'is-error' : ''}`} role="status">{status}</p>}
  </form>;
}

function HomePage({ c, content, language }: { c: LocalCopy; content: Content; language: 'en' | 'ar' }) {
  const site = content.site; const name = language === 'ar' ? 'حنان السياري' : site.name; const articles = translatedArticles(content, language).slice(0, 3);
  return <>
    <section className="hero" id="accueil" aria-labelledby="hero-title"><div className="hero-image" style={{ backgroundImage: `url('${site.heroImage}')` }} /><div className="hero-shade" /><div className="hero-content container"><p className="hero-kicker entrance"><span className="gold-line" /> {c.heroKicker}</p><h1 id="hero-title" className="hero-title entrance">{c.heroTitle}<br /><span>{name}</span></h1><p className={`hero-script entrance ${language === 'ar' ? 'arabic-hero-script' : ''}`}>{language === 'ar' ? <><span className="arabic-hero-primary">{c.heroScript[0]}</span> <em><span className="arabic-hero-accent">{c.heroScript[1]}</span></em></> : <>{c.heroScript[0]} <em>{c.heroScript[1]}</em></>}</p><p className={`hero-description entrance ${language === 'ar' ? 'arabic-hero-description' : ''}`}>{language === 'ar' ? <span>{c.heroDescription}</span> : c.heroDescription}</p><div className="hero-actions entrance"><Link className="button button-gold" to="/contact">{c.appointment} <Arrow /></Link><Link className="text-link" to="/le-cabinet">{c.discover} <Arrow diagonal /></Link></div></div><a className="scroll-cue" href="#cabinet" onClick={event => { event.preventDefault(); document.getElementById('cabinet')?.scrollIntoView({ behavior: 'smooth' }); }}><span>{c.scroll}</span><span className="scroll-line" /></a><div className="hero-bottom-rule" /></section>
    <section className="about section-pad" id="cabinet"><div className="container"><SectionTop number="01" aside={c.firmAside}>{c.firm}</SectionTop><div className="about-grid"><div className="about-heading reveal"><h2>{c.firmTitle[0]}<br /><em>{c.firmTitle[1]}</em></h2><p className="about-lead">{c.firmLead}</p></div><div className="about-body reveal"><p>{c.firmP1}</p><p>{c.firmP2}</p><Link className="underlined-link" to="/le-cabinet">{c.discover} <Arrow diagonal /></Link></div></div><div className="about-media reveal"><div className="about-feature"><img src={site.portrait} alt={name} loading="lazy" /><span>{c.portraitCaption}</span></div></div></div></section>
    <section className="expertise section-pad" id="expertises"><div className="container"><SectionTop number="02" aside={c.practicesAside}>{c.practices}</SectionTop><div className="expertise-intro reveal"><h2>{c.practicesTitle[0]}<br /><em>{c.practicesTitle[1]}</em></h2><p>{c.practicesIntro}</p></div><div className="service-list">{c.services.map((service, index) => <div className="service-item reveal" key={service.slug}><Link className="service-button home-service-link" to={`/expertises#${service.slug}`}><span className="service-number">0{index + 1}</span><span className="service-title">{service.title}</span><span className="service-arrow"><Arrow diagonal /></span></Link><div className="service-inline-short"><p>{service.short}</p></div></div>)}</div><div className="expertise-more"><Link className="button button-outline-gold" to="/expertises">{c.allPractices} <Arrow /></Link></div></div></section>
    <section className="approach section-pad" id="approche"><div className="container"><SectionTop number="03" aside={c.approachAside}>{c.approach}</SectionTop><div className="approach-header reveal"><h2>{c.approachTitle[0]}<br /><em>{c.approachTitle[1]}</em></h2><p>{c.approachIntro}</p></div><div className="steps">{c.steps.slice(0, 3).map((step, index) => <div className="step reveal" key={step.title}><span className="step-number">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div><div className="approach-more reveal"><Link className="underlined-link" to="/notre-approche">{c.methodLink} <Arrow diagonal /></Link></div></div></section>
    <section className="journal section-pad" id="articles"><div className="container"><SectionTop number="04" aside={c.journalAside}>{c.journal}</SectionTop><div className="journal-heading reveal"><h2>{c.journalTitle[0]}<br /><em>{c.journalTitle[1]}</em></h2><div><p>{c.journalIntro}</p><Link className="underlined-link" to="/articles">{c.allArticles} <Arrow diagonal /></Link></div></div><div className="article-grid">{articles.map(article => <div className="reveal" key={article.slug}><LocalArticleCard article={article} language={language} /></div>)}</div></div></section>
    <section className="questions section-pad" id="questions"><div className="container questions-grid"><div className="reveal"><Label number="05">{c.questions}</Label><h2>{c.questionsTitle[0]}<br /><em>{c.questionsTitle[1]}</em></h2><p className="questions-intro">{c.questionsIntro}</p><Link className="underlined-link questions-link" to="/questions">{c.allQuestions} <Arrow diagonal /></Link></div><div className="reveal"><FaqList limit={3} items={[...c.faqs]} /></div></div></section>
    <section className="contact section-pad" id="contact"><div className="container contact-grid"><div className="contact-copy reveal"><Label number="06">{c.contact}</Label><h2>{c.contactTitle[0]}<br /><em>{c.contactTitle[1]}</em></h2><p>{c.contactIntro}</p><Link className="contact-email" to="/contact">{c.contactPage} <Arrow diagonal /></Link></div><div className="reveal"><LocalContactForm c={c} /></div></div></section>
  </>;
}

function FirmPage({ c, content, language }: { c: LocalCopy; content: Content; language: 'en' | 'ar' }) {
  const site = content.site; const name = language === 'ar' ? 'حنان السياري' : site.name;
  const timeline = language === 'ar' ? [['اليوم', 'مكتب الأستاذة حنان السياري', 'ممارسة قانونية تقوم على القرب والاستشارة والدفاع عن الأفراد والمؤسسات.'], ['المسار المهني', 'محامية مرسّمة', 'خبرة في النزاعات المدنية والأسرية والتجارية مع اهتمام دائم بالبعد الإنساني.'], ['التكوين', 'القانون والممارسة', 'تكوين قانوني متين تدعمه الخبرة الميدانية والمتابعة المستمرة لتطور القانون.']] : [['Today', 'Hanen Sayari Law Firm', 'A practice focused on proximity, advice and representation for individuals and businesses.'], ['Professional experience', 'Registered lawyer', 'Experience in civil, family and commercial disputes with constant attention to the people involved.'], ['Education', 'Law and legal practice', 'Solid legal training supported by practical experience and continuous legal research.']];
  return <><LocalHero home={c.home} label={c.firm} title={<>{language === 'ar' ? 'محامية ملتزمة،' : 'A committed lawyer,'}<br /><em>{language === 'ar' ? 'إلى جانبكم.' : 'by your side.'}</em></>} intro={c.firmP1} aside={<figure className="page-portrait"><img src={site.portrait} alt={name} /><figcaption><span>{name}</span><em>{c.role}</em></figcaption></figure>} /><section className="profile section-pad"><div className="container"><SectionTop number="02" aside={c.firmAside}>{name.toUpperCase()}</SectionTop><div className="profile-grid"><div className="profile-heading reveal"><Label number="—">{c.role}</Label><h2>{language === 'ar' ? <>القانون في خدمة<br /><em>الإنسان.</em></> : <>Law in the service<br /><em>of people.</em></>}</h2><p className="profile-signature">“{c.quote}”</p></div><div className="profile-text reveal"><p className="profile-first">{c.firmP1}</p><p>{c.firmP2}</p><p>{c.approachIntro}</p><div className="profile-points">{c.values.slice(0, 3).map(value => <div key={value.title}><strong>{value.title}</strong><span>{value.text}</span></div>)}</div><Link className="underlined-link" to="/contact">{c.contact} <Arrow /></Link></div></div><div className="cabinet-gallery reveal"><figure className="gallery-large"><img src={site.cabinetPhoto} alt={name} /><figcaption><span>{c.firm}</span> {c.confidential}</figcaption></figure><figure className="gallery-small"><img src="/images/about-law.jpg" alt="" /><figcaption>{c.values[1].title} & {c.values[3].title}</figcaption></figure></div></div></section><section className="values section-pad"><div className="container"><SectionTop number="03" aside={c.approachAside}>{language === 'ar' ? 'التزاماتنا' : 'OUR COMMITMENTS'}</SectionTop><div className="values-grid">{c.values.map((value, i) => <article className="value-card reveal" key={value.title}><span className="value-number">0{i + 1}</span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div></div></section><section className="timeline section-pad"><div className="container"><SectionTop number="04" aside={c.firmAside}>{language === 'ar' ? 'المسار' : 'BACKGROUND'}</SectionTop><div className="timeline-list">{timeline.map(item => <div className="timeline-item reveal" key={item[1]}><span className="timeline-period">{item[0]}</span><div><h3>{item[1]}</h3><p>{item[2]}</p></div></div>)}</div></div></section><CTABand title={language === 'ar' ? 'لنتعارف،' : 'Let’s get acquainted,'} accent={language === 'ar' ? 'في إطار من السرية.' : 'in complete confidence.'} text={c.contactIntro} /></>;
}

function PracticesPage({ c, language }: { c: LocalCopy; language: 'en' | 'ar' }) {
  return <><LocalHero home={c.home} label={c.practices} title={<>{c.practicesTitle[0]}<br /><em>{c.practicesTitle[1]}</em></>} intro={c.practicesIntro} aside={<div className="hero-facts"><div><strong>{language === 'ar' ? 'استشارة' : 'Advice'}</strong><span>{language === 'ar' ? 'استباق وحماية' : 'Anticipate and protect'}</span></div><div><strong>{language === 'ar' ? 'تفاوض' : 'Negotiation'}</strong><span>{language === 'ar' ? 'الوصول إلى اتفاق' : 'Find an agreement'}</span></div><div><strong>{language === 'ar' ? 'دفاع' : 'Representation'}</strong><span>{language === 'ar' ? 'حماية الحقوق' : 'Protect your rights'}</span></div></div>} /><section className="domains section-pad"><div className="container"><SectionTop number="02" aside={c.practicesAside}>{c.practices}</SectionTop><div className="domain-list">{c.services.map((service, i) => <article className={`domain-row reveal ${i % 2 ? 'domain-row-reverse' : ''}`} key={service.slug} id={service.slug}><div className="domain-image"><img src={images[i]} alt={service.title} /><span className="domain-number">0{i + 1}</span></div><div className="domain-content"><Label number={`0${i + 1}`}>{language === 'ar' ? 'مجال' : 'EXPERTISE'}</Label><h2>{service.title}</h2><p className="domain-description">{service.description}</p><div className="domain-topics">{service.topics.map(topic => <span key={topic}>{topic}</span>)}</div><Link className="underlined-link" to={`/contact?objet=${encodeURIComponent(service.title)}`}>{c.contact} <Arrow diagonal /></Link></div></article>)}</div></div></section><section className="approach-quick section-pad"><div className="container"><SectionTop number="03" aside={c.approachAside}>{language === 'ar' ? 'كيف نعمل' : 'HOW WE WORK'}</SectionTop><div className="steps quick-steps">{c.steps.slice(0, 3).map((step, i) => <div className="step reveal" key={step.title}><span className="step-number">0{i + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div></div></section><CTABand title={language === 'ar' ? 'كيف يمكن للمكتب' : 'How can the firm'} accent={language === 'ar' ? 'مساعدتكم؟' : 'help you?'} text={c.contactIntro} /></>;
}

function ApproachPage({ c, content, language }: { c: LocalCopy; content: Content; language: 'en' | 'ar' }) {
  const name = language === 'ar' ? 'حنان السياري' : content.site.name;
  return <><LocalHero home={c.home} label={c.approach} title={<>{language === 'ar' ? 'وضوح المنهجية،' : 'A clear method,'}<br /><em>{language === 'ar' ? 'وقرب في المرافقة.' : 'with a personal approach.'}</em></>} intro={c.approachIntro} aside={<blockquote className="hero-quote">“{c.quote}”<cite>{name}</cite></blockquote>} /><section className="method section-pad"><div className="container"><SectionTop number="02" aside={c.approachAside}>{language === 'ar' ? 'المنهجية' : 'THE METHOD'}</SectionTop><div className="method-list">{c.steps.map((step, i) => <article className="method-item reveal" key={step.title}><div className="method-marker"><span>0{i + 1}</span><div className="method-line" /></div><div className="method-body"><h2>{step.title}</h2><p className="method-lead">{step.text}</p><p>{step.detail}</p></div></article>)}</div></div></section><section className="promises section-pad"><div className="container"><div className="promises-intro reveal"><Label number="03">{language === 'ar' ? 'التزاماتنا' : 'OUR COMMITMENTS'}</Label><h2>{language === 'ar' ? <>ما يمكنكم<br /><em>انتظاره من المكتب.</em></> : <>What you can<br /><em>expect from the firm.</em></>}</h2><p>{c.approachIntro}</p></div><div className="promise-grid">{c.values.map((value, i) => <div className="promise-card reveal" key={value.title}><span>0{i + 1}</span><h3>{value.title}</h3><p>{value.text}</p></div>)}</div></div></section><section className="approach-photo-band"><div className="container"><div className="approach-photo-grid reveal"><figure><img src={content.site.cabinetPhoto} alt={name} /><figcaption>{c.confidential}</figcaption></figure><div><Label number="04">{language === 'ar' ? 'إطار من الثقة' : 'A TRUSTED SETTING'}</Label><h2>{language === 'ar' ? <>ملفكم يبقى<br /><em>حكايتكم.</em></> : <>Your case remains<br /><em>your story.</em></>}</h2><p>{c.values[2].text}</p><Link className="underlined-link" to="/questions">{c.allQuestions} <Arrow diagonal /></Link></div></div></div></section><CTABand title={language === 'ar' ? 'هل أنتم مستعدون للحديث عن' : 'Ready to discuss'} accent={language === 'ar' ? 'وضعكم؟' : 'your situation?'} text={c.contactIntro} /></>;
}

function QuestionsPage({ c, language }: { c: LocalCopy; language: 'en' | 'ar' }) {
  return <><LocalHero home={c.home} label={c.questions} title={<>{language === 'ar' ? 'قبل أن نبدأ،' : 'Before we begin,'}<br /><em>{language === 'ar' ? 'بعض الإجابات.' : 'a few answers.'}</em></>} intro={c.questionsIntro} aside={<div className="hero-facts"><div><strong>6</strong><span>{c.questions}</span></div><div><strong>100%</strong><span>{c.confidential}</span></div></div>} /><section className="questions-page section-pad"><div className="container questions-page-grid"><div className="reveal"><Label number="02">{c.questions}</Label><h2>{language === 'ar' ? <>ما ينبغي<br /><em>أن تعرفوه.</em></> : <>What you<br /><em>need to know.</em></>}</h2><p className="questions-intro">{c.questionsIntro}</p><Link className="button button-gold questions-button" to="/contact">{c.contact} <Arrow /></Link><div className="questions-aside-card"><span>{language === 'ar' ? 'للقراءة أيضاً' : 'Also read'}</span><Link to="/articles">{c.allArticles} <Arrow diagonal /></Link></div></div><div className="reveal"><FaqList items={[...c.faqs]} /></div></div></section><section className="disclaimer-section"><div className="container"><div className="disclaimer reveal"><span>{language === 'ar' ? 'معلومة مهمة' : 'Important information'}</span><p>{language === 'ar' ? 'المحتوى المنشور للإعلام العام ولا يُعد استشارة قانونية.' : 'The information on this website is general and does not constitute legal advice.'}</p></div></div></section><section className="mini-contact section-pad"><div className="container"><SectionTop number="03" aside={c.confidential}>{c.next}</SectionTop><div className="mini-contact-grid"><div><h2>{c.questionsTitle[0]}<br /><em>{c.questionsTitle[1]}</em></h2></div><div><p>{c.contactIntro}</p><Link className="underlined-link" to="/contact">{c.appointment} <Arrow diagonal /></Link></div></div></div></section><CTABand title={language === 'ar' ? 'تواصل أول،' : 'A first conversation,'} accent={language === 'ar' ? 'في إطار من السرية.' : 'in complete confidence.'} text={c.contactIntro} /></>;
}

function ContactPage({ c, content, language }: { c: LocalCopy; content: Content; language: 'en' | 'ar' }) {
  const [searchParams] = useSearchParams();
  const objet = searchParams.get('objet') || undefined;
  const site = content.site; const name = language === 'ar' ? 'حنان السياري' : site.name;
  return <><section className="contact-page"><div className="contact-page-glow" /><div className="container"><div className="page-crumb page-crumb-light"><Link to="/">{c.home}</Link><span>/</span><span>{c.contact}</span></div><div className="contact-page-grid"><div className="contact-page-copy reveal"><Label number="01">{c.contact}</Label><h1>{c.contactTitle[0]}<br /><em>{c.contactTitle[1]}</em></h1><p className="contact-page-intro">{c.contactIntro}</p>{objet && <p className="contact-objet">{language === 'ar' ? 'موضوع الطلب:' : 'Enquiry regarding:'} <strong>{objet}</strong></p>}<div className="contact-info-list"><div><span>{language === 'ar' ? 'مراسلة المكتب' : 'EMAIL THE FIRM'}</span><a href={`mailto:${site.email}`} dir="ltr">{site.email} <Arrow diagonal /></a></div>{site.phone && <div><span>{language === 'ar' ? 'الهاتف' : 'TELEPHONE'}</span><a href={`tel:${site.phone}`} dir="ltr">{site.phone}</a></div>}<div><span>{language === 'ar' ? 'المواعيد' : 'APPOINTMENTS'}</span><p>{language === 'ar' ? 'من الاثنين إلى الجمعة، بموعد مسبق' : 'Monday to Friday, by appointment'}</p></div><div><span>{language === 'ar' ? 'السرية' : 'CONFIDENTIALITY'}</span><p>{c.values[2].text}</p></div></div><figure className="contact-mini-portrait"><img src={site.portrait} alt={name} /><figcaption>{name}<br /><em>{c.role}</em></figcaption></figure></div><div className="contact-page-form reveal"><div className="contact-form-heading"><span>01</span><div><h2>{language === 'ar' ? 'إعداد رسالتكم' : 'Prepare your message'}</h2><p>{c.contactIntro}</p></div></div><LocalContactForm c={c} defaultDomain={objet} /></div></div></div></section><section className="practical section-pad"><div className="container"><div className="practical-head reveal"><Label number="02">{language === 'ar' ? 'معلومات عملية' : 'PRACTICAL INFORMATION'}</Label><h2>{language === 'ar' ? <>كيف يتم<br /><em>التواصل؟</em></> : <>What happens after<br /><em>you contact us?</em></>}</h2></div><div className="practical-grid">{c.steps.slice(0, 3).map((step, i) => <article className="reveal" key={step.title}><span>0{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section><section className="questions-compact section-pad"><div className="container questions-grid"><div><Label number="03">{c.questions}</Label><h2>{c.questionsTitle[0]}<br /><em>{c.questionsTitle[1]}</em></h2><p>{c.questionsIntro}</p></div><FaqList limit={4} items={[...c.faqs]} /></div></section></>;
}

function ArticlesPage({ c, content, language, pathname }: { c: LocalCopy; content: Content; language: 'en' | 'ar'; pathname: string }) {
  const articles = translatedArticles(content, language);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const categories = Array.from(new Set(articles.map(article => article.category)));
  const filtered = articles.filter(article => (category === 'all' || article.category === category) && (!query.trim() || `${article.title} ${article.excerpt}`.toLocaleLowerCase(language).includes(query.toLocaleLowerCase(language))));
  const slug = pathname.startsWith('/articles/') ? pathname.slice(10) : '';
  const selected = articles.find(item => item.slug === slug);
  const all = language === 'ar' ? 'الكل' : 'All';
  const search = language === 'ar' ? 'البحث عن موضوع…' : 'Search for a topic…';

  if (selected) {
    const related = articles.filter(item => item.slug !== selected.slug).slice(0, 3);
    return <>
      <article>
        <header className="article-hero"><div className="container"><div className="page-crumb page-crumb-light"><Link to="/">{c.home}</Link><span>/</span><Link to="/articles">{c.journal}</Link><span>/</span><span>{selected.category}</span></div><div className="article-hero-grid"><div className="reveal"><span className="article-hero-category">{selected.category}</span><h1>{selected.title}</h1><p className="article-hero-excerpt">{selected.excerpt}</p></div><div className="article-hero-meta"><div><span>{language === 'ar' ? 'نُشر في' : 'PUBLISHED'}</span><strong>{selected.date}</strong></div><div><span>{language === 'ar' ? 'القراءة' : 'READING'}</span><strong>{selected.readTime}</strong></div><div><span>{language === 'ar' ? 'بقلم' : 'BY'}</span><strong>{language === 'ar' ? 'الأستاذة حنان السياري' : 'Hanen Sayari'}</strong></div></div></div></div></header>
        <div className="container article-cover-wrap"><figure className="article-cover"><img src={selected.cover} alt={selected.imageAlt} /></figure></div>
        <div className="container article-layout"><aside className="article-aside"><div className="takeaways"><Label number="01">{language === 'ar' ? 'الخلاصة' : 'KEY POINTS'}</Label><ul><li>{selected.excerpt}</li><li>{c.values[1].text}</li><li>{c.values[2].text}</li></ul><div className="takeaway-note"><span>{language === 'ar' ? 'هل تحتاجون إلى استشارة؟' : 'Need tailored advice?'}</span><Link to="/contact">{c.contact} <Arrow diagonal /></Link></div></div><Link className="article-back" to="/articles">{c.allArticles}</Link></aside><div className="article-content"><div className="article-intro-rule"><span>{language === 'ar' ? 'قراءة' : 'Reading'}</span><span>{selected.readTime}</span></div><section><p>{selected.excerpt}</p><h2>{language === 'ar' ? 'فهم الوضع قبل اتخاذ القرار' : 'Understand the situation before deciding'}</h2><p>{language === 'ar' ? 'يساعد التحليل القانوني المبكر على تحديد الخيارات المتاحة والوثائق المطلوبة والآجال التي ينبغي مراعاتها.' : 'Early legal analysis helps identify the available options, required documents and relevant timescales.'}</p><p>{language === 'ar' ? 'لكل ملف خصوصيته، لذلك ينبغي تكييف الخطوات مع الوقائع والأهداف المحددة.' : 'Every matter is different, so the appropriate steps must be adapted to its facts and objectives.'}</p></section><div className="article-disclaimer"><strong>{language === 'ar' ? 'معلومة قانونية' : 'Legal information'}</strong><p>{language === 'ar' ? 'هذا المقال للإعلام العام ولا يُعد استشارة قانونية.' : 'This article is for general information and does not constitute legal advice.'}</p></div><div className="article-author"><img src={content.site.portrait} alt={content.site.name} /><div><span>{language === 'ar' ? 'بقلم' : 'WRITTEN BY'}</span><h3>{language === 'ar' ? 'الأستاذة حنان السياري' : 'Hanen Sayari'}</h3><p>{c.role}</p><Link className="underlined-link" to="/le-cabinet">{c.discover} <Arrow diagonal /></Link></div></div></div></div>
      </article>
      <section className="related section-pad"><div className="container"><div className="related-head reveal"><Label number="02">{language === 'ar' ? 'مواصلة القراءة' : 'CONTINUE READING'}</Label><h2>{language === 'ar' ? <>مقالات أخرى<br /><em>لاكتشافها.</em></> : <>More articles<br /><em>to discover.</em></>}</h2><Link className="underlined-link" to="/articles">{c.allArticles} <Arrow diagonal /></Link></div><div className="article-grid">{related.map(article => <LocalArticleCard key={article.slug} article={article} language={language} />)}</div></div></section>
      <section className="article-cta"><div className="container"><div><span>{c.firmLead}</span><h2>{c.contactTitle[0]} <em>{c.contactTitle[1]}</em></h2></div><Link className="button button-gold" to="/contact">{c.contact} <Arrow /></Link></div></section>
    </>;
  }

  const featured = articles[0];
  const listing = filtered.filter(article => article.slug !== featured?.slug);
  return <>
    <LocalHero home={c.home} label={c.journal} title={<>{c.journalTitle[0]}<br /><em>{c.journalTitle[1]}</em></>} intro={c.journalIntro} aside={<div className="hero-facts"><div><strong>{articles.length.toString().padStart(2, '0')}</strong><span>{c.journal}</span></div><div><strong>{categories.length}</strong><span>{c.practices}</span></div><div><strong>{language.toUpperCase()}</strong><span>{language === 'ar' ? 'لغة النشر' : 'publication language'}</span></div></div>} />
    {featured && !query && category === 'all' && <section className="featured-story section-pad"><div className="container"><div className="featured-heading"><Label number="02">{language === 'ar' ? 'مميز' : 'FEATURED'}</Label><span className="featured-note">{language === 'ar' ? 'اختيار المكتب' : 'Selected by the firm'}</span></div><Link className="featured-article" to={`/articles/${featured.slug}`}><figure><img src={featured.cover} alt={featured.imageAlt} /><span className="article-category">{featured.category}</span></figure><div className="featured-content"><p className="article-meta">{featured.date}</p><h2>{featured.title}</h2><p>{featured.excerpt}</p><span className="featured-read">{language === 'ar' ? 'قراءة التحليل' : 'Read the analysis'} <Arrow diagonal /></span></div></Link></div></section>}
    <section className="journal-index section-pad"><div className="container"><div className="index-heading"><div><Label number="03">{c.allArticles}</Label><h2>{language === 'ar' ? 'مجلة المكتب.' : 'The firm’s journal.'}</h2></div><p>{c.journalIntro}</p></div><div className="article-toolbar reveal"><div className="category-filters" aria-label={c.practices}><button type="button" className={category === 'all' ? 'is-active' : ''} onClick={() => setCategory('all')}>{all} <span>({articles.length})</span></button>{categories.map(item => <button type="button" key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)}>{item} <span>({articles.filter(a => a.category === item).length})</span></button>)}</div><label className="article-search"><svg width="17" height="17" viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" /><path d="m13.5 13.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" /></svg><input type="search" placeholder={search} value={query} onChange={event => setQuery(event.target.value)} /></label></div>{listing.length ? <div className="article-grid article-grid-index">{listing.map(article => <div key={article.slug}><LocalArticleCard article={article} language={language} /></div>)}</div> : <div className="article-empty"><h3>{language === 'ar' ? 'لا توجد مقالات مطابقة.' : 'No articles match your search.'}</h3></div>}<div className="journal-note"><span>{language === 'ar' ? 'ملاحظة المكتب' : 'Note from the firm'}</span><p>{language === 'ar' ? 'هذه المقالات للإعلام العام ولا تعوض استشارة قانونية شخصية.' : 'These articles provide general information and do not replace tailored legal advice.'}</p><Link className="underlined-link" to="/contact">{c.contact} <Arrow diagonal /></Link></div></div></section>
    <CTABand title={language === 'ar' ? 'هل لديكم سؤال بعد' : 'A question after'} accent={language === 'ar' ? 'القراءة؟' : 'reading?'} text={c.contactIntro} />
  </>;
}
function LegalPage({ c, language, privacy }: { c: LocalCopy; language: 'en' | 'ar'; privacy: boolean }) {
  const label = privacy ? (language === 'ar' ? 'سياسة الخصوصية' : 'PRIVACY POLICY') : (language === 'ar' ? 'الإشعارات القانونية' : 'LEGAL NOTICE');
  const sections = privacy ? (language === 'ar' ? [['البيانات التي يتم جمعها', 'يجمع نموذج الاتصال البيانات اللازمة حصراً للرد على طلبكم.'], ['استخدام البيانات', 'لا يتم بيع البيانات أو استخدامها للتسويق التجاري.'], ['السرية المهنية', 'تخضع المراسلات بين المحامي وموكله للسرية المهنية.'], ['حقوقكم', 'يمكنكم طلب الاطلاع على بياناتكم أو تصحيحها أو حذفها.']] : [['Information collected', 'The contact form collects only the information required to answer your enquiry.'], ['How information is used', 'Information is not sold or used for commercial marketing.'], ['Professional confidentiality', 'Lawyer-client communications are protected by professional secrecy.'], ['Your rights', 'You may request access to, correction of or deletion of your information.']]) : (language === 'ar' ? [['ناشر الموقع', 'ينشر هذا الموقع مكتب الأستاذة حنان السياري للمحاماة.'], ['الغرض من الموقع', 'يقدم الموقع معلومات قانونية عامة لا تُعد استشارة قانونية.'], ['الملكية الفكرية', 'النصوص والصور وبنية الموقع محمية بموجب القانون.'], ['المسؤولية', 'يحرص المكتب على تقديم معلومات صحيحة ومحيّنة.']] : [['Site publisher', 'This website is published by the Hanen Sayari Law Firm.'], ['Purpose', 'The website provides general legal information that does not constitute legal advice.'], ['Intellectual property', 'The text, photographs and website structure are protected by law.'], ['Liability', 'The firm endeavours to keep information accurate and current.']]);
  return <><LocalHero home={c.home} label={label} title={label} intro={language === 'ar' ? 'معلومات واضحة وشفافة.' : 'Clear and transparent information.'} /><section className="legal-page section-pad"><div className="container legal-layout"><aside><Link to="/mentions-legales">{language === 'ar' ? 'الإشعارات القانونية' : 'Legal notice'}</Link><Link to="/confidentialite">{language === 'ar' ? 'الخصوصية' : 'Privacy'}</Link><Link to="/contact">{c.contact}</Link></aside><article className="legal-content">{sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</article></div></section></>;
}

export function LocalizedPages() {
  const { language } = useLanguage(); const { content } = useContent(); const { pathname } = useLocation();
  if (language === 'fr') return null;
  const lang = language as 'en' | 'ar'; const c = copy[lang];
  if (pathname === '/') return <HomePage c={c} content={content} language={lang} />;
  if (pathname === '/le-cabinet') return <FirmPage c={c} content={content} language={lang} />;
  if (pathname === '/expertises') return <PracticesPage c={c} language={lang} />;
  if (pathname === '/notre-approche') return <ApproachPage c={c} content={content} language={lang} />;
  if (pathname === '/questions') return <QuestionsPage c={c} language={lang} />;
  if (pathname === '/contact') return <ContactPage c={c} content={content} language={lang} />;
  if (pathname.startsWith('/articles')) return <ArticlesPage c={c} content={content} language={lang} pathname={pathname} />;
  if (pathname === '/mentions-legales') return <LegalPage c={c} language={lang} privacy={false} />;
  if (pathname === '/confidentialite') return <LegalPage c={c} language={lang} privacy />;
  return <section className="not-found"><div className="container"><Label number="404">{language === 'ar' ? 'الصفحة غير موجودة' : 'PAGE NOT FOUND'}</Label><h1>404</h1><p>{language === 'ar' ? 'الصفحة المطلوبة غير موجودة أو تم نقلها.' : 'The requested page does not exist or has been moved.'}</p><Link className="button button-gold" to="/">{c.home} <Arrow /></Link></div></section>;
}
