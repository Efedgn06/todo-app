import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../core/services/todo.service';
import { Todo, Kategori } from '../../core/models/todo.model';
import { Sidebar } from '../../shared/components/sidebar/sidebar';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
  imports: [CommonModule, FormsModule, Sidebar]
})
export class TodoList implements OnInit {
  @ViewChild(Sidebar) sidebar!: Sidebar;

  sayfaBoyutu: number = 10;
  gosterilenKayitSayisi: number = 10;
  gorevler: Todo[] = [];
  filtrelenmisGorevler: Todo[] = [];
  kategoriler: Kategori[] = [];

  aktifMenu: string = 'tumGorevler';
  secilenKategori: number | null = null;
  secilenOncelik: string | null = null;
  siralamaYonu: string = 'yeni';
  aramaMetni: string = '';

  // ── MODAL DEĞİŞKENLERİ ──
  onayModalAcik: boolean = false;
  onayMesaji: string = '';
  onayIslemi: (() => void) | null = null;

  constructor(private todoService: TodoService, private router: Router) {}

  ngOnInit() {
    this.verileriYukle();
  }

  verileriYukle() {
    this.gorevler = this.todoService.gorevleriGetir();
    this.kategoriler = this.todoService.kategorileriGetir();
    this.filtrele();
    this.sidebar?.yenile();
  }

  menuDegisti(menuId: string) {
    this.aktifMenu = menuId;
    this.filtrele();
  }

  filtrele() {
    const bugun = new Date().toISOString().split('T')[0];
    let sonuc = [...this.gorevler];

    switch(this.aktifMenu) {
      case 'tumGorevler': sonuc = sonuc.filter(g => !g.silindi); break;
      case 'bugun': sonuc = sonuc.filter(g => !g.silindi && g.tarih === bugun); break;
      case 'yuksekOncelik': sonuc = sonuc.filter(g => !g.silindi && g.oncelik === 'Yüksek' && !g.tamamlandi); break;
      case 'tamamlananlar': sonuc = sonuc.filter(g => !g.silindi && g.tamamlandi); break;
      case 'tarihibGecmis': sonuc = sonuc.filter(g => !g.silindi && g.tarih < bugun && !g.tamamlandi); break;
      case 'copKutusu': sonuc = sonuc.filter(g => g.silindi); break;
    }

    if (this.aktifMenu !== 'copKutusu') {
      if (this.secilenKategori !== null) sonuc = sonuc.filter(g => g.kategoriId === this.secilenKategori);
      if (this.secilenOncelik !== null) sonuc = sonuc.filter(g => g.oncelik === this.secilenOncelik);

      if (this.siralamaYonu === 'yeni') {
        sonuc.sort((a, b) => new Date(b.tarih).getTime() - new Date(a.tarih).getTime());
      } else {
        sonuc.sort((a, b) => new Date(a.tarih).getTime() - new Date(b.tarih).getTime());
      }
    }

    if (this.aramaMetni && this.aramaMetni.trim() !== '') {
      const aranan = this.aramaMetni.toLowerCase().trim();
      sonuc = sonuc.filter(g => g.baslik.toLowerCase().includes(aranan) || (g.aciklama && g.aciklama.toLowerCase().includes(aranan)));
    }

    this.filtrelenmisGorevler = sonuc;
    this.gosterilenKayitSayisi = this.sayfaBoyutu;
  }

  get aktifBaslik(): string {
    const menu = { tumGorevler: 'Tüm Görevler', bugun: 'Bugünün Görevleri', yuksekOncelik: 'Yüksek Öncelikli', tamamlananlar: 'Tamamlananlar', tarihibGecmis: 'Tarihi Geçmiş', copKutusu: 'Çöp Kutusu' } as any;
    return menu[this.aktifMenu] || 'Görevler';
  }

  get gorunenGorevler(): Todo[] {
  return this.filtrelenmisGorevler.slice(
    0,
    this.gosterilenKayitSayisi
  );
}

  get bosMesaj(): string {
    if (this.aramaMetni && this.aramaMetni.trim() !== '') return `"${this.aramaMetni}" ile eşleşen görev bulunamadı.`;
    const mesajlar = { tumGorevler: 'Henüz görev yok. Yeni bir görev ekle!', bugun: 'Bugün için görev yok.', yuksekOncelik: 'Yüksek öncelikli görev yok.', tamamlananlar: 'Henüz tamamlanan görev yok.', tarihibGecmis: 'Tarihi geçmiş görev yok.', copKutusu: 'Çöp kutusu boş.' } as any;
    return mesajlar[this.aktifMenu] || 'Görev bulunamadı.';
  }

  tamamlanmaDegistir(id: number) {
    this.todoService.tamamlanmaDurumunuDegistir(id);
    this.verileriYukle();
  }

  // ── MODAL FONKSİYONLARI ──
  onayModalAc(mesaj: string, islem: () => void) {
    this.onayMesaji = mesaj;
    this.onayIslemi = islem;
    this.onayModalAcik = true;
  }

  modalKapat() {
    this.onayModalAcik = false;
    this.onayIslemi = null;
  }

  modalOnayla() {
    if (this.onayIslemi) this.onayIslemi();
    this.modalKapat();
  }

  // ── SİLME İŞLEMLERİ (Modala Bağlandı) ──
  gorevSil(id: number) {
    this.onayModalAc('Bu görevi çöp kutusuna taşımak istediğinize emin misiniz?', () => {
      this.todoService.gorevSil(id);
      this.verileriYukle();
    });
  }

  gorevKaliciSil(id: number) {
    this.onayModalAc('Bu görevi kalıcı olarak silmek istediğinize emin misiniz? Bu işlem geri alınamaz.', () => {
      this.todoService.gorevKaliciSil(id);
      this.verileriYukle();
    });
  }

  copKutusunuBosalt() {
    this.onayModalAc('Çöp kutusundaki tüm görevler kalıcı olarak silinecek. Emin misiniz?', () => {
      this.todoService.copKutusunuBosalt();
      this.verileriYukle();
    });
  }

  gorevGeriAl(id: number) {
    this.todoService.gorevGeriAl(id);
    this.verileriYukle();
  }

  gorevDuzenle(id: number) {
    this.router.navigate(['/form', id]);
  }

  yeniGorevEkle() {
    this.router.navigate(['/form']);
  }
  dahaFazlaYukle() {
  this.gosterilenKayitSayisi += this.sayfaBoyutu;
  }
  trackByGorevId(index: number, gorev: Todo): number {
  return gorev.id;
}
  kategoriAdiniGetir(id: number): string {
    const kategori = this.kategoriler.find(k => k.id === id);
    return kategori ? kategori.ad : 'Kategorisiz';
  }

  kategoriRenginiGetir(id: number): string {
    const kategori = this.kategoriler.find(k => k.id === id);
    return kategori ? kategori.renk : '#cccccc';
  }
}