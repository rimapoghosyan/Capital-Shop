document.addEventListener('DOMContentLoaded', function () {
    const slideContainer = document.querySelector('.slides');
    const slides = document.querySelectorAll('.slide');
    const testemonialslideContainer = document.querySelector('.testemonialslides');
    const testemonialslides = document.querySelectorAll('.testemonialslide');

    let currentSlide = 0;
    let currentSlide2 = 0;

    function showSlide(index) {
        const newTransformValue = -index * 100 + '%';
        slideContainer.style.transform = `translateX(${newTransformValue})`;
    }

    var searchbtn = document.getElementById('search');
    var searchbox = document.getElementById('searchbox');
    var closesearch = document.getElementById('closesearch');

    searchbtn.onclick = function () {
        searchbox.style.display = 'flex'
    }
    closesearch.onclick = function () {
        searchbox.style.display = 'none'
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    document.getElementById('nextbtn').onclick = function () {
        nextSlide()
    }
    document.getElementById('prevbtn').onclick = function () {
        nextSlide()
    }
    function showSlide2(index) {
        const newTransformValue = -index * 110 + '%';
        testemonialslideContainer.style.transform = `translateX(${newTransformValue})`;
    }

    function nextSlide2() {
        currentSlide2 = (currentSlide2 + 1) % testemonialslides.length;
        showSlide2(currentSlide2);
    }
    document.getElementById('testemonialnextbtn').onclick = function () {
        nextSlide2()
    }
    document.getElementById('testemonialprevbtn').onclick = function () {
        nextSlide2()
    }
    var bagproducts = JSON.parse(localStorage.getItem('bagproducts')) || []
    console.log(bagproducts);

    class Product {
        constructor(img, category, oldprice, newprice) {
            this.img = img;
            this.category = category;
            this.oldprice = oldprice;
            this.newprice = newprice;
        }
        render = function () {
            const product = document.createElement('article');
            product.classList.add('product');
            product.innerHTML = `
        <div>
        <img src = "${this.img}"/>
        </div>
        <ul>
        <li>
        <button class="addtobag"><i class="fa-solid fa-cart-shopping"></i></button>
        </li>
        <li>
        <button><i class="fa-solid fa-magnifying-glass"></i></button>
        </li>
        </ul>
        <h5>${this.category}</h5> 
        <div>
        <span>$${this.newprice}</span>
        <span><del>$${this.oldprice}</del></span>
        </div>
        `
            document.querySelector('.product_box').append(product)

            product.querySelector('.addtobag').onclick = () => {
                bagproducts.push(this); // Push the Product instance, not the DOM element
                console.log(bagproducts);
                localStorage.setItem('bagproducts', JSON.stringify(bagproducts));
            }

        }
    }
    var products = [
        new Product(
            "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/latest1.jpg",
            "Cashmere Tank + Bag",
            98.25,
            120.55,
        ),
        new Product(
            "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/latest2.jpg",
            "Cashmere Tank + Bag",
            75.45,
            90.65,
        ),
        new Product(
            "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/latest3.jpg",
            "Cashmere Tank + Bag",
            110.25,
            160.75,
        ),
        new Product(
            "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/latest4.jpg",
            "Cashmere Tank + Bag",
            98.15,
            120.45,
        ),

    ]
    products.map((e) => {
        e.render()
    })

    bagproducts.map((item) => {
        const bagitem = document.createElement('li');
        bagitem.innerHTML = `
        <img src ="${item.img}"/>
        <div>
        <h3>${item.category}</h3>
        <span>$${item.newprice}</span>
       <div>
        <button id = "minusbtn">-</button>
        <span id = "productcount"></span>
        <button id = "plusbtn">+</button>
       </div>
        </div>
        `
        document.querySelector('.bagbox ul').append(bagitem)
        var currentcount = 1;
        bagitem.querySelector('#productcount').textContent = currentcount
        bagitem.querySelector('#plusbtn').onclick = function () {
            currentcount++
            bagitem.querySelector('#productcount').textContent = currentcount
            bagitem.querySelector('#minusbtn').onclick = function () {
                if (currentcount > 1) {
                    currentcount--
                    bagitem.querySelector('#productcount').textContent = currentcount
                }

            }

        }
    })
    var bagbtn = document.getElementById('bagbtn');

    var tooglemenucount = 1
    document.getElementById('menubtn').onclick = function () {
        tooglemenucount++
        if (tooglemenucount % 2 == 0) {
            document.getElementById('menubtn').innerHTML = '<i class="fa-solid fa-xmark"></i>'
            document.querySelector('nav').style.height = '400px'
            document.querySelector('nav').style.padding = '20px'
        } else {
            document.getElementById('menubtn').innerHTML = '<i class="fa-solid fa-bars-staggered"></i>'
            document.querySelector('nav').style.height = '0'
            document.querySelector('nav').style.padding = '0 20px'
        }
    }
    bagbtn.onclick = function () {
        document.querySelector('.bagbox').style.right = '0'
        document.querySelector('.bagbox').style.display = 'flex'
        if (window.innerWidth < 1200) {
            tooglemenucount++
            document.querySelector('nav').style.height = '0'
            document.querySelector('nav').style.padding = '0 20px'
            document.getElementById('menubtn').innerHTML = '<i class="fa-solid fa-bars-staggered"></i>'
        }
    }
    document.getElementById('closebagbox').onclick = function () {
        document.querySelector('.bagbox').style.right = '-100%'
        document.querySelector('.bagbox').style.display = 'none'
    }



    class LikeProduct {
        constructor(img, category, oldprice, newprice) {
            this.img = img;
            this.category = category;
            this.oldprice = oldprice;
            this.newprice = newprice;
        }
        render = function () {
            const likeproduct = document.createElement('article');
            likeproduct.classList.add('likeproduct');
            likeproduct.innerHTML = `
        <div>
        <img src = "${this.img}"/>
        </div>
        <ul>
        <li>
        <button id="addtobag"><i class="fa-solid fa-cart-shopping"></i></button>
        </li>
        <button><i class="fa-solid fa-magnifying-glass"></i></button>
        </li>
        </ul>
        <h5>${this.category}</h5>
        <div>
        <span>$${this.newprice}</span>
        <span><del>$${this.oldprice}<del/></span>
        </div>
        `
            document.querySelector('.likeproduct_box').append(likeproduct)
        }
    }

    var likeproducts = [
        new LikeProduct(
            "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/latest5.jpg",
            "Cashmere Tank + Bag",
            98.25,
            120.55,
        ),
        new LikeProduct(
            "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/latest6.jpg",
            "Cashmere Tank + Bag",
            75.45,
            90.65,
        ),
        new LikeProduct(
            "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/latest7.jpg",
            "Cashmere Tank + Bag",
            110.25,
            160.75,
        ),
        new LikeProduct(
            "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/latest8.jpg",
            "Cashmere Tank + Bag",
            98.15,
            120.45,

        ),
    ]
    likeproducts.map((e) => {
        e.render()
    })

})

class LatestNew {
    constructor(img, category, name, description) {
        this.img = img;
        this.category = category;
        this.name = name;
        this.description = description
    }
    render = function () {
        const latestnew = document.createElement('article');
        latestnew.classList.add('latestnew');
        latestnew.innerHTML = `
        <img src = "${this.img}"/>
        <h5>${this.category}</h5>
        <a href="#">${this.name}</a>
        <p>${this.description}</p>
        <button>Read More</button>
        `
        document.querySelector('.latestnew_box').append(latestnew)
    }
}


var latestnews = [
    new LatestNew(
        "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/blog1.jpg",
        "Fashion Tips",
        "What Curling Irons Are The Best Ones",
        "Consectetur adipisicing elit.Laborum fuga incidunt laboriosam voluptas iure,delectus.."
    ),
    new LatestNew(
        "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/blog2.jpg",
        "Fashion Tips",
        `Vogue's Ultimate Guide To Autumn/<br>Winter 2019 Shoes`,
        "Consectetur adipisicing elit.Laborum fuga incidunt laboriosam voluptas iure,delectus.."
    ),
    new LatestNew(
        "https://preview.colorlib.com/theme/capitalshop/assets/img/gallery/blog3.jpg",
        "Fashion Tips",
        "What Curling Irons Are The Best Ones",
        "Consectetur adipisicing elit.Laborum fuga incidunt laboriosam voluptas iure,delectus.."
    ),
]



latestnews.map((e) => {
    e.render()
})
