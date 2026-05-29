'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { EventContent, MerchContent, NavLink, PersonContent, SiteContent } from '@/lib/siteContent';

type Status = { tone: 'idle' | 'ok' | 'error' | 'busy'; text: string };

const blankEvent: EventContent = { date: '00.00', title: 'Новое событие', type: 'тип', place: 'место', note: 'короткое описание события' };
const blankPerson: PersonContent = { name: 'Новый герой', role: 'роль', district: 'район', fact: 'описание для hover', image: '/images/crops/person-niko.jpeg' };
const blankMerch: MerchContent = { src: '/images/crops/merch-hoodie.jpeg', alt: 'Описание товара' };
const blankLink: NavLink = { label: 'Новая ссылка', href: '#' };

function Field({ label, value, onChange, placeholder = '' }:{ label: string; value: string; onChange: (value: string) => void; placeholder?: string }) {
  return <label className="admin-field">
    <span>{label}</span>
    <input value={value} placeholder={placeholder} onChange={event => onChange(event.target.value)} />
  </label>;
}

function Area({ label, value, onChange, rows = 3 }:{ label: string; value: string; onChange: (value: string) => void; rows?: number }) {
  return <label className="admin-field admin-field--wide">
    <span>{label}</span>
    <textarea rows={rows} value={value} onChange={event => onChange(event.target.value)} />
  </label>;
}

function ImageField({ label, value, onChange, onStatus }:{
  label: string;
  value: string;
  onChange: (value: string) => void;
  onStatus: (status: Status) => void;
}) {
  async function upload(file: File | undefined) {
    if (!file) return;
    const form = new FormData();
    form.append('file', file);
    onStatus({ tone: 'busy', text: 'Загружаю изображение...' });
    const savedPassword = window.localStorage.getItem('hhyouth-admin-password') || '';
    const response = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: savedPassword ? { 'x-admin-password': savedPassword } : undefined,
      body: form
    });
    const result = await response.json() as { ok: boolean; path?: string; error?: string };

    if (!response.ok || !result.ok || !result.path) {
      onStatus({ tone: 'error', text: result.error || 'Не удалось загрузить изображение' });
      return;
    }

    onChange(result.path);
    onStatus({ tone: 'ok', text: `Загружено: ${result.path}` });
  }

  return <div className="admin-image-field">
    <Field label={label} value={value} onChange={onChange} />
    <div className="admin-image-row">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {value ? <img src={value} alt="" /> : <div className="admin-image-placeholder" />}
      <label className="admin-upload">
        <span>Загрузить</span>
        <input type="file" accept="image/*" onChange={event => upload(event.target.files?.[0])} />
      </label>
    </div>
  </div>;
}

function Section({ title, children }:{ title: string; children: React.ReactNode }) {
  return <section className="admin-section">
    <h2>{title}</h2>
    <div className="admin-grid">{children}</div>
  </section>;
}

