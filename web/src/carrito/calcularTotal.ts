/**
 * Representa un ítem dentro del carrito de compras.
 */
export interface ItemCarrito {
  precio: number;
  cantidad: number;
  descuento?: number;
}

/**
 * Calcula el total del carrito aplicando los descuentos por ítem (de 0 a 1)
 * y redondeando el resultado a 2 decimales.
 *
 * @throws {Error} Si algún ítem tiene una cantidad negativa ("Cantidad inválida").
 */
export function calcularTotal(items: readonly ItemCarrito[]): number {
  const total = items.reduce((acumulado, item) => {
    if (item.cantidad < 0) {
      throw new Error("Cantidad inválida");
    }

    const descuento = item.descuento ?? 0;
    const precioConDescuento = item.precio * (1 - descuento);
    return acumulado + precioConDescuento * item.cantidad;
  }, 0);

  return Math.round((total + Number.EPSILON) * 100) / 100;
}
