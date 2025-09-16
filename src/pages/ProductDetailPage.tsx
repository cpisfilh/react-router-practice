import { useParams } from "react-router-dom"

const ProductDetailPage = () => {
    const params = useParams()
  return (
    <div>ProductDetailPage {params.id}</div>
  )
}
export default ProductDetailPage