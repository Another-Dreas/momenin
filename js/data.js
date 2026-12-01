window.MOMENIN_SEED = {
  users: [
    { id: "usr-001", name: "Rara Pelanggan", email: "pelanggan@momenin.id", password: "demo1234", role: "user", status: "active", phone: "0812-3456-7801", createdAt: "2024-01-12" },
    { id: "usr-002", name: "Dimas dan Sinta", email: "pasangan@momenin.id", password: "demo1234", role: "user", status: "active", phone: "0812-3456-7802", createdAt: "2024-02-03" },
    { id: "usr-003", name: "Bimo Saputra", email: "bimo@momenin.id", password: "demo1234", role: "user", status: "inactive", phone: "0812-3456-7803", createdAt: "2024-03-21" },
    { id: "usr-004", name: "Admin Momenin", email: "admin@momenin.id", password: "admin1234", role: "admin", status: "active", phone: "0812-3456-7800", createdAt: "2024-01-01" }
  ],
  services: [
    { id: "svc-001", slug: "pernikahan", name: "Dokumentasi Pernikahan", category: "Pernikahan", description: "Tim dokumentasi untuk hari pernikahan: prosesi, resepsi, dan momen kebersamaan keluarga.", image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&h=700&fit=crop&auto=format", active: true },
    { id: "svc-002", slug: "prewedding", name: "Sesi Prewedding", category: "Pernikahan", description: "Sesi foto pasangan sebelum hari pernikahan di lokasi pilihan Anda.", image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&h=700&fit=crop&auto=format", active: true },
    { id: "svc-003", slug: "wisuda", name: "Dokumentasi Wisuda", category: "Akademik", description: "Abadikan momen kelulusan bersama keluarga dan teman.", image: "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?w=900&h=700&fit=crop&auto=format", active: true },
    { id: "svc-004", slug: "acara-keluarga", name: "Acara Keluarga & Ulang Tahun", category: "Keluarga", description: "Ulang tahun, syukuran, dan acara keluarga kecil dengan dokumentasi hangat.", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&h=700&fit=crop&auto=format", active: true },
    { id: "svc-005", slug: "korporat", name: "Dokumentasi Korporat", category: "Korporat", description: "Seminar, gathering, dan peluncuran produk untuk kebutuhan perusahaan.", image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=900&h=700&fit=crop&auto=format", active: true }
  ],
  packages: [
    { id: "pkg-001", serviceId: "svc-004", group: "reguler", name: "Mini", priceIdr: 350000, periodLabel: "per acara", features: ["Untuk acara kecil dan sesi singkat", "1 fotografer profesional", "Sesi hingga 2 jam", "50 foto tersunting", "Unduhan melalui cloud"], active: true },
    { id: "pkg-002", serviceId: "svc-003", group: "reguler", name: "Standar", priceIdr: 900000, periodLabel: "per acara", featured: true, features: ["Untuk ulang tahun, wisuda, dan seminar", "1 fotografer profesional", "Sesi hingga 4 jam", "100 foto tersunting dengan color grading sinematik", "Cetak 2 foto ukuran 10R"], active: true },
    { id: "pkg-003", serviceId: "svc-005", group: "reguler", name: "Premium", priceIdr: 1800000, periodLabel: "per acara", features: ["Untuk acara sehari penuh berskala menengah", "2 fotografer profesional", "Sesi seharian (8 jam)", "Album digital", "Video highlight 60 detik"], active: true },
    { id: "pkg-004", serviceId: "svc-001", group: "wedding", name: "Akad / Lamaran", priceIdr: 2500000, periodLabel: "per rangkaian acara", features: ["2 fotografer dan 1 videografer", "Durasi 4 sampai 5 jam", "Video highlight 2 menit", "Album digital"], active: true },
    { id: "pkg-005", serviceId: "svc-001", group: "wedding", name: "Wedding Essential", priceIdr: 4500000, periodLabel: "per rangkaian acara", features: ["2 fotografer, 1 videografer, dan 1 asisten", "Durasi 8 jam (sehari penuh)", "Video cinematic 3 sampai 5 menit", "Album cetak ukuran 20x30, 22 halaman", "Flash drive berisi semua file"], active: true },
    { id: "pkg-006", serviceId: "svc-001", group: "wedding", name: "Wedding Signature", priceIdr: 7500000, periodLabel: "per rangkaian acara", featured: true, features: ["3 fotografer, 2 videografer, dan 1 asisten", "Durasi 10 sampai 12 jam (akad dan resepsi)", "Video cinematic lengkap", "Album premium ukuran 30x30", "Video teaser same-day", "Canvas ukuran 60x40"], active: true },
    { id: "pkg-007", serviceId: "svc-002", group: "wedding", name: "Wedding Grand", priceIdr: 12000000, periodLabel: "per rangkaian acara", features: ["Tim lengkap 5 sampai 6 orang termasuk koordinator", "Sesi prewedding outdoor", "Semua isi paket Wedding Signature", "2 album cetak", "1 canvas", "Drone (bergantung pada izin lokasi)", "Video dokumenter 8 sampai 10 menit"], active: true }
  ],
  storagePlans: [
    { id: "sp-001", name: "Free", quotaBytes: 0, priceIdr: 0, billingPeriod: "monthly", active: true },
    { id: "sp-002", name: "Basic", quotaBytes: 10737418240, priceIdr: 9900, billingPeriod: "monthly", active: true },
    { id: "sp-003", name: "Plus", quotaBytes: 53687091200, priceIdr: 19900, billingPeriod: "monthly", active: true },
    { id: "sp-004", name: "Pro", quotaBytes: 107374182400, priceIdr: 39900, billingPeriod: "monthly", active: true }
  ],
  projects: [
    { id: "prj-001", name: "Pernikahan Rara & Dimas", eventType: "Pernikahan", eventDate: "2024-06-15", location: "Bali", status: "berjalan", memberIds: ["usr-001", "usr-002"], createdAt: "2024-04-02" },
    { id: "prj-002", name: "Prewedding Taman Kota", eventType: "Prewedding", eventDate: "2024-05-20", location: "Jakarta", status: "selesai", memberIds: ["usr-001"], createdAt: "2024-03-15" },
    { id: "prj-003", name: "Seminar Bisnis 2024", eventType: "Korporat", eventDate: "2024-07-10", location: "Jakarta", status: "terjadwal", memberIds: ["usr-002"], createdAt: "2024-05-01" },
    { id: "prj-004", name: "Ulang Tahun Sinta", eventType: "Keluarga", eventDate: "2024-08-05", location: "Yogyakarta", status: "terjadwal", memberIds: ["usr-003"], createdAt: "2024-06-20" },
    { id: "prj-005", name: "Wisuda Bimo", eventType: "Akademik", eventDate: "2024-03-01", location: "Bandung", status: "selesai", memberIds: ["usr-003"], createdAt: "2024-01-18" }
  ],
  albums: [
    { id: "alb-001", projectId: "prj-002", name: "Prewedding Taman Kota", description: "Sesi foto pasangan di taman kota.", coverMediaId: "med-001" },
    { id: "alb-002", projectId: "prj-001", name: "Persiapan Pernikahan", description: "Momen persiapan dan keluarga.", coverMediaId: "med-004" },
    { id: "alb-003", projectId: "prj-003", name: "Seminar Bisnis", description: "Dokumentasi seminar korporat.", coverMediaId: "med-007" },
    { id: "alb-004", projectId: "prj-004", name: "Ulang Tahun Sinta", description: "Perayaan ulang tahun keluarga.", coverMediaId: "med-010" },
    { id: "alb-005", projectId: "prj-005", name: "Wisuda Bimo", description: "Momen kelulusan sarjana.", coverMediaId: "med-012" }
  ],
  media: [
    { id: "med-001", albumId: "alb-001", projectId: "prj-002", fileName: "prewedding-01.jpg", type: "image/jpeg", sizeBytes: 2457600, image: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=900&h=700&fit=crop&auto=format", sortOrder: 1 },
    { id: "med-002", albumId: "alb-001", projectId: "prj-002", fileName: "prewedding-02.jpg", type: "image/jpeg", sizeBytes: 3110400, image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&h=700&fit=crop&auto=format", sortOrder: 2 },
    { id: "med-003", albumId: "alb-001", projectId: "prj-002", fileName: "prewedding-03.jpg", type: "image/jpeg", sizeBytes: 2785280, image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900&h=700&fit=crop&auto=format", sortOrder: 3 },
    { id: "med-004", albumId: "alb-002", projectId: "prj-001", fileName: "persiapan-01.jpg", type: "image/jpeg", sizeBytes: 2816000, image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&h=700&fit=crop&auto=format", sortOrder: 1 },
    { id: "med-005", albumId: "alb-002", projectId: "prj-001", fileName: "persiapan-02.jpg", type: "image/jpeg", sizeBytes: 2560000, image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&h=700&fit=crop&auto=format", sortOrder: 2 },
    { id: "med-006", albumId: "alb-002", projectId: "prj-001", fileName: "persiapan-03.jpg", type: "image/jpeg", sizeBytes: 2949120, image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&h=700&fit=crop&auto=format", sortOrder: 3 },
    { id: "med-007", albumId: "alb-003", projectId: "prj-003", fileName: "seminar-01.jpg", type: "image/jpeg", sizeBytes: 3317760, image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=900&h=700&fit=crop&auto=format", sortOrder: 1 },
    { id: "med-008", albumId: "alb-003", projectId: "prj-003", fileName: "seminar-02.jpg", type: "image/jpeg", sizeBytes: 2621440, image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&h=700&fit=crop&auto=format", sortOrder: 2 },
    { id: "med-009", albumId: "alb-003", projectId: "prj-003", fileName: "seminar-03.jpg", type: "image/jpeg", sizeBytes: 3145728, image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&h=700&fit=crop&auto=format", sortOrder: 3 },
    { id: "med-010", albumId: "alb-004", projectId: "prj-004", fileName: "ultah-01.jpg", type: "image/jpeg", sizeBytes: 3670016, image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&h=700&fit=crop&auto=format", sortOrder: 1 },
    { id: "med-011", albumId: "alb-004", projectId: "prj-004", fileName: "ultah-02.jpg", type: "image/jpeg", sizeBytes: 2867200, image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&h=700&fit=crop&auto=format", sortOrder: 2 },
    { id: "med-012", albumId: "alb-005", projectId: "prj-005", fileName: "wisuda-01.jpg", type: "image/jpeg", sizeBytes: 3276800, image: "https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?w=900&h=700&fit=crop&auto=format", sortOrder: 1 }
  ],
  subscriptions: [
    { id: "sub-001", userId: "usr-001", planId: "sp-002", status: "aktif", periodStart: "2024-01-12", periodEnd: "2025-01-12" },
    { id: "sub-002", userId: "usr-002", planId: "sp-004", status: "aktif", periodStart: "2024-02-03", periodEnd: "2025-02-03" },
    { id: "sub-003", userId: "usr-003", planId: "sp-001", status: "aktif", periodStart: "2024-03-21", periodEnd: "2025-03-21" }
  ],
  payments: [
    { id: "pay-001", userId: "usr-001", orderId: "ORD-2024-0001", amountIdr: 9900, status: "lunas", createdAt: "2024-01-12" },
    { id: "pay-002", userId: "usr-002", orderId: "ORD-2024-0002", amountIdr: 39900, status: "lunas", createdAt: "2024-02-03" },
    { id: "pay-003", userId: "usr-001", orderId: "ORD-2024-0003", amountIdr: 750000, status: "menunggu", createdAt: "2024-04-02" },
    { id: "pay-004", userId: "usr-003", orderId: "ORD-2024-0004", amountIdr: 300000, status: "gagal", createdAt: "2024-05-10" }
  ],
  requests: [
    { id: "req-001", userId: "usr-001", customerName: "Rara Pelanggan", email: "pelanggan@momenin.id", phone: "0812-3456-7801", eventType: "Pernikahan", eventDate: "2024-12-20", eventLocation: "Bali", packageId: "pkg-003", notes: "Acara pagi sampai sore.", status: "disetujui", createdAt: "2024-05-02" },
    { id: "req-002", userId: "usr-002", customerName: "Dimas dan Sinta", email: "pasangan@momenin.id", phone: "0812-3456-7802", eventType: "Prewedding", eventDate: "2024-11-10", eventLocation: "Jakarta", packageId: "pkg-001", notes: "", status: "diproses", createdAt: "2024-05-18" },
    { id: "req-003", userId: "usr-003", customerName: "Bimo Saputra", email: "bimo@momenin.id", phone: "0812-3456-7803", eventType: "Akademik", eventDate: "2024-10-05", eventLocation: "Bandung", packageId: "pkg-002", notes: "Wisuda pukul 09.00.", status: "baru", createdAt: "2024-06-01" },
    { id: "req-004", userId: "usr-002", customerName: "Dimas dan Sinta", email: "pasangan@momenin.id", phone: "0812-3456-7802", eventType: "Keluarga", eventDate: "2024-09-15", eventLocation: "Yogyakarta", packageId: "pkg-001", notes: "", status: "ditolak", createdAt: "2024-06-10" }
  ],
  folders: [
    { id: "fol-001", userId: "usr-002", parentId: null, name: "Pernikahan" },
    { id: "fol-002", userId: "usr-002", parentId: "fol-001", name: "Foto Keluarga" },
    { id: "fol-003", userId: "usr-001", parentId: null, name: "Kenangan" }
  ],
  files: [
    { id: "fil-001", userId: "usr-002", folderId: "fol-001", fileName: "undangan.jpg", type: "image/jpeg", sizeBytes: 2097152, createdAt: "2024-04-10" },
    { id: "fil-002", userId: "usr-002", folderId: "fol-002", fileName: "keluarga.jpg", type: "image/jpeg", sizeBytes: 3145728, createdAt: "2024-04-12" },
    { id: "fil-003", userId: "usr-002", folderId: "fol-002", fileName: "video-persiapan.mp4", type: "video/mp4", sizeBytes: 15728640, createdAt: "2024-04-15" },
    { id: "fil-004", userId: "usr-001", folderId: "fol-003", fileName: "seminar.jpg", type: "image/jpeg", sizeBytes: 1048576, createdAt: "2024-05-01" }
  ],
  activity: [
    { id: "act-001", actorId: "usr-004", action: "membuat proyek", entityType: "project", entityId: "prj-001", createdAt: "2024-04-02" },
    { id: "act-002", actorId: "usr-004", action: "menambah album", entityType: "album", entityId: "alb-001", createdAt: "2024-03-16" },
    { id: "act-003", actorId: "usr-004", action: "menyetujui permintaan", entityType: "request", entityId: "req-001", createdAt: "2024-05-03" },
    { id: "act-004", actorId: "usr-004", action: "memperbarui paket", entityType: "package", entityId: "pkg-003", createdAt: "2024-05-20" },
    { id: "act-005", actorId: "usr-004", action: "menambah pelanggan", entityType: "user", entityId: "usr-003", createdAt: "2024-03-21" }
  ]
};
