import { MerchantOffer } from "../../patterns/merchant-offer/merchant-offer";
import { ScreenShell } from "../shell";
import "../screens.css";

const STOCK = [
  { name: "Топор тяжёлый", rarity: "solid" as const, meta: "Оружие · ур. 3 · +15%", price: 200, affordable: true },
  { name: "Кольчуга", rarity: "solid" as const, meta: "Доспех · ур. 3 · +12%", price: 240, affordable: false },
  { name: "Зелье крови", rarity: "common" as const, meta: "Зелье · восстанавливает 40", price: 60, affordable: true },
];

/** «Торговец»: stock, prices, and a button that says why it is blocked. */
export function MerchantScreen() {
  return (
    <ScreenShell title="Торговец" sub="Продаёт снаряжение и скупает лишнее за 40% цены.">
      <div className="stack" style={{ maxWidth: 720 }}>
        {STOCK.map((item) => (
          <MerchantOffer key={item.name} {...item} />
        ))}
      </div>
    </ScreenShell>
  );
}
