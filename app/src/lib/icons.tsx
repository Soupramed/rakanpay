import type { LucideIcon } from "lucide-react";
import {
  Smartphone, Wifi, PlugZap, HeartPulse, Droplets, QrCode, CreditCard,
  CarFront, PiggyBank, Coins, ShieldCheck, Zap, Clock, Headset, ArrowLeftRight,
} from "lucide-react";
import type { IconKey } from "./site";

/** Satu keluarga ikon (Lucide), stroke 1.75 dipakai konsisten di komponen. */
export const iconMap: Record<IconKey, LucideIcon> = {
  pulsa: Smartphone,
  data: Wifi,
  pln: PlugZap,
  bpjs: HeartPulse,
  pdam: Droplets,
  qris: QrCode,
  emoney: CreditCard,
  etoll: CarFront,
  deposit: PiggyBank,
  transfer: ArrowLeftRight,
  shield: ShieldCheck,
  bolt: Zap,
  clock: Clock,
  wallet: Coins,
  headset: Headset,
};
