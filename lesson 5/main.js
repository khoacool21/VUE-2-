const app = Vue.createApp({
  data:function() {
    return {
      product: "Socks",
      image: 'assets/images/socks_green.jpg',   
      inventory: 100,
      onSale: true,
      link: 'https://drive.google.com/drive/u/1/folders/1SYcRqOPP4heSAKRf-tpgEWIjH_RqcQlh',
      details: ['80% cotton', '20% polyester', '30% wool'],
      variants: [
        { id: 2234, color: 'green'},
        { id: 2235, color: 'blue' }
      ],
      sizes: ['S', 'M', 'L', 'XL' ]
    }
  }
}).mount('#app')