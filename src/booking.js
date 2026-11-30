export const slots = ["18:00", "19:00", "20:00"];
export function bookSlot(slot, bookedSlots = []) {
  if (!slots.includes(slot)) return { accepted: false, message: "Slot mavjud emas." };
  if (bookedSlots.includes(slot)) return { accepted: false, message: "Bu slot avval band qilingan." };
  return { accepted: true, message: "Bandlov muvaffaqiyatli!", slot };
}
