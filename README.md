# Rosé Beauty 💗 Kozmetik E-Ticaret Sitesi

Web Design and Programming dersi proje ödevi.

## Teknolojiler
- **Ön yüz:** React (Vite) + Material UI, React Router, Axios
- **Arka uç:** Java 21 + Spring Boot (Web, Data JPA, Security, Validation, Lombok)
- **Veritabanı:** PostgreSQL 17

## Klasör yapısı
```
SourceCode/
  frontend/   React uygulaması
  backend/    Spring Boot uygulaması
  database/   Veritabanı yedeği (pg_dump)
```

## Çalıştırma

### 1. Veritabanı
PostgreSQL'de `ecommdb` adında bir veritabanı oluşturun (bir kez):
```powershell
createdb -U postgres ecommdb
```

### 2. Arka uç (http://localhost:8080)
Veritabanı şifresi kodda tutulmaz, `DB_PASSWORD` ortam değişkeninden okunur:
```powershell
cd SourceCode/backend
$env:DB_PASSWORD = "postgres-sifreniz"
./mvnw spring-boot:run
```
Test: http://localhost:8080/api/health

### 3. Ön yüz (http://localhost:5173)
```powershell
cd SourceCode/frontend
npm install
npm run dev
```

**Geçici giriş (Firebase eklenene kadar):** Herhangi bir e-posta ve en az 6 karakterli şifreyle üye olunabilir.
Admin paneli için `admin@rosebeauty.com` ile giriş yapın (şifre şimdilik kontrol edilmez).
Firebase ayarları `SourceCode/frontend/.env` dosyasına `VITE_FIREBASE_*` olarak yazılacak (örnek: `.env.example`).

## API uç noktaları (http://localhost:8080/api)

> Geçici giriş: Firebase eklenene kadar kullanıcı `X-User-Uid` başlığıyla belirtilir
> (isteğe bağlı `X-User-Email`, `X-User-Name`). Örnek admin kullanıcısının UID'si: `dev-admin`.

| Yöntem | Adres | Açıklama | Yetki |
|---|---|---|---|
| GET | `/categories` | Kategoriler | Herkes |
| GET | `/products?categoryId=&q=` | Ürün listesi, filtre ve arama | Herkes |
| GET | `/products/{id}` | Ürün detayı | Herkes |
| POST / PUT / DELETE | `/products`, `/products/{id}` | Ürün ekle / güncelle / sil | Admin |
| PATCH | `/products/{id}/stock` | Stok güncelle `{"stock": 10}` | Admin |
| GET | `/products/low-stock?threshold=5` | Stoğu azalan ürünler | Admin |
| GET | `/products/{id}/questions` | Ürüne sorulan sorular | Herkes |
| POST | `/products/{id}/questions` | Soru sor `{"question": "..."}` | Üye |
| GET | `/questions?unanswered=true` | Tüm / cevapsız sorular | Admin |
| PUT | `/questions/{id}/answer` | Soruyu cevapla `{"answer": "..."}` | Admin |
| POST | `/orders` | Sepetten sipariş ver, stok düşer | Üye |
| GET | `/orders/my` | Sipariş geçmişim | Üye |
| GET | `/orders` | Tüm siparişler | Admin |
| PATCH | `/orders/{id}/status` | Sipariş durumu `{"status": "KARGODA"}` | Admin |
| POST | `/messages` | Mesaj gönder `{"subject","message"}` | Üye |
| GET | `/messages/my` | Mesajlarım ve cevaplar | Üye |
| GET | `/messages` | Tüm mesajlar | Admin |
| PUT | `/messages/{id}/reply` | Mesajı cevapla `{"reply": "..."}` | Admin |
| GET | `/users/me` | Giriş yapan kullanıcı ve rolü | Üye |

Sipariş örneği:
```json
{ "items": [ { "productId": 1, "quantity": 2 } ], "shippingAddress": "İstanbul" }
```
