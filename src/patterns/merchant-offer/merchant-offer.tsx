import { Button } from "../../components/button/button";
import { RarityBadge, type Rarity } from "../../components/rarity/rarity";

export type MerchantOfferProps = {
  name: string;
  rarity: Rarity;
  meta?: string;
  price: number;
  affordable?: boolean;
  onBuy?: () => void;
};

/** One row of the merchant's stock. The price is silver; the button says what is missing. */
export function MerchantOffer({ name, rarity, meta, price, affordable = true, onBuy }: MerchantOfferProps) {
  return (
    <div className="merchant-offer">
      <RarityBadge rarity={rarity} size="md" />
      <div className="merchant-offer__info">
        <span className="merchant-offer__name">{name}</span>
        {meta ? <span className="dim" style={{ fontSize: 12 }}>{meta}</span> : null}
      </div>
      <span className="merchant-offer__price num">{price} ср</span>
      <Button size="sm" variant={affordable ? "primary" : "ghost"} disabled={!affordable} onClick={onBuy}>
        {affordable ? "Купить" : "Не хватает"}
      </Button>
    </div>
  );
}
