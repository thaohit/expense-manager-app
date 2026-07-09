import React, { useEffect, useState } from 'react';
import { fetchCategories, createCategory, deleteCategory, updateCategory } from '../api/categories';
import {
  Container,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  IconButton,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

export default function Categories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function load() {
    const data = await fetchCategories();
    setCategories(data || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate() {
    if (!name) return;
    await createCategory({ name });
    setName('');
    await load();
  }

  async function handleDelete(id: number) {
    setDeletingId(id);
    setConfirmOpen(true);
  }

  function openEdit(c: any) {
    setEditId(c.id);
    setEditName(c.name);
    setEditOpen(true);
  }

  async function confirmDelete() {
    if (deletingId == null) return;
    await deleteCategory(deletingId);
    setConfirmOpen(false);
    setDeletingId(null);
    await load();
  }

  async function saveEdit() {
    if (editId == null) return;
    await updateCategory(editId, { name: editName });
    setEditOpen(false);
    setEditId(null);
    setEditName('');
    await load();
  }

  return (
    <Container sx={{ mt: 2 }}>
      <Typography variant="h5" gutterBottom>
        Categories
      </Typography>

      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <TextField label="New category" value={name} onChange={(e) => setName(e.target.value)} />
        <Button variant="contained" onClick={handleCreate}>
          Add
        </Button>
      </Box>

      <List>
        {categories.map((c) => (
          <ListItem
            secondaryAction={
              <>
                <IconButton edge="end" onClick={() => openEdit(c)} sx={{ mr: 1 }}>
                  <EditIcon />
                </IconButton>
                <IconButton edge="end" onClick={() => handleDelete(c.id)}>
                  <DeleteIcon />
                </IconButton>
              </>
            }
            key={c.id}
          >
            <ListItemText primary={c.name} secondary={c.description || ''} />
          </ListItem>
        ))}
      </List>

      <Dialog open={editOpen} onClose={() => setEditOpen(false)}>
        <DialogTitle>Edit category</DialogTitle>
        <DialogContent>
          <TextField value={editName} onChange={(e) => setEditName(e.target.value)} fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button onClick={saveEdit} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirm delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this category?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">Delete</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
