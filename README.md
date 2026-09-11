# HAYY Beratung

Almanya'da Türkçe psikolojik danışmanlık. Next.js 16 + Tailwind v4 + Supabase.

```bash
npm install
npm run dev      # http://localhost:3012
```

## Randevu sistemini aktifleştirme

Site, Supabase kurulmadan da çalışır: `/randevu` sayfası otomatik olarak
WhatsApp / telefon / e-posta kanallarına düşer. Gerçek takvimi açmak için:

1. **Supabase projesi oluşturun** (supabase.com, ücretsiz tier yeterli).
2. **Şemayı yükleyin.** `supabase/schema.sql` dosyasının tamamını Supabase
   SQL Editor'e yapıştırıp çalıştırın. Bu; tabloları, RLS politikalarını,
   çift rezervasyonu engelleyen unique index'i ve iki RPC fonksiyonunu kurar.
3. **`.env.local` oluşturun** (`.env.example`'ı kopyalayın):

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   RATE_LIMIT_SALT=<rastgele uzun bir değer>
   NOTIFICATIONS_DRY_RUN=true
   ```

4. `npm run dev` yeniden başlatın. `/randevu` artık 3 adımlı takvimi gösterir.

### Çalışma saatleri

`schema.sql` varsayılan olarak Pazartesi-Cumartesi 10:00-19:00, 60 dakikalık
slotlar kurar. Değiştirmek için `availability` tablosunu düzenleyin.
Tek seferlik kapatmalar için `blocked_slots` tablosunu kullanın.

## Güvenlik notları

- Anonim kullanıcılar `appointments` tablosunu **okuyamaz ve doğrudan yazamaz**.
  Kayıt yalnızca `create_appointment` adlı `security definer` fonksiyonu ile
  yapılır; fonksiyon rate-limit, geçmiş tarih, kapalı slot ve çalışma saati
  kontrollerini tek işlemde yapar.
- Çift rezervasyon veritabanı seviyesinde `appointments_no_double_booking`
  partial unique index'i ile engellenir.
- Rate-limit saatte 5 talep. IP adresi ham olarak saklanmaz, `RATE_LIMIT_SALT`
  ile SHA-256 hash'lenir.
- Server Action'lar doğrudan POST ile de çağrılabildiği için tüm doğrulama
  istemciden bağımsız olarak sunucuda zod ile tekrar yapılır.

## Yapılacaklar

- [ ] Ekip portreleri (`components/Team.tsx` ve `app/hakkimizda/page.tsx` içinde
      `SK` / `MA` placeholder'ları)
- [ ] Gerçek danışan yorumları (`TESTIMONIALS`, şu an placeholder)
- [ ] Impressum ve Datenschutz metinlerinin avukat kontrolü
- [ ] Phase 5: Resend e-posta + Twilio SMS/WhatsApp bildirimleri
- [ ] Phase 4: `/admin` mobil PWA paneli
