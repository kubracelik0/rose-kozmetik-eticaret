# Rosé Beauty 💗 Kozmetik E-Ticaret Sitesi

Web Design and Programming dersi proje ödevi.

## Teknolojiler
- **Ön yüz:** React (Vite) + Material UI, React Router, Axios
- **Arka uç:** Java 21 + Spring Boot (Web, Data JPA, Security, Validation, Lombok)
- **Veritabanı:** PostgreSQL 17
- **Kimlik doğrulama:** Firebase Authentication (e-posta + şifre); arka uç Firebase ID token'ını OAuth2 Resource Server ile doğrular
- Site arayüzü ve API mesajları **İngilizce**; fiyatlar ₺

## Ekstra özellikler
- **Yorumlar ve yıldız puanı:** ürün kartlarında ve ürün sayfasında ortalama puan, "Reviews" sekmesinde yıldız dağılımı ve yorumlar. Üyeler ürün başına bir yorum yazar, kendi yorumunu düzenler veya siler. Ürünü sipariş etmiş olanlarda "Verified buyer" rozeti çıkar. Admin tüm yorumları görüp silebilir. Boş veritabanına eklenen ilk yorumlar örnek veridir.
- **Cilt tipi testi (`/skin-quiz`):** 6 soruluk test; sonuca uygun, stokta olan ürünleri önerir. Giriş yapan kullanıcının sonucu profiline kaydedilir.
- **Rutin oluşturucu (ana sayfa):** sabah ve gece rutini adım adım gösterilir; adım çıkarılabilir, ürün değiştirilebilir, hepsi tek düğmeyle sepete eklenir. Tükenen ürünler atlanır.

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

Firebase ayarları `SourceCode/frontend/.env` dosyasında `VITE_FIREBASE_*` olarak durur (örnek: `.env.example`, git'e eklenmez).

### İnternetsiz çalışma
Yazı tipleri (`frontend/src/assets/fonts`), ikonlar ve ürün görselleri projeyle birlikte gelir; mağaza internetsiz gezilebilir. Üye olma, giriş ve giriş gerektiren işlemler (sipariş, yorum, admin paneli) Firebase kullandığı için internet ister.

### Giriş ve admin
- Üye olma / giriş / şifre sıfırlama Firebase ile yapılır. İlk girişte kullanıcı veritabanına (`app_users`) otomatik eklenir.
- `application.properties` içindeki `app.admin-emails` listesindeki e-postalar **ADMIN** olur (varsayılan `admin@rosebeauty.com`).
  Bu e-postayla siteden **Create account** ile kayıt olun, admin paneli (`/admin`) açılır.

### Görseller
- Site görselleri `SourceCode/frontend/public/images/` klasörüne konur (`products/<slug>.webp`, şeffaf arka planlı). Kare (yaklaşık 1000 × 1000), 400 KB altı WebP uygundur. Dosya yoksa pembe bir yer tutucu görünür. Ürün fotoğrafları markalarına aittir, yalnızca okul projesi için kullanılmıştır.
- Admin, **Add product** formundan görsel yükleyebilir: dosya `SourceCode/backend/uploads/` klasörüne kaydedilir ve `/uploads/...` adresinden sunulur.

## API uç noktaları (http://localhost:8080/api)

> Giriş gerektiren isteklerde `Authorization: Bearer <Firebase ID token>` başlığı gönderilir. Token yoksa 401, admin değilse 403 döner.

| Yöntem | Adres | Açıklama | Yetki |
|---|---|---|---|
| GET | `/categories` | Kategoriler | Herkes |
| GET | `/products?categoryId=&q=` | Ürün listesi, filtre ve arama | Herkes |
| GET | `/products/{id}` | Ürün detayı | Herkes |
| POST / PUT / DELETE | `/products`, `/products/{id}` | Ürün ekle / güncelle / sil | Admin |
| PATCH | `/products/{id}/stock` | Stok güncelle `{"stock": 10}` | Admin |
| GET | `/products/low-stock?threshold=5` | Stoğu azalan ürünler | Admin |
| GET | `/products/recommendations?skinType=DRY` | Cilt tipine uygun, stoktaki ürünler (DRY, OILY, COMBINATION, SENSITIVE, NORMAL) | Herkes |
| GET | `/products/{id}/reviews` | Ürün yorumları, ortalama puan ve yıldız dağılımı | Herkes |
| POST | `/products/{id}/reviews` | Yorum yaz `{"rating": 5, "title": "...", "comment": "..."}` (ürün başına bir kez) | Üye |
| PUT / DELETE | `/reviews/{id}` | Kendi yorumunu düzenle / sil (admin her yorumu silebilir) | Üye |
| GET | `/reviews` | Tüm yorumlar | Admin |
| GET | `/products/{id}/questions` | Ürüne sorulan sorular | Herkes |
| POST | `/products/{id}/questions` | Soru sor `{"question": "..."}` | Üye |
| GET | `/questions?unanswered=true` | Tüm / cevapsız sorular | Admin |
| PUT | `/questions/{id}/answer` | Soruyu cevapla `{"answer": "..."}` | Admin |
| POST | `/orders` | Sepetten sipariş ver, stok düşer | Üye |
| GET | `/orders/my` | Sipariş geçmişim | Üye |
| GET | `/orders` | Tüm siparişler | Admin |
| PATCH | `/orders/{id}/status` | Sipariş durumu `{"status": "SHIPPED"}` (PREPARING, SHIPPED, DELIVERED, CANCELLED) | Admin |
| POST | `/messages` | Mesaj gönder `{"subject","message"}` | Üye |
| GET | `/messages/my` | Mesajlarım ve cevaplar | Üye |
| GET | `/messages` | Tüm mesajlar | Admin |
| PUT | `/messages/{id}/reply` | Mesajı cevapla `{"reply": "..."}` | Admin |
| POST | `/uploads` | Ürün görseli yükle (multipart, `file`), `{"url": "/uploads/..."}` döner | Admin |
| GET | `/users/me` | Giriş yapan kullanıcı, rolü ve cilt tipi | Üye |
| PUT | `/users/me/skin-type` | Cilt tipini kaydet `{"skinType": "DRY"}` | Üye |

Sipariş örneği:
```json
{ "items": [ { "productId": 1, "quantity": 2 } ], "shippingAddress": "İstanbul" }
```
