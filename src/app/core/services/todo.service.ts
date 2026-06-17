import { Injectable } from '@angular/core';
import { Todo, Kategori } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private GOREV_KEY = 'gorevler';
  private KATEGORI_KEY = 'kategoriler';

  // ─── GÖREV İŞLEMLERİ ───

  gorevleriGetir(): Todo[] {
    try {
      const data = localStorage.getItem(this.GOREV_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  gorevEkle(gorev: Omit<Todo, 'id' | 'silindi'>): void {
    const gorevler = this.gorevleriGetir();
    const yeni: Todo = { id: Date.now(), silindi: false, ...gorev };
    gorevler.push(yeni);
    localStorage.setItem(this.GOREV_KEY, JSON.stringify(gorevler));
  }

  gorevGuncelle(guncellenen: Todo): void {
    const gorevler = this.gorevleriGetir().map(g =>
      g.id === guncellenen.id ? guncellenen : g
    );
    localStorage.setItem(this.GOREV_KEY, JSON.stringify(gorevler));
  }

  gorevSil(id: number): void {
    // Direkt silmek yerine silindi olarak işaretle
    const gorevler = this.gorevleriGetir().map(g =>
      g.id === id ? { ...g, silindi: true } : g
    );
    localStorage.setItem(this.GOREV_KEY, JSON.stringify(gorevler));
  }

  gorevKaliciSil(id: number): void {
    const gorevler = this.gorevleriGetir().filter(g => g.id !== id);
    localStorage.setItem(this.GOREV_KEY, JSON.stringify(gorevler));
  }

  gorevGeriAl(id: number): void {
    const gorevler = this.gorevleriGetir().map(g =>
      g.id === id ? { ...g, silindi: false } : g
    );
    localStorage.setItem(this.GOREV_KEY, JSON.stringify(gorevler));
  }

  copKutusunuBosalt(): void {
    const gorevler = this.gorevleriGetir().filter(g => !g.silindi);
    localStorage.setItem(this.GOREV_KEY, JSON.stringify(gorevler));
  }

  tamamlanmaDurumunuDegistir(id: number): void {
    const gorevler = this.gorevleriGetir().map(g =>
      g.id === id ? { ...g, tamamlandi: !g.tamamlandi } : g
    );
    localStorage.setItem(this.GOREV_KEY, JSON.stringify(gorevler));
  }

  // ─── İSTATİSTİK ───

  istatistikleriGetir() {
    const tumGorevler = this.gorevleriGetir();
    const gorevler = tumGorevler.filter(g => !g.silindi);
    const copKutusu = tumGorevler.filter(g => g.silindi);
    const bugun = new Date().toISOString().split('T')[0];

    return {
      toplam: gorevler.length,
      tamamlanan: gorevler.filter(g => g.tamamlandi).length,
      bekleyen: gorevler.filter(g => !g.tamamlandi).length,
      bugun: gorevler.filter(g => g.tarih === bugun).length,
      yuksekOncelik: gorevler.filter(g => g.oncelik === 'Yüksek' && !g.tamamlandi).length,
      tarihibGecmis: gorevler.filter(g => g.tarih < bugun && !g.tamamlandi).length,
      copKutusu: copKutusu.length
    };
  }

  // ─── KATEGORİ İŞLEMLERİ ───

  kategorileriGetir(): Kategori[] {
    try {
      const data = localStorage.getItem(this.KATEGORI_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  kategoriEkle(ad: string, renk: string): void {
    const kategoriler = this.kategorileriGetir();
    const yeni: Kategori = { id: Date.now(), ad, renk };
    kategoriler.push(yeni);
    localStorage.setItem(this.KATEGORI_KEY, JSON.stringify(kategoriler));
  }

  kategoriGuncelle(guncellenen: Kategori): void {
    const kategoriler = this.kategorileriGetir().map(k =>
      k.id === guncellenen.id ? guncellenen : k
    );
    localStorage.setItem(this.KATEGORI_KEY, JSON.stringify(kategoriler));
  }

  kategoriSil(id: number): void {
    const kategoriler = this.kategorileriGetir().filter(k => k.id !== id);
    localStorage.setItem(this.KATEGORI_KEY, JSON.stringify(kategoriler));

    const gorevler = this.gorevleriGetir().map(g =>
      g.kategoriId === id ? { ...g, kategoriId: 0 } : g
    );
    localStorage.setItem(this.GOREV_KEY, JSON.stringify(gorevler));
  }
}