const app = Vue.createApp({
  data:function() {
    return {
      cart:0,
      product: "Socks",
      image: 'assets/images/socks_green.jpg',   
      inventory: 100,
      onSale: true,
      link: 'https://drive.google.com/drive/u/1/folders/1SYcRqOPP4heSAKRf-tpgEWIjH_RqcQlh',
      details: ['80% cotton', '20% polyester', '30% wool'],
      variants: [
        { id: 2234, color: 'green', image: 'assets/images/socks_green.jpg' },
        { id: 2235, color: 'blue', image: 'assets/images/socks_blue.jpg' }
      ],
      sizes: ['S', 'M', 'L', 'XL' ]
    }
  },
  methods: {
    addToCart() {
      this.cart += 1
    },
    removeFromCart() {
      if(this.cart > 0) {
        this.cart -= 1
      }},
    updateImage(variantImage) {
      this.image = variantImage
    }
}
})
.mount('#app')