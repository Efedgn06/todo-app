import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { TodoService } from '../../../core/services/todo.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  imports: [CommonModule, RouterModule, DragDropModule]
})
export class Sidebar implements OnInit {

  @Output() menuSecildi = new EventEmitter<string>();

  aktifMenu: string = 'tumGorevler';
  istatistikler: any = {};

  menuler = [
    { id: 'tumGorevler',   label: 'Tüm Görevler' },
    { id: 'bugun',         label: 'Bugünün Görevleri' },
    { id: 'yuksekOncelik', label: 'Yüksek Öncelikli' },
    { id: 'tamamlananlar', label: 'Tamamlananlar' },
    { id: 'tarihibGecmis', label: 'Tarihi Geçmiş' },
    { id: 'copKutusu',     label: 'Çöp Kutusu' },
  ];

  constructor(
    private todoService: TodoService,
    private router: Router,
    public themeService: ThemeService
  ) {}

  ngOnInit() {
    this.istatistikleriYukle();
  }

  istatistikleriYukle() {
    this.istatistikler = this.todoService.istatistikleriGetir();
  }

  yenile() {
    this.istatistikleriYukle();
  }

  menuSec(id: string) {
    this.aktifMenu = id;
    this.menuSecildi.emit(id);
    this.istatistikleriYukle();
  }

  kategorilereGit() {
    this.router.navigate(['/kategoriler']);
  }

  drop(event: CdkDragDrop<any[]>) {
    moveItemInArray(this.menuler, event.previousIndex, event.currentIndex);
  }

  istatistikSayisi(id: string): number {
    switch(id) {
      case 'tumGorevler':   return this.istatistikler.toplam || 0;
      case 'bugun':         return this.istatistikler.bugun || 0;
      case 'yuksekOncelik': return this.istatistikler.yuksekOncelik || 0;
      case 'tamamlananlar': return this.istatistikler.tamamlanan || 0;
      case 'tarihibGecmis': return this.istatistikler.tarihibGecmis || 0;
      case 'copKutusu':     return this.istatistikler.copKutusu || 0;
      default: return 0;
    }
  }
}