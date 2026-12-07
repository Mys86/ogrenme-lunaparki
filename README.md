# Öğrenme Lunaparkı

6. sınıf için Türkçe öğrenme oyunları. Matematik ve sosyal/tarih ilk döneme, Din Kültürü oyunu yılın beş ünitesine yöneliktir. Statik HTML; sunucu, API, üyelik veya ücretli hizmet gerektirmez.

**Site:** https://mys86.github.io/ogrenme-lunaparki/

- `index.html`: üç oyuna giriş sayfası.
- `matematik.html`: Kıvılcım Lunaparkı, 36 matematik görevi, üç seviye.
- `sosyal-tarih.html`: Atlasın Muhafızları, 30 görev.
- [`din-kulturu.html`](https://mys86.github.io/ogrenme-lunaparki/din-kulturu.html): İyilik Şehri; 20 açıklamalı konu, 30 etkileşimli görev, üç çalışma düzeyi. [Kapsam ve kaynaklar](docs/din-kulturu-kapsam.md).

Oyunların kaynak ve kapsam bilgileri kendi içlerindedir. MEB'e bağlı resmî bir site değildir.

İlerleme oyunların açıldığı tarayıcının yerel deposunda saklanır. Cihazlar arasında eşitlenmez. Yerel HTML dosyasındaki eski kayıtlar web sitesine kendiliğinden taşınmaz.

Her oyun tek HTML dosyasıdır ve indirilerek çevrimdışı oynanabilir. Ücretsiz GitHub Pages adresi kullanılır; özel alan adı satın almak gerekmez.

## Güncelleme

İlgili HTML dosyasını değiştirip `main` dalına gönderin. GitHub Pages, `main` dalının kök klasöründen yayımlar.

Din Kültürü oyununun kaynaklarını `din-kulturu/` klasöründe düzenleyin ve `python3 din-kulturu/build.py` ile tek HTML dosyasını yeniden üretin. Kontroller: `node tests/din-engine.cjs` ve Playwright kurulu ortamda `node tests/din-browser.cjs`.
