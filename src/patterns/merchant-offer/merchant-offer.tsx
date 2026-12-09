import { Button } from "../../components/button/button";
import { Icon } from "../../components/icon/icon";
import { RARITIES, type Rarity } from "../../components/rarity/rarity";

export type MerchantOfferProps = {
  name: string;
  rarity: Rarity;
  meta?: string;
  price: number;
  affordable?: boolean;
  onBuy?: () => void;
};

/** One row of the merchant's stock. The row's border carries the rarity colour. */
export function MerchantOffer({ name, rarity, meta, price, affordable = true, onBuy }: MerchantOfferProps) {
  return (
    <div className={`merchant-offer merchant-offer--${rarity}`} data-rarity={rarity}>
      <div className="merchant-offer__info">
        <span className="merchant-offer__name">{name}</span>
        {meta ? <span className="dim" style={{ fontSize: 12 }}>{meta}</span> : null}
        <span className="sr-only">{RARITIES[rarity].name}</span>
      </div>
      <span className="merchant-offer__price num">
        <Icon name="silver" size={20} /> {price} ср
      </span>
      <Button size="sm" variant={affordable ? "primary" : "ghost"} disabled={!affordable} onClick={onBuy}>
        {affordable ? "Купить" : "Не хватает"}
      </Button>
    </div>
  );
}
