import { getPromo } from "../../actions"
import PromoClient from "./PromoClient"

export default async function PromoPage() {
  const promo = await getPromo()
  return <PromoClient promo={promo} />
}
