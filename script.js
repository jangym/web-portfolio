AOS.init({
duration: 1000,
once: false
});

// 커스텀 커서
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
cursor.style.left = e.clientX + 'px';
cursor.style.top = e.clientY + 'px';
});

const hoverElements = document.querySelectorAll('a, .contact_btn, .contact_button');

hoverElements.forEach(elem => {
    // 마우스를 올렸을 때 커서에 'active' 클래스 추가
    elem.addEventListener('mouseenter', () => {
        cursor.classList.add('active');
    });
    // 마우스가 떠났을 때 'active' 클래스 제거
    elem.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
    });
});

const menuItems = document.querySelectorAll(".menu a , .contact_btn, .contact_button");
menuItems.forEach(item => {

```
item.addEventListener("mouseenter", () => {
    cursor.classList.add("active");
});

item.addEventListener("mouseleave", () => {
    cursor.classList.remove("active");
});
```

});