export function AdminEditor({ initialContent, storageMode }:{ initialContent: SiteContent; storageMode: string }) {
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState<Status>({ tone: 'idle', text: `Хранилище: ${storageMode}` });
  const [password, setPassword] = useState(() => typeof window === 'undefined' ? '' : window.localStorage.getItem('hhyouth-admin-password') || '');
  const router = useRouter();

  const updateSite = <K extends keyof SiteContent['site']>(key: K, value: SiteContent['site'][K]) =>
    setContent(prev => ({ ...prev, site: { ...prev.site, [key]: value } }));

  const updateHero = <K extends keyof SiteContent['hero']>(key: K, value: SiteContent['hero'][K]) =>
    setContent(prev => ({ ...prev, hero: { ...prev.hero, [key]: value } }));

  const updateEvents = <K extends keyof SiteContent['events']>(key: K, value: SiteContent['events'][K]) =>
    setContent(prev => ({ ...prev, events: { ...prev.events, [key]: value } }));

  const updateBestiary = <K extends keyof SiteContent['bestiary']>(key: K, value: SiteContent['bestiary'][K]) =>
    setContent(prev => ({ ...prev, bestiary: { ...prev.bestiary, [key]: value } }));

  const updateMerch = <K extends keyof SiteContent['merch']>(key: K, value: SiteContent['merch'][K]) =>
    setContent(prev => ({ ...prev, merch: { ...prev.merch, [key]: value } }));

  const updateSubmit = <K extends keyof SiteContent['submit']>(key: K, value: SiteContent['submit'][K]) =>
    setContent(prev => ({ ...prev, submit: { ...prev.submit, [key]: value } }));

  const updateFooter = <K extends keyof SiteContent['footer']>(key: K, value: SiteContent['footer'][K]) =>
    setContent(prev => ({ ...prev, footer: { ...prev.footer, [key]: value } }));

  const updateNav = (index: number, key: keyof NavLink, value: string) =>
    setContent(prev => ({ ...prev, nav: prev.nav.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item) }));

  const updateEventItem = (index: number, key: keyof EventContent, value: string) =>
    setContent(prev => ({ ...prev, events: { ...prev.events, items: prev.events.items.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item) } }));

  const updatePerson = (index: number, key: keyof PersonContent, value: string) =>
    setContent(prev => ({ ...prev, bestiary: { ...prev.bestiary, people: prev.bestiary.people.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item) } }));

  const updateMerchItem = (index: number, key: keyof MerchContent, value: string) =>
    setContent(prev => ({ ...prev, merch: { ...prev.merch, items: prev.merch.items.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item) } }));

  const updateSocial = (index: number, key: keyof NavLink, value: string) =>
    setContent(prev => ({ ...prev, footer: { ...prev.footer, socials: prev.footer.socials.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item) } }));

  async function save() {
    setStatus({ tone: 'busy', text: 'Сохраняю...' });
    window.localStorage.setItem('hhyouth-admin-password', password);
    const response = await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify(content)
    });
    const result = await response.json() as { ok: boolean; error?: string };

    if (!response.ok || !result.ok) {
      setStatus({ tone: 'error', text: result.error || 'Не удалось сохранить' });
      return;
    }

    setStatus({ tone: 'ok', text: 'Сохранено. Главная обновится после refresh.' });
    router.refresh();
  }

  return <div className="admin-shell">
    <header className="admin-topbar">
      <div>
        <p>HHYOUTH CMS</p>
        <h1>Редактор сайта</h1>
      </div>
      <div className="admin-actions">
        <a href="/" target="_blank">Открыть сайт</a>
        <button onClick={save}>Сохранить</button>
      </div>
    </header>

    <p className={`admin-status admin-status--${status.tone}`}>{status.text}</p>

    <section className="admin-section admin-section--password">
      <h2>Доступ</h2>
      <div className="admin-grid">
        <Field label="Пароль редактора" value={password} onChange={value => {
          setPassword(value);
          window.localStorage.setItem('hhyouth-admin-password', value);
        }} placeholder="Введите пароль" />
      </div>
    </section>

    <Section title="Общее">
      <Field label="Логотип" value={content.site.brand} onChange={value => updateSite('brand', value)} />
      <Field label="Локация в шапке" value={content.site.location} onChange={value => updateSite('location', value)} />
      {content.nav.map((item, index) => <div className="admin-repeat" key={`${item.label}-${index}`}>
        <Field label="Пункт меню" value={item.label} onChange={value => updateNav(index, 'label', value)} />
        <Field label="Ссылка" value={item.href} onChange={value => updateNav(index, 'href', value)} />
        <button onClick={() => setContent(prev => ({ ...prev, nav: prev.nav.filter((_, itemIndex) => itemIndex !== index) }))}>Удалить</button>
      </div>)}
      <button className="admin-add" onClick={() => setContent(prev => ({ ...prev, nav: [...prev.nav, blankLink] }))}>Добавить пункт меню</button>
    </Section>

    <Section title="Первый экран">
      <Field label="Надзаголовок" value={content.hero.eyebrow} onChange={value => updateHero('eyebrow', value)} />
      <Area label="Заголовок: каждая строка с новой строки" value={content.hero.title.join('\n')} rows={4} onChange={value => updateHero('title', value.split('\n').filter(Boolean))} />
      <Area label="Описание" value={content.hero.text} onChange={value => updateHero('text', value)} />
      <Field label="Текст кнопки" value={content.hero.ctaLabel} onChange={value => updateHero('ctaLabel', value)} />
      <Field label="Ссылка кнопки" value={content.hero.ctaHref} onChange={value => updateHero('ctaHref', value)} />
      <ImageField label="Фоновое изображение" value={content.hero.image} onChange={value => updateHero('image', value)} onStatus={setStatus} />
      <Field label="Alt изображения" value={content.hero.imageAlt} onChange={value => updateHero('imageAlt', value)} />
      <Area label="Рукописная подпись" value={content.hero.script} onChange={value => updateHero('script', value)} />
    </Section>

    <Section title="События">
      <Field label="Заголовок секции" value={content.events.title} onChange={value => updateEvents('title', value)} />
      <ImageField label="Фон секции" value={content.events.image} onChange={value => updateEvents('image', value)} onStatus={setStatus} />
      <Field label="Alt фона" value={content.events.imageAlt} onChange={value => updateEvents('imageAlt', value)} />
      <Field label="Текст ссылки Все события" value={content.events.allLabel} onChange={value => updateEvents('allLabel', value)} />
      <Field label="Ссылка Все события" value={content.events.allHref} onChange={value => updateEvents('allHref', value)} />
      {content.events.items.map((item, index) => <div className="admin-repeat admin-repeat--wide" key={`${item.title}-${index}`}>
        <Field label="Дата" value={item.date} onChange={value => updateEventItem(index, 'date', value)} />
        <Field label="Название" value={item.title} onChange={value => updateEventItem(index, 'title', value)} />
        <Field label="Тип" value={item.type} onChange={value => updateEventItem(index, 'type', value)} />
        <Field label="Место" value={item.place} onChange={value => updateEventItem(index, 'place', value)} />
        <Area label="Описание" value={item.note} onChange={value => updateEventItem(index, 'note', value)} />
        <button onClick={() => setContent(prev => ({ ...prev, events: { ...prev.events, items: prev.events.items.filter((_, itemIndex) => itemIndex !== index) } }))}>Удалить событие</button>
      </div>)}
      <button className="admin-add" onClick={() => setContent(prev => ({ ...prev, events: { ...prev.events, items: [...prev.events.items, blankEvent] } }))}>Добавить событие</button>
    </Section>

    <Section title="Бестиарий">
      <Field label="Заголовок секции" value={content.bestiary.title} onChange={value => updateBestiary('title', value)} />
      <Area label="Текст возле заголовка" value={content.bestiary.intro} onChange={value => updateBestiary('intro', value)} />
      <Field label="Текст ссылки" value={content.bestiary.allLabel} onChange={value => updateBestiary('allLabel', value)} />
      <Field label="Ссылка" value={content.bestiary.allHref} onChange={value => updateBestiary('allHref', value)} />
      {content.bestiary.people.map((item, index) => <div className="admin-repeat admin-repeat--wide" key={`${item.name}-${index}`}>
        <Field label="Имя" value={item.name} onChange={value => updatePerson(index, 'name', value)} />
        <Field label="Роль" value={item.role} onChange={value => updatePerson(index, 'role', value)} />
        <Field label="Район" value={item.district} onChange={value => updatePerson(index, 'district', value)} />
        <ImageField label="Фото" value={item.image} onChange={value => updatePerson(index, 'image', value)} onStatus={setStatus} />
        <Area label="Описание при hover" value={item.fact} onChange={value => updatePerson(index, 'fact', value)} />
        <button onClick={() => setContent(prev => ({ ...prev, bestiary: { ...prev.bestiary, people: prev.bestiary.people.filter((_, itemIndex) => itemIndex !== index) } }))}>Удалить персонажа</button>
      </div>)}
      <button className="admin-add" onClick={() => setContent(prev => ({ ...prev, bestiary: { ...prev.bestiary, people: [...prev.bestiary.people, blankPerson] } }))}>Добавить персонажа</button>
    </Section>

    <Section title="Мерч">
      <Field label="Заголовок" value={content.merch.title} onChange={value => updateMerch('title', value)} />
      <Area label="Описание" value={content.merch.text} onChange={value => updateMerch('text', value)} />
      <Field label="Текст кнопки" value={content.merch.ctaLabel} onChange={value => updateMerch('ctaLabel', value)} />
      <Field label="Ссылка кнопки" value={content.merch.ctaHref} onChange={value => updateMerch('ctaHref', value)} />
      {content.merch.items.map((item, index) => <div className="admin-repeat" key={`${item.src}-${index}`}>
        <ImageField label="Изображение товара" value={item.src} onChange={value => updateMerchItem(index, 'src', value)} onStatus={setStatus} />
        <Field label="Alt" value={item.alt} onChange={value => updateMerchItem(index, 'alt', value)} />
        <button onClick={() => setContent(prev => ({ ...prev, merch: { ...prev.merch, items: prev.merch.items.filter((_, itemIndex) => itemIndex !== index) } }))}>Удалить товар</button>
      </div>)}
      <button className="admin-add" onClick={() => setContent(prev => ({ ...prev, merch: { ...prev.merch, items: [...prev.merch.items, blankMerch] } }))}>Добавить товар</button>
    </Section>

    <Section title="Предложи">
      <Field label="Заголовок" value={content.submit.title} onChange={value => updateSubmit('title', value)} />
      <Area label="Текст" value={content.submit.text} onChange={value => updateSubmit('text', value)} />
      <Field label="Текст кнопки" value={content.submit.ctaLabel} onChange={value => updateSubmit('ctaLabel', value)} />
      <Field label="Ссылка кнопки" value={content.submit.ctaHref} onChange={value => updateSubmit('ctaHref', value)} />
      <ImageField label="Фоновое изображение" value={content.submit.image} onChange={value => updateSubmit('image', value)} onStatus={setStatus} />
    </Section>

    <Section title="Футер">
      <Field label="Логотип" value={content.footer.brand} onChange={value => updateFooter('brand', value)} />
      <Area label="Подпись под логотипом" value={content.footer.note} onChange={value => updateFooter('note', value)} />
      <Field label="Копирайт" value={content.footer.legal} onChange={value => updateFooter('legal', value)} />
      <Field label="Языки" value={content.footer.locale} onChange={value => updateFooter('locale', value)} />
      {content.footer.socials.map((item, index) => <div className="admin-repeat" key={`${item.label}-${index}`}>
        <Field label="Соцсеть" value={item.label} onChange={value => updateSocial(index, 'label', value)} />
        <Field label="Ссылка" value={item.href} onChange={value => updateSocial(index, 'href', value)} />
        <button onClick={() => setContent(prev => ({ ...prev, footer: { ...prev.footer, socials: prev.footer.socials.filter((_, itemIndex) => itemIndex !== index) } }))}>Удалить ссылку</button>
      </div>)}
      <button className="admin-add" onClick={() => setContent(prev => ({ ...prev, footer: { ...prev.footer, socials: [...prev.footer.socials, blankLink] } }))}>Добавить соцсеть</button>
    </Section>
  </div>;
}
