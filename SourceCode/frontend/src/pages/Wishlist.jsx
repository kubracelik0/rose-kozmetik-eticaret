import { Link as RouterLink } from 'react-router-dom'
import { Alert, Button } from '@mui/material'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import useApi from '../utils/useApi'
import { useWishlist } from '../context/WishlistContext'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import ProductGrid from '../components/ProductGrid'
import EmptyState from '../components/EmptyState'
import Loading from '../components/Loading'

export default function Wishlist() {
  const { ids } = useWishlist()
  const { data, loading, error, reload } = useApi('/products', { skip: ids.length === 0 })
  const products = (data || []).filter((p) => ids.includes(p.id))

  return (
    <Page>
      <PageHeader title="Wishlist" crumbs={[{ label: 'Wishlist' }]}
        subtitle={ids.length ? `${ids.length} saved ${ids.length === 1 ? 'item' : 'items'}` : 'Save the things you love for later.'} />
      {ids.length === 0 ? (
        <EmptyState icon={<FavoriteBorderIcon />} title="Nothing saved yet" text="Tap the heart on any product to keep it here."
          action={<Button variant="contained" component={RouterLink} to="/products">Shop all</Button>} />
      ) : loading ? <Loading /> : error ? (
        <Alert severity="error" action={<Button onClick={reload}>Retry</Button>}>{error}</Alert>
      ) : (
        <ProductGrid products={products} />
      )}
    </Page>
  )
}
