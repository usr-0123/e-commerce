const Image1 = './assets/home-banner.JPG';

showPage();

function showPage(page) {

    if (!page) {
        page = 'home';
    }

    const pages = {
        home: `
            <section>
                <section id="hero">
                  <h1>Welcome to MyShop</h1>
                  <p>Find the best products at unbeatable prices!</p>
                  <a href="#" id="btn">Shop Now</a>
                </section>
    
                <section id="categories">
                  <h2>Shop by Category</h2>
                  <div id="category-list">
                    <div id="category-item-1">
                      <img src="${Image1}" alt="Electronics">
                      <p>Electronics</p>
                    </div>
                    <div id="category-item-2">
                      <img src="${Image1}" alt="Fashion">
                      <p>Fashion</p>
                    </div>
                  </div>
                </section>
    
                <section id="featured">
                  <h2>Featured Products</h2>
                  <div id="product-list">
                    <div id="product-item-1">
                      <img src="${Image1}" alt="Product 1">
                      <p>Product Name</p>
                      <p>$99.99</p>
                      <button>Add to Cart</button>
                    </div>
                    <div id="product-item-2">
                      <img src="${Image1}" alt="Product 2">
                      <p>Product Name</p>
                      <p>$79.99</p>
                      <button>Add to Cart</button>
                    </div>
                  </div>
                </section>
    
                <section id="testimonials">
                  <h2>What Our Customers Say</h2>
                  <blockquote>"Amazing products! Fast delivery and great quality!" - John Doe</blockquote>
                </section>
    
                <section id="newsletter">
                  <h2>Subscribe to Our Newsletter</h2>
                  <input type="email" placeholder="Enter your email">
                  <button>Subscribe</button>
                </section>
            </section>
        `
    }

    const innerHTML = pages[page];

    console.log('Child',innerHTML);

    console.log('Parent', document.getElementById('child-pages'));

    let parentHTML = document.getElementById('child-pages');


    if(parentHTML) {
        parentHTML.innerHTML = innerHTML
    }
}
