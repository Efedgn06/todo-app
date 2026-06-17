import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../core/services/todo.service';
import { Todo, Kategori } from '../../core/models/todo.model';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.scss',
  imports: [CommonModule, FormsModule]
})
export class TodoForm implements OnInit {

  kategoriler: Kategori[] = [];
  duzenlemeModu: boolean = false;
  bugunTarihi: string = '';

 gorev: Omit<Todo, 'id'> = {
  baslik: '',
  aciklama: '',
  kategoriId: 0,
  oncelik: 'Orta',
  tarih: '',
  tamamlandi: false,
  silindi: false
};

  constructor(
    private todoService: TodoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Bugünün tarihini al (tarih seçicide geçmiş tarihi engeller)
    const bugun = new Date();
    this.bugunTarihi = bugun.toISOString().split('T')[0];

    // Kategorileri yükle
    this.kategoriler = this.todoService.kategorileriGetir();

    // URL'de id varsa düzenleme moduna geç
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const bulunan = this.todoService.gorevleriGetir().find(g => g.id === Number(id));
      if (bulunan) {
        this.duzenlemeModu = true;
        this.gorev = { ...bulunan };
      } else {
        this.router.navigate(['/gorevler']);
      }
    }
  }

  kaydet() {
    if (this.duzenlemeModu) {
      const guncellenen = this.gorev as Todo;
      this.todoService.gorevGuncelle(guncellenen);
    } else {
      this.todoService.gorevEkle(this.gorev);
    }
    this.router.navigate(['/gorevler']);
  }

  iptal() {
    this.router.navigate(['/gorevler']);
  }

  baslikKarakterSayisi(): number {
    return this.gorev.baslik.length;
  }

  aciklamaKarakterSayisi(): number {
    return this.gorev.aciklama.length;
  }
}