import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCategories, updateCategory, deleteCategory } from '../api/categories';
import { Container, Typography, TextField, Button, Box } from '@mui/material';

export default function CategoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState<any>(null);
  const [name, setName] = useState('');

  useEffect(() => {
    async function load() {
      const data = await fetchCategories();
      const found = (data || []).find((c: any) => String(c.id) === String(id));
      setCategory(found || null);
      setName(found?.name || '');
    }
    load();
  }, [id]);

  async function handleSave() {
    if (!category) return;
    await updateCategory(category.id, { name });
    navigate('/categories');
  }

  async function handleDelete() {
    if (!category) return;
    await deleteCategory(category.id);
    navigate('/categories');
  }

  if (!category) return <Container sx={{ mt: 2 }}><Typography>Category not found</Typography></Container>;

  return (
    <Container sx={{ mt: 2 }}>
      <Typography variant="h5">Category</Typography>
      <Box sx={{ mt: 2 }}>
        <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
      </Box>
      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
        <Button variant="contained" onClick={handleSave}>Save</Button>
        <Button color="error" onClick={handleDelete}>Delete</Button>
      </Box>
    </Container>
  );
}
