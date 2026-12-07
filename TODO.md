# TODO: Lab k0s (Platform / DevOps)

Tujuan: aplikasi Node.js yang otomatis ter-test, ter-build, dan ter-deploy ke k0s, dengan monitoring dasar.

## Struktur repo

```
k0s/
  app/                  aplikasi, Dockerfile, tes
  deploy/               manifest Kubernetes (belum dibuat)
  .github/workflows/    pipeline CI (belum dibuat)
  TODO.md
```

## Tahap 1: Aplikasi dan tes lokal
- [x] Buat `app/package.json`, `app/server.js`, dan `app/test/server.test.js`
- [x] `npm test` lulus (1 test pass)
- [ ] Rapikan field `name` di `package.json` menjadi `k0s-lab-app` (opsional)
- [ ] Tes manual endpoint `/healthz` dan `/metrics`

## Tahap 2: Containerisasi
- [x] Buat `app/Dockerfile` dan `app/.dockerignore`
- [ ] `docker build -t k0s-lab-app:local .` berhasil
- [ ] Container berjalan dan `/healthz` mengembalikan `{"status":"ok"}`
- [ ] Health status menjadi `healthy`
- [ ] Container berjalan sebagai user `app` (bukan root)

## Tahap 3: CI dengan GitHub Actions
- [x] Inisialisasi repo Git lokal (`.git` sudah ada)
- [ ] Buat repo di GitHub dan push commit pertama
- [ ] Buat `.github/workflows/ci.yml` dengan job: lint, test, build image
- [ ] Tambahkan scan keamanan: `npm audit` dan Trivy untuk image
- [ ] Pastikan deploy hanya berjalan jika semua job lolos
- [ ] Workflow lulus pada commit pertama

## Tahap 4: Deploy ke k0s
- [ ] Buat `deploy/` dengan `Deployment`, `Service`, dan `Ingress`
- [ ] Atur `resources` requests dan limits
- [ ] Tambahkan `readinessProbe` dan `livenessProbe` (`/healthz`)
- [ ] Deploy manual ke k0s dan verifikasi aplikasi berjalan
- [ ] (Lanjutan) GitOps dengan Argo CD atau Flux

## Tahap 5: Observability
- [ ] Pasang Prometheus dan Grafana (Helm)
- [ ] Buat dashboard sederhana dari `/metrics`
- [ ] Buat satu alert, misalnya untuk error rate

## Tahap 6: Uji ketahanan
- [ ] Matikan satu pod dan pastikan layanan tetap hidup
- [ ] Deploy image yang rusak, lalu rollback
- [ ] Catat hasil di README

## Portofolio
- [ ] README: arsitektur, keputusan teknis, diagram alur CI/CD
- [ ] Catat hasil uji ketahanan dan rollback

## Catatan
- Setiap perubahan kode dites dulu sebelum dianggap siap rilis.
- Perubahan krusial (misalnya terhadap pipeline atau deploy) perlu persetujuan sebelum dijalankan.
