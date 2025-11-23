// 1-qator: HTML da id="tugma" bo'lgan elementni topib, 'tugma' degan o'zgaruvchiga saqlaymiz.
const tugma = document.getElementById('tugma');

// 2-qator: HTML da id="matn" bo'lgan elementni topib, 'matn' degan o'zgaruvchiga saqlaymiz.
const matn = document.getElementById('matn');

// 4-qator: 'tugma' o'zgaruvchisiga 'click' (bosish) hodisasini eshituvchi qo'shamiz.
// Ya'ni, foydalanuvchi tugmani bossa, keyingi qatordagi funksiya ishga tushadi.
tugma.addEventListener('click', function() {
    
    // 6-qator: 'matn' o'zgaruvchisining ichidagi matnni yangi matnga almashtiramiz.
    matn.textContent = 'Bu matn o\'zgartirildi!';

});