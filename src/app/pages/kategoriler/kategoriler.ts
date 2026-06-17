import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../core/services/todo.service';
import { Kategori } from '../../core/models/todo.model';

@Component({
  selector: 'app-kategoriler',
  templateUrl: './kategoriler.html',
  styleUrl: './kategoriler.scss',
  imports: [CommonModule, FormsModule]
})
export class Kategoriler implements OnInit {

  kategoriler: Kategori[] = [];

  yeniKategoriAd: string = '';
  yeniKategoriRenk: string = '#4f46e5';

  duzenlenenId: number | null = null;
  duzenlenenAd: string = '';
  duzenlenenRenk: string = '';

  // ── MODAL ─────────────────────────────
  onayModalAcik: boolean = false;
  onayMesaji: string = '';
  onayIslemi: (() => void) | null = null;

  constructor(
    private todoService: TodoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.kategorileriYukle();
  }

  kategorileriYukle() {
    this.kategoriler = this.todoService.kategorileriGetir();
  }

  kategoriEkle() {
    if (!this.yeniKategoriAd.trim()) return;

    this.todoService.kategoriEkle(
      this.yeniKategoriAd.trim(),
      this.yeniKategoriRenk
    );

    this.yeniKategoriAd = '';
    this.yeniKategoriRenk = '#4f46e5';

    this.kategorileriYukle();
  }

  duzenlemeyiAc(k: Kategori) {
    this.duzenlenenId = k.id;
    this.duzenlenenAd = k.ad;
    this.duzenlenenRenk = k.renk;
  }

  duzenlemeyiKaydet() {
    if (!this.duzenlenenAd.trim() || this.duzenlenenId === null) return;

    const guncellenen: Kategori = {
      id: this.duzenlenenId,
      ad: this.duzenlenenAd.trim(),
      renk: this.duzenlenenRenk
    };

    this.todoService.kategoriGuncelle(guncellenen);

    this.duzenlenenId = null;

    this.kategorileriYukle();
  }

  duzenlemeyiIptalEt() {
    this.duzenlenenId = null;
  }

  // ── MODAL FONKSİYONLARI ───────────────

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
    if (this.onayIslemi) {
      this.onayIslemi();
    }

    this.modalKapat();
  }

  // ── SİLME İŞLEMİ ──────────────────────

  kategoriSil(id: number) {
    this.onayModalAc(
      'Bu kategoriyi silmek istediğinize emin misiniz?',
      () => {
        this.todoService.kategoriSil(id);
        this.kategorileriYukle();
      }
    );
  }

  geriDon() {
    this.router.navigate(['/gorevler']);
  }
}