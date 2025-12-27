# Damavand Insurance - Corporate Website

یک وب‌سایت شرکتی فوق‌العاده و تجربی برای شرکت بیمه دماوند با انیمیشن‌های پیشرفته و تعاملات جذاب.

## ویژگی‌ها

- ✨ **طراحی سینمایی و تجربی**: تجربه بصری فوق‌العاده با انیمیشن‌های پیشرفته
- 🎨 **تعاملات پیشرفته**: تعاملات ماوس، اسکرول، و hover با عمق و حرکت
- 📱 **ریسپانسیو**: سازگار با تمام دستگاه‌ها
- ⚡ **عملکرد بالا**: بهینه‌سازی شده برای 60fps
- 🎭 **Storytelling با اسکرول**: داستان‌گویی از طریق اسکرول

## تکنولوژی‌ها

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** - برای انیمیشن‌های پیشرفته
- **React 18**

## نصب و راه‌اندازی

```bash
# نصب dependencies
npm install

# اجرای development server
npm run dev

# Build برای production
npm run build

# اجرای production build
npm start
```

پروژه در [http://localhost:3000](http://localhost:3000) اجرا می‌شود.

## ساختار پروژه

```
├── app/
│   ├── layout.tsx          # Layout اصلی
│   ├── page.tsx            # صفحه اصلی
│   └── globals.css         # استایل‌های global
├── components/
│   ├── sections/           # بخش‌های صفحه
│   │   ├── Hero.tsx
│   │   ├── StorySection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── ServicesPreview.tsx
│   │   └── TrustIndicators.tsx
│   └── ui/                 # کامپوننت‌های قابل استفاده مجدد
│       ├── MouseFollower.tsx
│       ├── AnimatedText.tsx
│       ├── SplitText.tsx
│       └── ParallaxLayer.tsx
└── public/                 # فایل‌های استاتیک
```

## کامپوننت‌های کلیدی

### MouseFollower
یک gradient blob که مسیر ماوس را دنبال می‌کند و محیطی تعاملی ایجاد می‌کند.

### AnimatedText
کامپوننت متن انیمیشن‌دار با چندین variant (fadeUp, scale, slide, reveal).

### SplitText
متنی که کلمه به کلمه با انیمیشن نمایان می‌شود.

### ParallaxLayer
لایه‌ای با اثر parallax که با اسکرول حرکت می‌کند.

## توسعه بیشتر

برای اضافه کردن صفحات جدید:
1. یک فایل جدید در `app/` ایجاد کنید
2. کامپوننت‌های section را در `components/sections/` اضافه کنید
3. از کامپوننت‌های UI موجود استفاده کنید

## نکات بهینه‌سازی

- تمام انیمیشن‌ها از `transform` و `opacity` استفاده می‌کنند (GPU accelerated)
- استفاده از `will-change` برای عناصر متحرک
- Lazy loading برای تصاویر
- استفاده از `viewport={{ once: true }}` برای جلوگیری از re-animation

## مجوز

این پروژه برای استفاده در پروژه Damavand Insurance ساخته شده است.

