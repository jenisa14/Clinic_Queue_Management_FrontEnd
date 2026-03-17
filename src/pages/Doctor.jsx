import { useEffect, useState } from "react";
import { getAllQueue } from "../services/doctorService";

import {
  Container,
  
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  
} from "@mui/material";



import { useAuth } from "../context/AuthProvider";

const Doctors = () => {

  const { isDoctorr } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingTable, setEditingTable] = useState(null);

  const [formData, setFormData] = useState({
    id: "",
    tokenNumber: "",
    status: "",
    patientName: "",
    patientId: "",
    appointmentId: ""


  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");



  const handleClose = () => {

    setOpen(false);
    setEditingTable(null);

    setFormData({
    id: "",
    tokenNumber: "",
    status: "",
    patientName: "",
    patientId: "",
    appointmentId: "",
    });

  };



  const getQueues = async () => {

    try {

      const data = await getAllQueue();

      setQueues(data || []);

    } catch (err) {

      console.error("Error loading queue:", err);
      setError("Failed to load queue");

    }

  };



  useEffect(() => {
    getQueues();
  }, []);




  
 

  

 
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

        
      </Box>

     
      <TableContainer component={Paper}>
        <Table>

          <TableHead>
            <TableRow>

              <TableCell>ID</TableCell>
              <TableCell>Token Number</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>PatientName</TableCell>
              <TableCell>PatientId</TableCell>
              <TableCell>AppointmentId</TableCell>

            </TableRow>
          </TableHead>



          <TableBody>

            {queues.map((queue) => (

              <TableRow key={queue.id}>

                <TableCell>{queue.tokenNumber}</TableCell>
                <TableCell>{queue.status}</TableCell>
                <TableCell>{queue.patientName}</TableCell>
                <TableCell>{queue.patientId}</TableCell>
                <TableCell>{queue.appointmentId}</TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>
      </TableContainer>



     

    </Container>

  );
};

export default Doctors;