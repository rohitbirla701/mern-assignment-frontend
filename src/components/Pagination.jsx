import { Box, Pagination } from "@mui/material";

export default function PaginationComp({ page, totalPages, onChange }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
      <Pagination
        count={totalPages}
        page={page}
        onChange={(e, value) => onChange(value)}
        color="primary"
      />
    </Box>
  );
}
