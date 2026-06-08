import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export function RecipeBuilderSkeleton() {
  return (
    <section className="panel" aria-label="Loading recipe builder">
      <Stack spacing={1.5}>
        <Skeleton animation="wave" variant="text" width={220} height={36} />
        <Skeleton animation="wave" variant="rounded" width={340} height={32} />

        <Box className="search-form">
          <Box className="stepper" aria-hidden="true">
            <Skeleton animation="wave" variant="rounded" width={110} height={30} />
            <Skeleton animation="wave" variant="rounded" width={92} height={30} />
          </Box>

          <Box className="field-group">
            <Skeleton animation="wave" variant="rounded" width="100%" height={56} />
            <Skeleton animation="wave" variant="text" width="75%" height={22} />
          </Box>

          <Box className="actions-row">
            <Skeleton animation="wave" variant="rounded" width={88} height={40} />
            <Skeleton animation="wave" variant="rounded" width={186} height={40} />
          </Box>

          <Box className="result-area">
            <Box className="recipe-card">
              <Skeleton animation="wave" variant="rectangular" width="100%" height={220} />
              <Box className="card-body">
                <Skeleton animation="wave" variant="text" width="60%" height={34} />
                <Skeleton animation="wave" variant="text" width="45%" height={22} />
                <Skeleton animation="wave" variant="text" width="100%" height={20} />
                <Skeleton animation="wave" variant="text" width="92%" height={20} />
                <Skeleton animation="wave" variant="rounded" width={180} height={40} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Stack>
    </section>
  );
}
