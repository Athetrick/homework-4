type DeliveryMethod = "pickup" | "courier"

interface Order {
    product: string 
    price : number 
    quantity : number
    delivery : DeliveryMethod
    urgent : boolean
}

interface OrderCalculation {
    subtotal: number
    deliveryCost: number
    urgencyCost: number
    total: number
}


function calculateOrder(order: Order): OrderCalculation {
    const subtotal = order.price * order.quantity
    const deliveryCost = order.delivery === "courier" ? 300 : 0
    const urgencyCost = order.urgent ? 500: 0
    const total = subtotal + deliveryCost + urgencyCost 
    return {subtotal, deliveryCost, urgencyCost, total}
}

function validateOrder(order: Order): string | null
{
    if (order.product.trim() === "")
        return "Название должно быть непустой строкой"
    if (!Number.isFinite(order.price) || order.price < 0)
        return "цена должна быть неотрицательным конечным числом"
    if (!Number.isFinite(order.quantity) || order.quantity <= 0)
        return "количество должно быть целым числом больше 0"
    return null
}

function printOrder(order: Order): void
{
    const error = validateOrder(order)
    if (error !== null){
        console.log(`Ошибка заказа «${order.product}»: ${error}`)
        return
    }
    const result = calculateOrder(order)
    console.log(
        `${order.product} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgencyCost} | итого: ${result.total}`
    )
}

const orders: Order[] = [
  {
    product: "Набор стикеров",
    price: 250,
    quantity: 4,
    delivery: "pickup",
    urgent: false,
  },
  {
    product: "Футболка",
    price: 1200,
    quantity: 2,
    delivery: "courier",
    urgent: true,
  },
  {
    product: "Значок",
    price: 150,
    quantity: 0,
    delivery: "pickup",
    urgent: false,
  },
  {
    product: "Плакат",
    price: -100,
    quantity: 1,
    delivery: "courier",
    urgent: false,
  },
]

for (const order of orders)
    printOrder(order)