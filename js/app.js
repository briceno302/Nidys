
const headerMenu=document.querySelector('.hm-header');

console.log(headerMenu.offsetTop);

window.addEventListener('scroll',()=>{
    if(window.pageYOffset > 80){
        headerMenu.classList.add('header-fixed');
    }else{
        headerMenu.classList.remove('header-fixed');
    }
})

/*=========================================
    Tabs
==========================================*/
if(document.querySelector('.hm-tabs')){

    const tabLinks=document.querySelectorAll('.hm-tab-link');
    const tabsContent=document.querySelectorAll('.tabs-content');

    tabLinks[0].classList.add('active');

    if(document.querySelector('.tabs-content')){
        tabsContent[0].classList.add('tab-active');
    }
    

    for (let i = 0; i < tabLinks.length; i++) {
        
        tabLinks[i].addEventListener('click',()=>{

            
            tabLinks.forEach((tab) => tab.classList.remove('active'));
            tabLinks[i].classList.add('active');
            
            tabsContent.forEach((tabCont) => tabCont.classList.remove('tab-active'));
            tabsContent[i].classList.add('tab-active');
            
        });
        
    }

}

/*=========================================
    MENU
==========================================*/

const menu=document.querySelector('.icon-menu');
const menuClose=document.querySelector('.cerrar-menu');

menu.addEventListener('click',()=>{
    document.querySelector('.header-menu-movil').classList.add('active');
})

menuClose.addEventListener('click',()=>{
    document.querySelector('.header-menu-movil').classList.remove('active');
})

const listProducts = document.querySelector('#listProducts');
const contentProducts = document.querySelector('#contentProducts');

let productsArray = [];

document.addEventListener('DOMContentLoaded', function(){
  eventListeners();
});

function eventListeners(){
  listProducts.addEventListener('click', getDataElements);
}

function getDataElements(e){
  if(e.target.classList.contains('btn-add')){
    const elementHtml = e.target.parentElement;
    selectData(elementHtml);
  }
}

function selectData(prod){
  const productObj = {
    img: prod.querySelector('img').src,
    title: prod.querySelector('h4').textContent,
    price: parseFloat(prod.querySelector('#currentPrice').textContent.replace('$','').replace('.','').replace(',','.')),
    id: parseInt(prod.querySelector('button[type="button"]').dataset.id, 10),
    quantity: 1
  }
  // Si ya existe, suma cantidad
  const exists = productsArray.some(prod => prod.id === productObj.id);
  if(exists){
    productsArray = productsArray.map(prod => {
      if(prod.id === productObj.id){
        prod.quantity++;
        return prod;
      } else {
        return prod;
      }
    });
  } else {
    productsArray = [...productsArray, productObj];
  }
  productsHtml();
}

function productsHtml(){
  cleanHtml();
  productsArray.forEach(prod => {
    const {img, title, price, quantity, id} = prod;

    const tr = document.createElement('tr');

    const tdImg = document.createElement('td');
    const prodImg = document.createElement('img');
    prodImg.src = img;
    prodImg.alt = 'image product';
    prodImg.width = 40;
    tdImg.appendChild(prodImg);

    const tdTitle = document.createElement('td');
    tdTitle.textContent = title;

    const tdPrice = document.createElement('td');
    tdPrice.textContent = `$${price.toFixed(2)}`;

    const tdQuantity = document.createElement('td');
    const prodQuantity = document.createElement('input');
    prodQuantity.type = 'number';
    prodQuantity.min = '1';
    prodQuantity.value = quantity;
    prodQuantity.dataset.id = id;
    prodQuantity.addEventListener('change', (e) => {
      updateQuantity(id, parseInt(e.target.value));
    });
    tdQuantity.appendChild(prodQuantity);

    const tdDelete = document.createElement('td');
    const prodDelete = document.createElement('button');
    prodDelete.type = 'button';
    prodDelete.textContent = 'X';
    prodDelete.addEventListener('click', () => {
      deleteProduct(id);
    });
    tdDelete.appendChild(prodDelete);

    tr.append(tdImg, tdTitle, tdPrice, tdQuantity, tdDelete);

    contentProducts.appendChild(tr);
  });
}

function cleanHtml(){
  contentProducts.innerHTML = '';
}

function deleteProduct(id){
  productsArray = productsArray.filter(prod => prod.id !== id);
  productsHtml();
}

function updateQuantity(id, newQuantity){
  productsArray = productsArray.map(prod => {
    if(prod.id === id){
      prod.quantity = newQuantity;
    }
    return prod;
  });
  productsHtml();
}
