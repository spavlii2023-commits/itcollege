// Практична робота №4
// Варіант 2 — «Онлайн-магазин»
// Product — назва, ціна, категорія
// Order — список товарів, загальна сума, додавання товару
// Customer — ім'я, список замовлень, перегляд замовлень
// Спільні методи (addTo, formatPrice) винесені в базовий Entity
// і успадковуються через ланцюжок прототипів.

// Базовий конструктор зі спільними методами
function Entity() {}

Entity.prototype.addTo = function (list, item) {
  list.push(item);
  return this;
};

Entity.prototype.formatPrice = function (value) {
  return `${value.toLocaleString('uk-UA', { minimumFractionDigits: 2 })} грн`;
};

// Product
function Product(name, price, category) {
  this.name = name;
  this.price = price;
  this.category = category;
}

Product.prototype = Object.create(Entity.prototype);
Product.prototype.constructor = Product;

Product.prototype.getInfo = function () {
  return `${this.name} (${this.category}) — ${this.formatPrice(this.price)}`;
};

// Order
function Order(number) {
  this.number = number;
  this.products = [];
  this.total = 0;
}

Order.prototype = Object.create(Entity.prototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function (product) {
  this.addTo(this.products, product); // спільний метод з Entity
  this.total += product.price;
  return this;
};

Order.prototype.getSummary = function () {
  const items = this.products.map((product) => product.name).join(', ');
  return `Замовлення №${this.number}: [${items}] на суму ${this.formatPrice(this.total)}`;
};

// Customer
function Customer(name) {
  this.name = name;
  this.orders = [];
}

Customer.prototype = Object.create(Entity.prototype);
Customer.prototype.constructor = Customer;

Customer.prototype.addOrder = function (order) {
  return this.addTo(this.orders, order); // спільний метод з Entity
};

Customer.prototype.viewOrders = function () {
  if (this.orders.length === 0) {
    return `Клієнт ${this.name}: замовлень немає`;
  }
  const list = this.orders.map((order) => order.getSummary()).join('\n  ');
  return `Клієнт ${this.name}, замовлення:\n  ${list}`;
};

// Тестові об'єкти
const laptop = new Product('Ноутбук', 25999, 'Техніка');
const mouse = new Product('Мишка', 899, 'Аксесуари');
const mug = new Product('Чашка', 250, 'Посуд');

const order1 = new Order(1);
order1.addProduct(laptop).addProduct(mouse);

const order2 = new Order(2);
order2.addProduct(mug);

const customer = new Customer('Олег Коваль');
customer.addOrder(order1).addOrder(order2);

// Демонстрація роботи методів
console.log('--- Варіант 2: Онлайн-магазин ---');
console.log(laptop.getInfo());
console.log(mouse.getInfo());
console.log(order1.getSummary());
console.log(order2.getSummary());
console.log(customer.viewOrders());

// Перевірка ланцюжка прототипів
console.log(`order1 instanceof Order:    ${order1 instanceof Order}`);
console.log(`order1 instanceof Entity:   ${order1 instanceof Entity}`);
console.log(`Спільний метод addTo успадковано: ${typeof order1.addTo}`);
console.log(`formatPrice(1500): ${order1.formatPrice(1500)}`);
