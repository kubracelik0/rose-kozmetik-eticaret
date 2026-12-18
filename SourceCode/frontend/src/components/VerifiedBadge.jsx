import { Chip } from '@mui/material'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'

export default function VerifiedBadge() {
  return <Chip size="small" color="success" variant="outlined" icon={<VerifiedOutlinedIcon />} label="Verified buyer" />
}
