import { useEffect, useState } from "react";
import { getAllPatient} from ".../services/patientService";

import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogActions,
  TextField,
  MenuItem,
  Alert,
  Box,
  Chip,
  DialogContent
} from "@mui/material";


  import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useAuth } from "../context/AuthProvider";

const Patients = () => {

  const { isManager } = useAuth();

  const [tables, setTables] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingTable, setEditingTable] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    dosage: "",
    TableStatus: "free",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");



  const handleClose = () => {

    setOpen(false);
    setEditingTable(null);

    setFormData({
      TableNumber: "",
      TableCapacity: "",
      TableStatus: "free",
    });

  };



  const getTables = async () => {

    try {

      const data = await getAllTables();

      setTables(data || []);

    } catch (err) {

      console.error("Error loading tables:", err);
      setError("Failed to load tables");

    }

  };



  useEffect(() => {
    getTables();
  }, []);




  const handleSubmit = async () => {

    setError("");
    setSuccess("");

    try {

      if (editingTable) {

        await updateTable(editingTable.TableID, formData);

        setSuccess("Table updated successfully");

      } else {

        await insertTable({
          ...formData,
          RestaurantID: 1094
        });

        setSuccess("Table created successfully");
      }

      getTables();
      handleClose();

    } catch (err) {

      console.error(err);
      setError("Operation failed");

    }

  };



  const handleEdit = (table) => {

    setEditingTable(table);

    setFormData({
      TableNumber: table.TableNumber,
      TableCapacity: table.TableCapacity,
      TableStatus: table.TableStatus
    });

    setOpen(true);

  };



  const handleDelete = async (id) => {

    if (!window.confirm("Delete this table?")) return;

    try {

      await deleteTable(id);

      setSuccess("Table deleted successfully");

      getTables();

    } catch (err) {

      console.error(err);
      setError("Delete failed");

    }

  };



  const getStatusColor = (status) => {
    return status === "free" ? "success" : "error";
  };



  return (

    <Container>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >

        <Typography variant="h4">Tables Management</Typography>

        {isManager && (

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpen(true)}
          >
            Add Table
          </Button>

        )}

      </Box>



      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}


      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess("")}>
          {success}
        </Alert>
      )}



      <TableContainer component={Paper}>
        <Table>

          <TableHead>
            <TableRow>

              <TableCell>ID</TableCell>
              <TableCell>Table Number</TableCell>
              <TableCell>Capacity</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>

            </TableRow>
          </TableHead>



          <TableBody>

            {tables.map((table) => (

              <TableRow key={table.TableID}>

                <TableCell>{table.TableID}</TableCell>
                <TableCell>{table.TableNumber}</TableCell>
                <TableCell>{table.TableCapacity}</TableCell>

                <TableCell>
                  <Chip
                    label={table.TableStatus}
                    color={getStatusColor(table.TableStatus)}
                  />
                </TableCell>

                <TableCell>

                  {isManager && (
                    <IconButton
                      color="primary"
                      onClick={() => handleEdit(table)}
                    >
                      <EditIcon />
                    </IconButton>
                  )}

                  {isManager && (
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(table.TableID)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  )}

                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>
      </TableContainer>



      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>

        <DialogTitle>
          {editingTable ? "Edit Table" : "Add Table"}
        </DialogTitle>

        <DialogContent>

          <TextField
            fullWidth
            margin="normal"
            label="Table Number"
            type="number"
            value={formData.TableNumber}
            onChange={(e) =>
              setFormData({ ...formData, TableNumber: e.target.value })
            }
          />


          <TextField
            fullWidth
            margin="normal"
            label="Capacity"
            type="number"
            value={formData.TableCapacity}
            onChange={(e) =>
              setFormData({ ...formData, TableCapacity: e.target.value })
            }
          />


          <TextField
            fullWidth
            margin="normal"
            label="Status"
            select
            value={formData.TableStatus}
            onChange={(e) =>
              setFormData({ ...formData, TableStatus: e.target.value })
            }
          >
            <MenuItem value="free">Free</MenuItem>
            <MenuItem value="occupied">Occupied</MenuItem>
          </TextField>

        </DialogContent>



        <DialogActions>

          <Button onClick={handleClose}>Cancel</Button>

          <Button onClick={handleSubmit} variant="contained">
            {editingTable ? "Update" : "Create"}
          </Button>

        </DialogActions>

      </Dialog>

    </Container>

  );
};

export default Tables;