# راهنمای توسعه

## ساختار کامپوننت‌ها

### کامپوننت‌های UI قابل استفاده مجدد

1. **AnimatedText**: برای متون انیمیشن‌دار
   - Variants: `fadeUp`, `scale`, `slide`, `reveal`
   - استفاده: `<AnimatedText variant="fadeUp" delay={0.2}>متن</AnimatedText>`

2. **SplitText**: برای نمایش کلمه به کلمه
   - استفاده: `<SplitText delay={0.5}>متن شما</SplitText>`

3. **ParallaxLayer**: برای ایجاد اثر parallax
   - استفاده: `<ParallaxLayer speed={0.3}>محتوای شما</ParallaxLayer>`

4. **MouseFollower**: gradient blob که ماوس را دنبال می‌کند
   - به صورت global در layout استفاده می‌شود

### ساختار Sections

هر section باید:
- از `useScroll` و `useTransform` برای scroll animations استفاده کند
- `viewport={{ once: true }}` برای بهینه‌سازی performance
- از کامپوننت‌های AnimatedText برای انیمیشن استفاده کند

## بهینه‌سازی Performance

1. **استفاده از GPU-accelerated properties**: همیشه از `transform` و `opacity` استفاده کنید
2. **will-change**: برای عناصری که زیاد انیمیشن دارند
3. **lazy loading**: برای تصاویر و کامپوننت‌های سنگین
4. **debounce/throttle**: برای event handlerهای مکرر

## رنگ‌ها

- Primary: آبی (`primary-500` = #0ea5e9)
- Accent: بنفش/صورتی (`accent-500` = #d946ef)
- Background: سیاه و خاکستری تیره
- Text: سفید و خاکستری روشن

## انیمیشن‌ها

- **Duration**: معمولاً بین 0.5 تا 1 ثانیه
- **Easing**: استفاده از `[0.22, 1, 0.36, 1]` برای انیمیشن‌های smooth
- **Delay**: برای ایجاد sequence در انیمیشن‌ها

## نکات مهم

- همیشه از `'use client'` در کامپوننت‌های interactive استفاده کنید
- از TypeScript types برای props استفاده کنید
- کد را modular و reusable نگه دارید

