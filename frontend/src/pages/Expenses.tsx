import React, { useEffect, useState } from 'react';
import { fetchExpenses, createExpense } from '../api/expenses';
import {
  Container,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  TextField,
  Button,
  Pagination,
} from '@mui/material';

export default function Expenses() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [query, setQuery] = useState('');

  async function load() {
    const params: any = { page, perPage };
    if (query) params.q = query;
    const data = await fetchExpenses(params);
    // assume API returns { items, total }
    if (data?.items) {
      setExpenses(data.items || []);
      setTotalPages(Math.max(1, Math.ceil((data.total || 0) / perPage)));
    } else {
      setExpenses(data || []);
      setTotalPages(1);
    }
  }

  useEffect(() => { load(); }, [page, query]);

  async function handleCreate() {
    if (!amount) return;
    await createExpense({ amount: parseFloat(amount), note });
    setAmount(''); setNote('');
    await load();
  }

  function handlePageChange(_: any, value: number) {
    setPage(value);
  }

  return (
    <Container sx={{ mt: 2 }}>
      <Typography variant="h5" gutterBottom>
        Expenses
      </Typography>

      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <TextField label="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <TextField label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
        <Button variant="contained" onClick={handleCreate}>Add</Button>
      </Box>

      <Box sx={{ mb: 2 }}>
        <TextField label="Search note" value={query} onChange={(e) => setQuery(e.target.value)} sx={{ mr: 1 }} />
      </Box>

      <List>
        {expenses.map((ex) => (
          <ListItem key={ex.id}>
            <ListItemText primary={`${ex.amount} ${ex.currency || ''}`} secondary={ex.note || ''} />
          </ListItem>
        ))}
      </List>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
        <Pagination count={totalPages} page={page} onChange={handlePageChange} />
      </Box>
    </Container>
  );
}
