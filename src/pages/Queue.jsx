// import { useEffect, useState } from "react";
// import { getAllQueue, updateQueue, } from "../services/queueService";

// import {
//   Container,
  
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   Dialog,
//   DialogTitle,
//   DialogActions,
//   TextField,
  
//   DialogContent
// } from "@mui/material";

// import EditIcon from "@mui/icons-material/Edit";

// import { useAuth } from "../context/AuthProvider";

// const Queue = () => {

//   const { isReceptionist } = useAuth();

//   const [queue, setQueues] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [editingQueue, setEditingQueue] = useState(null);

//   const [formData, setFormData] = useState({
//     id: "",
//     tokenNumber: "",
//     status: "",
//     queueDate: "",
//     appointmentId: "",
       
//   });

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");



//   const handleClose = () => {

//     setOpen(false);
//     setEditingTable(null);

//     setFormData({

//         id: "",
//         tokenNumber: "",
//         status: "",
//         queueDate: "",
//         appointmentId: "",
        
//     });

//   };



//   const getQueues = async () => {

//     try {

//       const data = await getAllQueues();

//       setQueues(data || []);

//     } catch (err) {

//       console.error("Error loading queue:", err);
//       setError("Failed to load queue");

//     }

//   };



//   useEffect(() => {
//     getQueues();
//   }, []);




//   const handleSubmit = async () => {

//     setError("");
//     setSuccess("");

//     try {

//       if (editingQueue) {

//         await updatequeue(editingQueue.id, formData);

//         setSuccess("queue updated successfully");

//       } 

//       getQueues();
//       handleClose();

//     } catch (err) {

//       console.error(err);
//       setError("Operation failed");

//     }

//   };



//   const handleEdit = (queue) => {

//     setEditingQueue(queue);

//     setFormData({
     
//         id: queue.id,
//         tokenNumber: queue.tokenNumber ,
//         status : queue.status ,
//         queueDate : queue.queueDate ,
//         appointmentId :queue.appointmentId
//     });

//     setOpen(true);

//   };



//   return (

//     <Container>
        

//       <TableContainer component={Paper}>
//         <Table>

//           <TableHead>
//             <TableRow>

//               <TableCell>ID</TableCell>
//               <TableCell>Token Number</TableCell>
//               <TableCell>Status</TableCell>
//               <TableCell>QueueDate</TableCell>
//               <TableCell>AppointmentId</TableCell>
//               <TableCell>Appointment</TableCell>

//             </TableRow>
//           </TableHead>



//           <TableBody>

//             {queues.map((queue) => (

//               <TableRow key={queue.id}>

//                 <TableCell>{queue.id}</TableCell>
//                 <TableCell>{queue.tokenNumber}</TableCell>
//                 <TableCell>{queue.status}</TableCell>
//                 <TableCell>{queue.queueDate}</TableCell>
//                 <TableCell>{queue.appointmentId}</TableCell>
//                 <TableCell>{queue.appointment}</TableCell>

               

//                 <TableCell>

//                   {isReceptionist && (
//                     <IconButton
//                       color="primary"
//                       onClick={() => handleEdit(queue)}
//                     >
//                       <EditIcon />
//                     </IconButton>
//                   )}

                  

//                 </TableCell>

//               </TableRow>

//             ))}

//           </TableBody>

//         </Table>
//       </TableContainer>



//       <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>

//         <DialogTitle>
//           {editingQueue}
//         </DialogTitle>

//         <DialogContent>

//           <TextField
//             fullWidth
//             margin="normal"
//             label="Table Number"
//             type="number"
//             value={formData.id}
//             onChange={(e) =>
//               setFormData({ ...formData, id: e.target.value })
//             }
//           />


//           <TextField
//             fullWidth
//             margin="normal"
//             label="tokenNumber"
//             type="number"
//             value={formData.tokenNumber}
//             onChange={(e) =>
//               setFormData({ ...formData, tokenNumber: e.target.value })
//             }
//           />


//           <TextField
//             fullWidth
//             margin="normal"
//             label="status"
//             select
//             value={formData.status}
//             onChange={(e) =>
//               setFormData({ ...formData, status: e.target.value })
//             }
//           >

//             <TextField
//             fullWidth
//             margin="normal"
//             label="queueDate"
//             select
//             value={formData.queueDate}
//             onChange={(e) =>
//               setFormData({ ...formData, queueDate: e.target.value })
//             }
//           >

//             <TextField
//             fullWidth
//             margin="normal"
//             label="appointmentId"
//             select
//             value={formData.appointmentId}
//             onChange={(e) =>
//               setFormData({ ...formData, appointmentId: e.target.value })
//             }

//           >

//             <TextField
//             fullWidth
//             margin="normal"
//             label="appointment"
//             select
//             value={formData.appointment}
//             onChange={(e) =>
//               setFormData({ ...formData, appointment: e.target.value })
//             }

//           ></TextField>

//        </DialogContent>

//         <DialogActions>

//           <Button onClick={handleClose}>Cancel</Button>

//           <Button onClick={handleSubmit} variant="contained">
//             {editingQueue}
//           </Button>

//         </DialogActions>

  

//      </Container>

// )}

// export default Queue;