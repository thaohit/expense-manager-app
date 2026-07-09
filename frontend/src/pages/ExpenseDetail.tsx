import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchExpenses, updateExpense, deleteExpense } from '../api/expenses';
import { Container, Typography, TextField, Button, Box } from '@mui/material';

export default function ExpenseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expense, setExpense] = useState<any>(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    async function load() {
      const data = await fetchExpenses();
      const found = (data?.items || data || []).find((e: any) => String(e.id) === String(id));
      setExpense(found || null);
      setAmount(found?.amount?.toString() || '');
      setNote(found?.note || '');
    }
    load();
  }, [id]);

  async function handleSave() {
    if (!expense) return;
    await updateExpense(expense.id, { amount: parseFloat(amount), note });
    navigate('/expenses');
  }

  async function handleDelete() {
    if (!expense) return;
    await deleteExpense(expense.id);
    navigate('/expenses');
  }

  if (!expense) return <Container sx={{ mt: 2 }}><Typography>Expense not found</Typography></Container>;

  return (
    <Container sx={{ mt: 2 }}>
      <Typography variant="h5">Expense</Typography>
      <Box sx={{ mt: 2 }}>
        <TextField label="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} fullWidth />
      </Box>
      <Box sx={{ mt: 2 }}>
        <TextField label="Note" value={note} onChange={(e) => setNote(e.target.value)} fullWidth />
      </Box>
      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
        <Button variant="contained" onClick={handleSave}>Save</Button>
        <Button color="error" onClick={handleDelete}>Delete</Button>
      </Box>
    </Container>
  );
}
