# Mascot Component

## استفاده

کامپوننت Mascot به عنوان یک عنصر برندی premium در Hero section استفاده می‌شود.

```tsx
import Mascot from '@/components/ui/Mascot'

// استفاده ساده
<Mascot />

// با variant
<Mascot variant="subtle" className="w-32 h-32" />
```

## Variants

- `default`: ظاهر پیش‌فرض با opacity 0.8
- `subtle`: ظاهر ملایم‌تر با opacity 0.3 (برای پس‌زمینه)
- `prominent`: ظاهر برجسته با opacity 1 و scale بیشتر

## جایگزینی Mascot

برای جایگزین کردن mascot با طراحی واقعی:
1. فایل SVG mascot را در `public/mascot.svg` قرار دهید
2. کامپوننت `Mascot.tsx` را ویرایش کنید و SVG واقعی را import کنید
3. یا از یک تصویر PNG/SVG در `<img>` استفاده کنید

## نکات

- Mascot باید premium و trustworthy به نظر برسد (نه cartoonish)
- می‌تواند به scroll یا mouse interaction واکنش نشان دهد
- باید به عنوان بخشی از تجربه brand باشد، نه فقط decoration

