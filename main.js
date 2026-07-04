
var showMoreBtn = document.querySelector('.btn-show');
showMoreBtn.addEventListener('click', function() {
    showMoreBtn.style.display = 'none';
});


var mainCarImg = document.getElementById('main-car-img');
mainCarImg.addEventListener('click', function() {
    mainCarImg.src = 'img/blue-super-car.png'; 
});


var bookButtons = document.querySelectorAll('.btn-book');
bookButtons.forEach(button => {
    button.addEventListener('click', function() {
       var card = button.closest('.card');
        var countSpan = card.querySelector('.count');
        let currentCount = parseInt(countSpan.innerText);
        if (currentCount > 0) {
            countSpan.innerText = currentCount - 1;
        }
    });
});


var readMoreBtn = document.querySelector('.btn-read');
var clientImg = document.getElementById('client-img');
var reviewbara = document.getElementById('review-para');

readMoreBtn.addEventListener('click', function() {
    clientImg.src = 'img/client.png'; 
    reviewbara.innerText = 'I had a great experience of the car wash. The service was quick and efficient, and my car was cleaned thoroughly with attention to detail. The staff were professional and committed to providing the best service possible. Additionally, the prices were reasonable considering the quality of the work. I will definitely be coming back and would recommend this car wash to anyone looking for excellent service.';
    
    
    reviewbara.style.opacity = 0;
    setTimeout(() => {
        reviewbara.style.transition = 'opacity 0.5s';
        reviewbara.style.opacity = 1;
    }, 50);
});