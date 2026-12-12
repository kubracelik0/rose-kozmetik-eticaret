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
