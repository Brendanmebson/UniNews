import { Box, Chip, Stack } from '@mui/material';
import { CATEGORIES } from '../../utils/constants';

interface CategoryFilterProps {
  selected: string[];
  onChange: (categories: string[]) => void;
}

export const CategoryFilter = ({ selected, onChange }: CategoryFilterProps) => {
  const handleToggle = (category: string) => {
    if (selected.includes(category)) {
      onChange(selected.filter((c) => c !== category));
    } else {
      onChange([...selected, category]);
    }
  };

  return (
    <Box>
      <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
        <Chip
          label="All"
          onClick={() => onChange([])}
          color={selected.length === 0 ? 'primary' : 'default'}
          variant={selected.length === 0 ? 'filled' : 'outlined'}
        />
        {CATEGORIES.map((category) => (
          <Chip
            key={category.value}
            label={category.label}
            onClick={() => handleToggle(category.value)}
            sx={{
              bgcolor: selected.includes(category.value) ? category.color : 'transparent',
              color: selected.includes(category.value) ? 'white' : 'text.primary',
              borderColor: category.color,
              '&:hover': {
                bgcolor: selected.includes(category.value) ? category.color : 'action.hover',
              },
            }}
            variant={selected.includes(category.value) ? 'filled' : 'outlined'}
          />
        ))}
      </Stack>
    </Box>
  );
};