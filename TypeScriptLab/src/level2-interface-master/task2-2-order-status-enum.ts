enum OrderStatus {
  Pending,
  Shipped,
  Delivered,
  Cancelled,
}

function checkStatus(status: OrderStatus): void {
  switch (status) {
    case OrderStatus.Pending:
      console.log('Замовлення очікує обробки')
      break
    case OrderStatus.Shipped:
      console.log('Замовлення в дорозі')
      break
    case OrderStatus.Delivered:
      console.log('Замовлення доставлено')
      break
    case OrderStatus.Cancelled:
      console.log('Замовлення скасовано')
      break
  }
}

checkStatus(OrderStatus.Pending)
checkStatus(OrderStatus.Shipped)
checkStatus(OrderStatus.Delivered)
checkStatus(OrderStatus.Cancelled)
