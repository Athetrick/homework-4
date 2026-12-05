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