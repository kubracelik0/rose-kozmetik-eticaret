# Veritabanı (PostgreSQL)

Veritabanı adı: `ecommdb` (PostgreSQL 17, port 5432, kullanıcı `postgres`)

Tablolar Spring Boot tarafından otomatik oluşturulur (`spring.jpa.hibernate.ddl-auto=update`).

## Teslim için veritabanı yedeği (dump) alma

Proje bitince bu klasöre veritabanı yedeğini almak için (şifre sorulunca kendi PostgreSQL şifrenizi girin):

```powershell
pg_dump -U postgres -h localhost -p 5432 -d ecommdb -F p -f ecommdb.sql
```

Yedeği geri yüklemek için:

```powershell
createdb -U postgres ecommdb
psql -U postgres -d ecommdb -f ecommdb.sql
```
