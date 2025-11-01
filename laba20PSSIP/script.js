// script.js
// Демонстрация работы с иерархической структурой DOM

// ===== ОСНОВНЫЕ ФУНКЦИИ =====

// Функция для добавления элемента в список
function addItem() {
    const list = document.getElementById('list');
    const itemCount = list.children.length;
    
    // Создаем новый элемент
    const newItem = document.createElement('li');
    newItem.textContent = `Новый элемент списка ${itemCount + 1}`;
    newItem.className = 'new-item';
    
    // Добавляем элемент в конец списка
    list.appendChild(newItem);
    
    // Обновляем информацию о DOM
    updateDOMInfo(`Добавлен новый элемент списка. Всего элементов: ${list.children.length}`);
}

// Функция для изменения текста параграфа
function changeText() {
    const paragraph = document.querySelector('#main-paragraph');
    const originalText = 'Это первоначальный текст параграфа. DOM позволяет нам изменять его динамически.';
    
    if (paragraph.textContent === originalText) {
        paragraph.textContent = 'Текст был успешно изменен с помощью JavaScript и DOM! ' + 
                               new Date().toLocaleTimeString();
        paragraph.style.color = '#e74c3c';
        paragraph.style.fontWeight = 'bold';
    } else {
        paragraph.textContent = originalText;
        paragraph.style.color = '';
        paragraph.style.fontWeight = '';
    }
    
    paragraph.classList.add('highlight');
    setTimeout(() => paragraph.classList.remove('highlight'), 1000);
    
    updateDOMInfo('Текст параграфа был изменен');
}

// Функция для удаления последнего элемента списка
function removeLastItem() {
    const list = document.getElementById('list');
    
    if (list.children.length > 0) {
        const lastItem = list.lastElementChild;
        list.removeChild(lastItem);
        updateDOMInfo(`Удален последний элемент. Осталось элементов: ${list.children.length}`);
    } else {
        updateDOMInfo('Список пуст, нечего удалять');
    }
}

// ===== НАВИГАЦИЯ ПО DOM =====

// Функция для демонстрации обхода DOM
function traverseDOM() {
    const content = document.getElementById('content');
    let structure = '=== ИЕРАРХИЯ DOM ===\n\n';
    
    // Рекурсивная функция для обхода DOM
    function traverseNode(node, level = 0) {
        const indent = '  '.repeat(level);
        structure += `${indent}${node.nodeName}`;
        
        if (node.id) {
            structure += ` (#${node.id})`;
        }
        if (node.className) {
            structure += ` (.${node.className})`;
        }
        structure += '\n';
        
        // Рекурсивно обходим дочерние элементы
        node.childNodes.forEach(child => {
            if (child.nodeType === Node.ELEMENT_NODE) {
                traverseNode(child, level + 1);
            }
        });
    }
    
    traverseNode(content);
    document.getElementById('structure-view').textContent = structure;
    updateDOMInfo('Выполнен обход DOM-структуры');
}

// Функция для показа структуры элемента
function showElementStructure() {
    const list = document.getElementById('list');
    let info = '=== СТРУКТУРА СПИСКА ===\n\n';
    
    info += `Родительский элемент: ${list.parentNode.nodeName}\n`;
    info += `Количество дочерних элементов: ${list.children.length}\n`;
    info += `Первый элемент: ${list.firstElementChild?.textContent || 'нет'}\n`;
    info += `Последний элемент: ${list.lastElementChild?.textContent || 'нет'}\n\n`;
    
    // Информация о соседних элементах
    info += 'Соседние элементы:\n';
    const previousSibling = list.previousElementSibling;
    const nextSibling = list.nextElementSibling;
    
    if (previousSibling) {
        info += `← Предыдущий: ${previousSibling.nodeName}\n`;
    }
    if (nextSibling) {
        info += `→ Следующий: ${nextSibling.nodeName}\n`;
    }
    
    document.getElementById('structure-view').textContent = info;
    updateDOMInfo('Показана структура элемента списка');
}

// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====

// Функция для обновления информации о DOM
function updateDOMInfo(message) {
    const domInfo = document.getElementById('dom-info');
    const timestamp = new Date().toLocaleTimeString();
    
    domInfo.innerHTML += `<div style="margin: 5px 0; padding: 5px; background: #2c3e50; border-radius: 3px;">
        <strong>[${timestamp}]</strong> ${message}
    </div>`;
    
    // Автопрокрутка к последнему сообщению
    domInfo.scrollTop = domInfo.scrollHeight;
}

// Функция для демонстрации различных методов доступа
function demonstrateAccessMethods() {
    const methodsInfo = '=== МЕТОДЫ ДОСТУПА К DOM ===\n\n';
    
    // getElementById
    const byId = document.getElementById('content');
    
    // getElementsByClassName
    const byClass = document.getElementsByClassName('special');
    
    // getElementsByTagName
    const byTag = document.getElementsByTagName('li');
    
    // querySelector
    const firstPara = document.querySelector('p');
    
    // querySelectorAll
    const allButtons = document.querySelectorAll('button');
    
    let info = methodsInfo;
    info += `getElementById: найдено ${byId ? 1 : 0} элементов\n`;
    info += `getElementsByClassName: найдено ${byClass.length} элементов\n`;
    info += `getElementsByTagName: найдено ${byTag.length} элементов\n`;
    info += `querySelector: найдено ${firstPara ? 1 : 0} элементов\n`;
    info += `querySelectorAll: найдено ${allButtons.length} элементов\n`;
    
    document.getElementById('structure-view').textContent = info;
    updateDOMInfo('Продемонстрированы различные методы доступа к DOM');
}

// ===== ИНИЦИАЛИЗАЦИЯ =====

// Привязка событий к кнопкам при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Основные кнопки
    document.getElementById('addItem').addEventListener('click', addItem);
    document.getElementById('changeText').addEventListener('click', changeText);
    document.getElementById('removeLast').addEventListener('click', removeLastItem);
    document.getElementById('traverseDOM').addEventListener('click', traverseDOM);
    document.getElementById('showStructure').addEventListener('click', showElementStructure);
    
    // Дополнительная демонстрация при двойном клике на заголовок
    document.querySelector('h1').addEventListener('dblclick', demonstrateAccessMethods);
    
    // Демонстрация навигации по DOM при клике на элементы списка
    document.getElementById('list').addEventListener('click', function(e) {
        if (e.target.tagName === 'LI') {
            updateDOMInfo(`Кликнут элемент списка: "${e.target.textContent}"`);
            e.target.classList.toggle('highlight');
        }
    });
    
    // Инициализация
    updateDOMInfo('Страница загружена. Готов к работе с DOM!');
    updateDOMInfo('Используйте кнопки для демонстрации работы с иерархической структурой DOM');
});

// Дополнительная функция для демонстрации создания сложной структуры
function createComplexStructure() {
    const container = document.querySelector('.container');
    
    // Создаем новую секцию
    const newSection = document.createElement('div');
    newSection.className = 'dynamic-section';
    newSection.innerHTML = `
        <h3>Динамически созданная структура</h3>
        <div class="nested">
            <p>Этот элемент был создан с помощью JavaScript</p>
            <button class="inner-btn">Внутренняя кнопка</button>
        </div>
    `;
    
    container.appendChild(newSection);
    
    // Добавляем обработчик для вновь созданной кнопки
    newSection.querySelector('.inner-btn').addEventListener('click', function() {
        updateDOMInfo('Нажата динамически созданная кнопка!');
    });
    
    updateDOMInfo('Создана сложная DOM-структура');
}