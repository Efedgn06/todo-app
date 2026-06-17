export interface Todo {
  id: number;
  baslik: string;
  aciklama: string;
  kategoriId: number;
  oncelik: 'Yüksek' | 'Orta' | 'Düşük';
  tarih: string;
  tamamlandi: boolean;
  silindi: boolean;
}

export interface Kategori {
  id: number;
  ad: string;
  renk: string;
}