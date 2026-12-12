import { useParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle'

// TODO: ürün detayı, sepete ekle, soru-cevap bölümü
export default function ProductDetail() {
  const { id } = useParams()
  return <PageTitle subtitle={`Ürün #${id} detayları ve soru-cevap burada olacak.`}>Ürün Detayı</PageTitle>
}
