import { Button } from "../../components/button/button";
import { Icon } from "../../components/icon/icon";
import { RARITIES, type Rarity } from "../../components/rarity/rarity";

export type MerchantOfferProps = {
  name: string;
  rarity: Rarity;
  meta?: string;
  price: number;
  affordable?: boolean;
  mode?: "buy" | "sell";
  bagFull?: boolean;
  onBuy?: () => void;
  onSell?: () => void;
};

/** One row of the merchant's stock or bag sale. The row's border carries the rarity colour. */
export function MerchantOffer({
  name,
  rarity,
  meta,
  price,
  affordable = true,
  mode = "buy",
  bagFull = false,
  onBuy,
  onSell,
}: MerchantOfferProps) {
  const isSell = mode === "sell";
  const disabled = !isSell && (bagFull || !affordable);
  const label = isSell
    ? "Продать"
    : bagFull
      ? "Мешок полон"
      : affordable
        ? "Купить"
        : "Не хватает";

  return (
    <div className={`merchant-offer merchant-offer--${rarity}`} data-rarity={rarity}>
      <div className="merchant-offer__info">
        <span className="merchant-offer__name">{name}</span>
        {meta ? <span className="dim merchant-offer__meta">{meta}</span> : null}
        <span className="sr-only">{RARITIES[rarity].name}</span>
      </div>
      <span className="merchant-offer__price num">
        <Icon name="silver" size={20} /> {price} ср
      </span>
      <Button
        size="sm"
        variant={!isSell && affordable && !bagFull ? "gold" : "default"}
        disabled={disabled}
        onClick={isSell ? onSell : onBuy}
      >
        {label}
      </Button>
    </div>
  );
}
