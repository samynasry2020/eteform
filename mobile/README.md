# Eteform Mobile (Expo — Android & iOS)

## معاينة ويب (تطوير)

```bash
cd /var/www/html/newproject/mobile
npx expo start --web --port 8081 --host lan
```

## أندرويد — APK من الموقع

```bash
export EXPO_TOKEN=xxxxxxxx
bash /var/www/html/newproject/scripts/eas-build-android-apk.sh
```

صفحة التحميل: https://eteform.com/download-app#android

## آيفون — حاليًا Home Screen من Safari

التثبيت المجاني عبر إضافة الشاشة الرئيسية (موثّق على `/download-app#iphone`).

نسخة App Store الأصلية بعد اكتمال تسجيل Apple Developer لـ Eteform.com Ltd:

```bash
export EXPO_TOKEN=xxxxxxxx
cd /var/www/html/newproject/mobile
npx eas-cli credentials -p ios
bash /var/www/html/newproject/scripts/eas-build-ios-ipa.sh
```

## API

`EXPO_PUBLIC_API_URL=https://eteform.com`  
Deep link: `eteform://`  
Bundle / package: `com.eteform.app`
