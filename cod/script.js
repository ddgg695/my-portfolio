//Управление темной темой с локальным хранилищем
const toggleButton=document.getElementById('theme-toggle');
//1.Проверка при загрузке:Проверяем, сойранена ли уже тема в памяти
if(localStorage.getItem('theme')==='dark'){
    document.body.classList.add('dark-theme');
    toggleButton.textContent='Включить светлую тему';
}
//2.КЛИК ПО КНОПКЕ:Слушаем нажатие на переключатель
toggleButton.addEventListener('click',function(){
    //Переключаем класс темы
    document.body.classList.toggle('dark-theme');
    //3.Сохранение в память:Проверяем, какая тема сейчас включилась, и записываем это
    if(document.body.classList.contains('dark-theme')){
        toggleButton.textContent='Включить светлую тему';
        localStorage.setItem('theme','dark');
    }else{
        toggleButton.textContent='Включить темную тему';
        localStorage.setItem('theme','light');
    }
});

//1.Находим форму и поля ввода по их ID или тегам 
const contactForm=document.getElementById('contact-form');
const userNameInput=document.getElementById('name');
const userMessageInput=document.getElementById('message');
//2. Слушаем событие отправки формы (submit)
contactForm.addEventListener('submit', function(event){
    //Пердотвращаем стандартное поведение (перезагрузку страницы)
    event.preventDefault();
    
   //Получаем значения, которые ввёл пользователь, и убирает лишние пробелы (trim)
   const nameValue=userNameInput.value.trim();
   const messageValue=userMessageInput.value.trim();
   //3.Проверяем условие:например, сообщение быть длиннее 5 символов
   if(messageValue.length<5){
    alert('Пожалуйста, напишите более подробное сообщение (минимум 5 символов).');
    return;
   }
   alert(`Спасибо,${nameValue}!Вaше сообщение успешно отправлено.`);
   contactForm.reset();
})

const messageArea=document.getElementById('message');
const counterDisplay=document.getElementById('char-counter');
//Задаем максимальный лимит символов
const maxChars=200;
messageArea.addEventListener('input',function(){
    const currentLength=messageArea.value.length;
    const charsLeft=maxChars-currentLength;
    counterDisplay.textContent=`Осталось символов:${charsLeft}`;
    if(charsLeft<=20){
        counterDisplay.style.color='#e74c3c';
    }else{
        counterDisplay.style.color='#7f8c8d';
    }
    if(currentLength>maxChars){
        messageArea.value=messageArea.value.substring(0,maxChars);
        counterDisplay.textContent=`Осталось символов:0`;
    }
});