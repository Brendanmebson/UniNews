import { FormControl, Select, MenuItem, SelectChangeEvent, Chip } from '@mui/material';
import { Business } from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import api from '../../services/api';
import { Campus } from '../../types';

interface CampusSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export const CampusSelector = ({ value, onChange }: CampusSelectorProps) => {
  const { data: campuses = [] } = useQuery<Campus[]>({
    queryKey: ['campuses'],
    queryFn: async () => {
      const { data } = await api.get('/campuses');
      return data;
    },
  });

  const handleChange = (event: SelectChangeEvent) => {
    onChange(event.target.value);
  };

  return (
    <FormControl size="small" sx={{ minWidth: 200 }}>
      <Select
        value={value}
        onChange={handleChange}
        startAdornment={<Business sx={{ mr: 1, color: 'text.secondary' }} />}
        sx={{ borderRadius: 2 }}
      >
        <MenuItem value="all">
          <Chip label="All Campuses" size="small" color="default" />
        </MenuItem>
        {campuses.map((campus) => (
          <MenuItem key={campus.id} value={campus.id}>
            <Chip 
              label={campus.name} 
              size="small" 
              sx={{ bgcolor: campus.color, color: 'white' }}
            />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};