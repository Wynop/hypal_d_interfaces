import { useParams } from "react-router-dom";

export default function ItemPage() {
  
  const { code } = useParams();
  return (
    <div>Product, {code}</div>
  )
}
